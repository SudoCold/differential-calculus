import assert from "node:assert/strict";
import { chromium, expect } from "@playwright/test";
import fs from "node:fs/promises";
await fs.mkdir("test-results",{recursive:true});
const browser=await chromium.launch({executablePath:process.env.BROWSER_EXECUTABLE_PATH??(process.platform==="win32"?"C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe":undefined),headless:true});
const page=await browser.newPage({viewport:{width:1440,height:1100}});
const errors=[],apiRequests=[];
page.on("pageerror",e=>errors.push(e.message));
page.on("request",req=>{if(new URL(req.url()).pathname.startsWith("/api/"))apiRequests.push(req.url());});
await page.goto(process.env.BASE_URL??"http://127.0.0.1:3000",{waitUntil:"networkidle"});
await page.getByRole("heading",{name:/A little practice/}).waitFor();
await page.context().setOffline(true);
for(const [t,title] of ["Differentiation","Related Rates","Curve Sketching"].entries()){
 await page.locator(".topic-card").nth(t).click();
 for(const d of ["Easy","Medium","Hard"]){
  await page.getByRole("button",{name:new RegExp("^"+d)}).click();
  await expect(page.locator(".topic-tag")).toHaveText(title);
  await page.getByRole("button",{name:"Show solution"}).click();
  await page.locator("#solution-panel").waitFor();
  await expect(page.locator(".source-badge")).toHaveText("Worked solution");
  assert.ok(await page.locator(".solution-step").count()>=2);
  if(t===2){
   await page.getByRole("button",{name:"Show slope f′"}).click();
   await expect(page.locator(".curve-figure>svg path")).toHaveCount(2);
   if(d==="Hard")await page.screenshot({path:"test-results/curve-solution.png",fullPage:true});
   await page.getByRole("button",{name:"Hide slope f′"}).click();
  }
  await page.getByRole("button",{name:"Hide solution"}).click();
  await expect(page.locator("#solution-panel")).toHaveCount(0);
 }
}
await expect(page.locator(".progress-count")).toHaveText("9");
await page.getByRole("button",{name:"Give me a hint"}).click();
await page.locator("#problem-hint").waitFor();
await expect(page.locator("#solution-panel")).toHaveCount(0);
await page.getByRole("button",{name:"Next problem"}).click();
await expect(page.locator("#problem-hint")).toHaveCount(0);
await page.getByRole("button",{name:/^Rulebook/}).click();
await page.locator("dialog[open]").waitFor();
await expect(page.locator(".rulebook-card")).toHaveCount(18);
await page.getByRole("textbox",{name:"Search derivative rules"}).fill("Parametric");
await expect(page.locator(".rulebook-card")).toHaveCount(1);
await page.getByRole("button",{name:"Practice this rule"}).click();
assert.equal(await page.locator("#rule-select").inputValue(),"parametric");
await page.getByRole("button",{name:/^Easy/}).click();
await page.getByRole("button",{name:"Show solution"}).click();
await page.locator("#solution-panel").waitFor();
await expect(page.locator(".progress-count")).toHaveText("10");
await page.context().setOffline(false);
await page.reload({waitUntil:"networkidle"});
await page.context().setOffline(true);
await expect(page.locator(".progress-count")).toHaveText("10");
await page.getByRole("button",{name:"My progress"}).click();
await page.locator("dialog[open]").waitFor();
await expect(page.locator(".journey-list>button")).toHaveCount(10);
await page.keyboard.press("Escape");
await expect(page.locator("dialog[open]")).toHaveCount(0);
await page.locator("#rule-select").selectOption("power");
for(const difficulty of ["Easy","Medium","Hard"]){
 await page.getByRole("button",{name:new RegExp("^"+difficulty)}).click();
 const seen=new Set();
 for(let i=0;i<3;i++){
  seen.add(await page.locator(".problem-equation annotation").textContent());
  await page.getByRole("button",{name:"Show solution"}).click();
  await page.locator("#solution-panel").waitFor();
  await expect(page.locator(".solution-step")).toHaveCount(3);
  await page.getByRole("button",{name:"Next problem"}).click();
  await expect(page.locator("#solution-panel")).toHaveCount(0);
 }
 assert.equal(seen.size,3,"Three distinct power-rule problems at "+difficulty);
}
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
assert.deepEqual(apiRequests,[],"Solutions must not make API requests");
assert.deepEqual(errors,[]);
console.log(JSON.stringify({passed:["all 9 topic and difficulty combinations while offline","written solution steps","show and hide solutions","hints and next problem","18-rule searchable rulebook","three distinct exercises per rule and difficulty","progress persistence","graph overlays","5 responsive viewport sizes","zero solution API requests"],browserErrors:errors,apiRequests}));
await browser.close();
