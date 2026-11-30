import { z } from "zod";
import { type Problem, type Solution, workedSolution } from "./content";

export const solutionSchema = z.object({
  steps: z.array(z.object({
    title: z.string().min(1).max(160),
    explanation: z.string().min(1).max(1600),
    math: z.string().max(2000),
  }).strict()).min(2).max(8),
  answer: z.string().min(1).max(2000),
  takeaway: z.string().min(1).max(800),
}).strict();
export type SolutionResult = { solution: Solution; source: "ai" | "reference"; message?: string };
export const referenceResult = (problem: Problem): SolutionResult => ({
  solution: workedSolution(problem),
  source: "reference",
  message: "The AI tutor is taking a break. Here’s the built-in worked solution so you can keep learning.",
});
export class WindowLimiter {
  private entries = new Map<string, { count: number; reset: number }>();
  constructor(private limit = 10, private windowMs = 60000, private capacity = 5000) {}
  allow(key: string, now = Date.now()): boolean {
    for (const [id, entry] of this.entries) if (entry.reset <= now) this.entries.delete(id);
    const entry = this.entries.get(key);
    if (entry) { if (entry.count >= this.limit) return false; entry.count++; return true; }
    if (this.entries.size >= this.capacity) return false;
    this.entries.set(key, { count: 1, reset: now + this.windowMs });
    return true;
  }
}
export async function explainProblem(
  problem: Problem,
  apiKey: string,
  model: string,
  request: typeof fetch = fetch,
): Promise<Solution> {
  const response = await request("https://api.openai.com/v1/responses", {
    method: "POST",
    headers: { Authorization: "Bearer " + apiKey, "Content-Type": "application/json" },
    signal: AbortSignal.timeout(45000),
    body: JSON.stringify({
      model, store: false, max_output_tokens: 3000,
      reasoning: { effort: "low" },
      instructions: "You are a patient, precise differential calculus tutor. Give a clear educational worked solution, not internal deliberation. Use 3–6 short numbered steps. Each step has a title, a plain-text explanation (no markdown or LaTeX), and a math field containing only valid KaTeX LaTeX without dollar signs or delimiters. Include explicit substitutions, intermediate algebra, units, domain restrictions, and sign interpretation where relevant. Curve analysis must include domain, intercepts, extrema, monotonicity, concavity, inflection points, asymptotes and end behavior. Independently check the supplied reference; correct errors if needed. End with a precise answer in LaTeX and one short plain-text takeaway. Keep explanations approachable for the difficulty level.",
      input: JSON.stringify({
        topic: problem.topic, difficulty: problem.difficulty,
        question: problem.prompt, equation: problem.math,
        reference: workedSolution(problem),
      }),
      text: { format: {
        type: "json_schema", name: "calculus_solution", strict: true,
        schema: z.toJSONSchema(solutionSchema, { target: "draft-7" }),
      } },
    }),
  });
  if (!response.ok) throw new Error("OpenAI request failed (HTTP " + response.status + ")");
  const data = await response.json();
  if (data.status !== "completed" || !Array.isArray(data.output)) throw new Error("AI returned an incomplete response");
  const text = data.output.flatMap((item: { type?: string; content?: { type: string; text?: string }[] }) =>
    item.type === "message" && Array.isArray(item.content) ? item.content.filter(c => c.type === "output_text").map(c => c.text ?? "") : [],
  ).join("");
  return solutionSchema.parse(JSON.parse(text));
}
