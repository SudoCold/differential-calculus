import assert from "node:assert/strict";
import test from "node:test";
import katex from "katex";
import { problems, rules, difficulties, topics, workedSolution } from "../lib/content";
import checks from "./derivative-checks.json";

test("180 unique problems cover all topics, including 162 differentiation exercises",()=>{
 assert.equal(problems.length,180);
 assert.equal(new Set(problems.map(p=>p.id)).size,180);
 assert.equal(problems.filter(p=>p.topic==="differentiation").length,162);
 for(const topic of topics)for(const difficulty of difficulties){
  assert.ok(problems.filter(p=>p.topic===topic.id&&p.difficulty===difficulty).length>=3);
 }
 for(const rule of rules)for(const difficulty of difficulties){
  assert.equal(problems.filter(p=>p.rule===rule.id&&p.difficulty===difficulty).length,3);
 }
});
test("every problem has its own complete written solution and renderable mathematics",()=>{
 for(const rule of rules)katex.renderToString(rule.formula,{throwOnError:true,strict:"ignore",trust:false});
 for(const p of problems){
  const solution=workedSolution(p);
  assert.ok(solution.steps.length>=2,p.id);
  assert.equal(solution.answer,p.answer,p.id);
  for(const step of solution.steps){
   assert.ok(step.title.length>0&&step.explanation.length>0,p.id);
  }
  for(const value of [p.math,p.answer,...solution.steps.map(s=>s.math)]){
   assert.doesNotThrow(()=>katex.renderToString(value,{throwOnError:true,strict:"ignore",trust:false}),p.id+": "+value);
  }
 }
});
test("108 added derivative calculations agree with independent central differences",()=>{
 assert.equal(checks.length,108);
 const near=(a:number,b:number,id:string)=>{
  assert.ok(Number.isFinite(a)&&Number.isFinite(b),id+": nonfinite value");
  assert.ok(Math.abs(a-b)<2e-5*Math.max(1,Math.abs(a),Math.abs(b)),id+": "+a+" != "+b);
 };
 for(const check of checks){
  // These expressions are authored test fixtures, never visitor input or app code.
  const f=new Function("x","return "+check.f) as (x:number)=>number;
  const df=new Function("x","return "+check.df) as (x:number)=>number;
  for(const x of check.xs){
   const h=1e-5*Math.max(1,Math.abs(x));
   const numeric=(f(x+h)-f(x-h))/(2*h);
   near(df(x),numeric,check.id);
   if("parametricDx" in check&&"reportedSlope" in check){
    const dx=new Function("x","return "+check.parametricDx) as (x:number)=>number;
    const slope=new Function("x","return "+check.reportedSlope) as (x:number)=>number;
    near(slope(x),numeric/dx(x),check.id+" parametric");
   }
  }
  if("inverseAt" in check&&"reportedInverse" in check&&"target" in check){
   const x=check.inverseAt as number,h=1e-5;
   near(f(x),check.target as number,check.id+" preimage");
   near(check.reportedInverse as number,1/((f(x+h)-f(x-h))/(2*h)),check.id+" inverse");
  }
 }
});
