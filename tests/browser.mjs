import assert from "node:assert/strict";
import { chromium, expect } from "@playwright/test";
import fs from "node:fs/promises";
import {problems,workedSolution} from "../lib/content.ts";
const fixtures=Object.fromEntries(problems.map(p=>[p.id,{source:"reference",solution:workedSolution(p)}]));
await fs.mkdir("test-results",{recursive:true});
const browser=await chromium.launch({executablePath:process.env.BROWSER_EXECUTABLE_PATH??(process.platform==="win32"?"C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe":undefined),headless:true});
const page=await browser.newPage({viewport:{width:1440,height:1100}});
const errors=[];page.on("pageerror",e=>errors.push(e.message));
await page.route("**/api/solution",async route=>{
 const id=route.request().postDataJSON().problemId;
 await route.fulfill({status:200,contentType:"application/json",body:JSON.stringify(fixtures[id])});
});
await page.goto(process.env.BASE_URL??"http://127.0.0.1:3000",{waitUntil:"networkidle"});
await page.getByRole("heading",{name:/A little practice/}).waitFor();
for(const [t,title] of ["Differentiation","Related Rates","Curve Sketching"].entries()){
 await page.locator(".topic-card").nth(t).click();
 for(const d of ["Easy","Medium","Hard"]){
  await page.getByRole("button",{name:new RegExp("^"+d)}).click();
  assert.equal(await page.locator(".topic-tag").innerText(),title);
  await page.getByRole("button",{name:"Show solution"}).click();
  await page.locator("#solution-panel").waitFor();
  assert.equal(await page.locator(".source-badge").innerText(),"Worked solution");
  assert.ok(await page.locator(".solution-step").count()>=2);
  if(t===2){await page.getByRole("button",{name:"Show slope f′"}).click();await expect(page.locator(".curve-figure>svg path")).toHaveCount(2);if(d==="Hard")await page.screenshot({path:"test-results/curve-solution.png",fullPage:true});await page.getByRole("button",{name:"Hide slope f′"}).click();}
  await page.getByRole("button",{name:"Hide solution"}).click();
  await expect(page.locator("#solution-panel")).toHaveCount(0);
 }
}
assert.equal(await page.locator(".progress-count").innerText(),"9");
await page.getByRole("button",{name:"Give me a hint"}).click();
await page.locator("#problem-hint").waitFor();
await expect(page.locator("#solution-panel")).toHaveCount(0);
await page.getByRole("button",{name:"Next problem"}).click();
await expect(page.locator("#problem-hint")).toHaveCount(0);
await page.getByRole("button",{name:/^Rulebook/}).click();
await page.locator("dialog[open]").waitFor();
assert.equal(await page.locator(".rulebook-card").count(),18);
await page.getByRole("textbox",{name:"Search derivative rules"}).fill("Parametric");
await expect(page.locator(".rulebook-card")).toHaveCount(1);
await page.getByRole("button",{name:"Practice this rule"}).click();
assert.equal(await page.locator("#rule-select").inputValue(),"parametric");
await page.getByRole("button",{name:/^Easy/}).click();
await page.getByRole("button",{name:"Show solution"}).click();
await page.locator("#solution-panel").waitFor();
assert.equal(await page.locator(".progress-count").innerText(),"10");
await page.reload({waitUntil:"networkidle"});
assert.equal(await page.locator(".progress-count").innerText(),"10");
await page.getByRole("button",{name:/My progress/}).click();
await page.locator("dialog[open]").waitFor();
assert.equal(await page.locator(".journey-list>button").count(),10);
await page.keyboard.press("Escape");
assert.equal(await page.locator("dialog[open]").count(),0);
await page.getByRole("button",{name:/^Easy/}).click();
await page.locator("#rule-select").selectOption("chain");
await page.getByRole("button",{name:"Show solution"}).click();
await page.locator("#solution-panel").waitFor();
await page.screenshot({path:"test-results/desktop-solution.png",fullPage:true});
await page.getByRole("button",{name:"Hide solution"}).click();
await page.evaluate(()=>scrollTo(0,0));
await page.screenshot({path:"test-results/desktop.png",fullPage:true});
for(const [width,height] of [[375,812],[390,844],[768,1024],[1280,800],[844,390]]){
 await page.setViewportSize({width,height});
 assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false,"Page overflow at "+width);
 if(width===390)await page.screenshot({path:"test-results/mobile.png",fullPage:true});
}
await page.setViewportSize({width:390,height:844});
await page.getByRole("button",{name:/^Rulebook/}).click();
await page.getByRole("textbox",{name:"Search derivative rules"}).fill("hyperbolic");
await expect(page.locator(".rulebook-card")).toHaveCount(2);
await page.screenshot({path:"test-results/mobile-rulebook.png",fullPage:true});
await page.keyboard.press("Escape");
await page.unroute("**/api/solution");
await page.route("**/api/solution",route=>route.fulfill({status:429,contentType:"application/json",body:JSON.stringify({error:"Take a short breather. Please try again in a minute."})}));
await page.locator("#rule-select").selectOption("quotient");
await page.getByRole("button",{name:"Show solution"}).click();
await page.locator(".error-note").waitFor();
assert.match(await page.locator(".error-note").innerText(),/breather/);
await expect(page.locator("#solution-panel")).toHaveCount(0);
assert.deepEqual(errors,[]);
console.log(JSON.stringify({passed:["all 9 topic and difficulty combinations","show and hide solutions","hints without revealing answers","next problem resets hint","18-rule searchable rulebook","per-rule practice navigation","progress persistence and dialog","5 responsive viewport sizes","mobile math in the rulebook","rate-limit error feedback"],browserErrors:errors}));
await browser.close();
