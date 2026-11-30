import assert from "node:assert/strict";
import test from "node:test";
import katex from "katex";
import { NextRequest } from "next/server";
import { problems, rules, difficulties, topics, workedSolution } from "../lib/content";
import { explainProblem, referenceResult, solutionSchema, WindowLimiter } from "../lib/solution-service";
import { POST } from "../app/api/solution/route";

test("all topic/difficulty combinations contain multiple problems with unique identities", () => {
  assert.equal(problems.length, 72);
  assert.equal(new Set(problems.map(p=>p.id)).size, problems.length);
  for (const topic of topics) for (const difficulty of difficulties) {
    assert.ok(problems.filter(p=>p.topic === topic.id && p.difficulty === difficulty).length >= 3);
  }
  for (const rule of rules) for (const difficulty of difficulties) {
    assert.equal(problems.filter(p=>p.rule === rule.id && p.difficulty === difficulty).length, 1);
  }
});
test("every question, rule, answer and worked step contains renderable mathematics", () => {
  for (const value of [
    ...rules.map(r=>r.formula),
    ...problems.flatMap(p=>[p.math,p.answer,...workedSolution(p).steps.map(s=>s.math)]),
  ]) {
    assert.doesNotThrow(()=>katex.renderToString(value,{throwOnError:true,trust:false,strict:"ignore"}),value);
  }
  for (const p of problems) assert.ok(solutionSchema.safeParse(workedSolution(p)).success,p.id);
});
test("rate limits expire, stay bounded, and do not evict existing users to admit new ones", () => {
  const limiter = new WindowLimiter(2,1000,2);
  assert.equal(limiter.allow("a",0),true);
  assert.equal(limiter.allow("a",1),true);
  assert.equal(limiter.allow("a",2),false);
  assert.equal(limiter.allow("b",3),true);
  assert.equal(limiter.allow("c",4),false);
  assert.equal(limiter.allow("a",1000),true);
});
test("AI calls use known server content and a strict schema, and validate the response",async()=>{
  const solution=workedSolution(problems[0]);
  const mock: typeof fetch = async (url,init)=>{
    assert.equal(url,"https://api.openai.com/v1/responses");
    const body=JSON.parse(init!.body as string);
    assert.equal(body.store,false);
    assert.equal(body.text.format.strict,true);
    assert.equal(body.text.format.schema.additionalProperties,false);
    assert.equal(JSON.parse(body.input).equation,problems[0].math);
    assert.equal(new Headers(init!.headers).get("Authorization"),"Bearer test-only");
    return Response.json({status:"completed",output:[{type:"reasoning"},{type:"message",content:[{type:"output_text",text:JSON.stringify(solution)}]}]});
  };
  assert.deepEqual(await explainProblem(problems[0],"test-only","test-model",mock),solution);
});
test("AI refuses incomplete, malformed, refused, and provider-error responses",async()=>{
  for (const body of [
    {status:"incomplete",output:[]},
    {status:"completed",output:[{type:"message",content:[{type:"refusal",refusal:"no"}]}]},
    {status:"completed",output:[{type:"message",content:[{type:"output_text",text:'{"answer":"missing required steps"}'}]}]},
  ]) {
    await assert.rejects(explainProblem(problems[0],"test","test",async()=>Response.json(body)));
  }
  await assert.rejects(explainProblem(problems[0],"test","test",async()=>Response.json({error:"private provider message"},{status:401})),/HTTP 401/);
});
test("reference fallback is clearly labeled and preserves the known result",()=>{
  const result=referenceResult(problems[0]);
  assert.equal(result.source,"reference");
  assert.equal(result.solution.answer,problems[0].answer);
  assert.ok(result.message?.includes("built-in"));
});
test("API rejects arbitrary prompts, cross-site requests, invalid IDs and oversized bodies",async()=>{
  const request=(body:string,origin?:string,type="application/json")=>new NextRequest("http://localhost:3000/api/solution",{method:"POST",headers:{"content-type":type,...(origin?{origin}:{})},body});
  assert.equal((await POST(request('{"prompt":"arbitrary text"}'))).status,400);
  assert.equal((await POST(request('{"problemId":"not-found"}'))).status,404);
  assert.equal((await POST(request('{"problemId":"diff-power-easy"}',"https://other.example"))).status,403);
  assert.equal((await POST(request("{}   "+" ".repeat(260)))).status,400);
  assert.equal((await POST(request("{}",undefined,"text/plain"))).status,415);
  assert.equal((await POST(request("{invalid"))).status,400);
});
test("missing credentials serve an honest, functional reference solution",async()=>{
  const before=process.env.OPENAI_API_KEY;
  delete process.env.OPENAI_API_KEY;
  try {
    const req = new NextRequest("http://localhost:3000/api/solution",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({problemId:"related-rates-ladder"})});
    const res=await POST(req);
    assert.equal(res.status,200);
    assert.equal(res.headers.get("cache-control"),"private, no-store");
    const data=await res.json();
    assert.equal(data.source,"reference");
    assert.ok(solutionSchema.safeParse(data.solution).success);
    assert.equal(data.solution.answer,"\\frac{dy}{dt}=-\\frac34\\text{ m/s}");
  } finally {if(before!==undefined) process.env.OPENAI_API_KEY=before;}
});
