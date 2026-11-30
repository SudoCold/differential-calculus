import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { problems } from "@/lib/content";
import { explainProblem, referenceResult, WindowLimiter, type SolutionResult } from "@/lib/solution-service";

export const runtime = "nodejs";
export const maxDuration = 60;
const bodySchema = z.object({ problemId: z.string().min(1).max(100) }).strict();
const limiter = new WindowLimiter();
const cache = new Map<string, SolutionResult>();
const pending = new Map<string, Promise<SolutionResult>>();
let unavailableUntil = 0;
const headers = { "Cache-Control": "private, no-store" };

async function readSmallBody(req: NextRequest): Promise<unknown> {
  if (Number(req.headers.get("content-length")) > 256) throw new Error("Body too large");
  const reader = req.body?.getReader();
  if (!reader) throw new Error("Missing body");
  const chunks: Uint8Array[] = [];
  let size = 0;
  try {
    while (true) {
      const { value, done } = await reader.read();
      if (done) break;
      size += value.byteLength;
      if (size > 256) { await reader.cancel(); throw new Error("Body too large"); }
      chunks.push(value);
    }
  } finally { reader.releaseLock(); }
  return JSON.parse(Buffer.concat(chunks).toString("utf8"));
}
export async function POST(req: NextRequest) {
  const origin = req.headers.get("origin");
  if (origin && origin !== new URL(req.url).origin) {
    return NextResponse.json({ error: "Please request solutions from this website." }, { status: 403, headers });
  }
  if (!req.headers.get("content-type")?.toLowerCase().startsWith("application/json")) {
    return NextResponse.json({ error: "Use a JSON request." }, { status: 415, headers });
  }
  let body: z.infer<typeof bodySchema>;
  try { body = bodySchema.parse(await readSmallBody(req)); }
  catch { return NextResponse.json({ error: "Choose a valid practice problem." }, { status: 400, headers }); }
  const problem = problems.find(p => p.id === body.problemId);
  if (!problem) return NextResponse.json({ error: "That problem was not found." }, { status: 404, headers });
  const ip = req.headers.get("x-vercel-forwarded-for")?.split(",")[0].trim() ??
    req.headers.get("x-forwarded-for")?.split(",")[0].trim() ?? "local";
  if (!limiter.allow(ip)) return NextResponse.json({ error: "Take a short breather. Please try again in a minute." }, { status: 429, headers: { ...headers, "Retry-After": "60" } });
  const cached = cache.get(problem.id);
  if (cached) return NextResponse.json(cached, { headers });
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey || Date.now() < unavailableUntil) return NextResponse.json(referenceResult(problem), { headers });
  let job = pending.get(problem.id);
  if (!job) {
    job = (async () => {
      try {
        const solution = await explainProblem(problem, apiKey, process.env.OPENAI_MODEL ?? "gpt-6.1-terra");
        const result: SolutionResult = { solution, source: "ai" };
        cache.set(problem.id, result);
        return result;
      } catch (error) {
        // Do not log prompts, credentials, provider bodies, or student data.
        console.warn("AI solution unavailable:", error instanceof Error && /^OpenAI request failed/.test(error.message) ? error.message : "generation or validation failed");
        unavailableUntil = Date.now() + 20000;
        return referenceResult(problem);
      } finally { pending.delete(problem.id); }
    })();
    pending.set(problem.id, job);
  }
  return NextResponse.json(await job, { headers });
}
