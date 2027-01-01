// Hosted checks run from CI, never substitute local assets for HTTP responses.
import {createRequire} from "node:module";
import {readFile,mkdir,writeFile} from "node:fs/promises";
import {resolve,join} from "node:path";
import {createHash} from "node:crypto";
import {Buffer} from "node:buffer";
import {gzipSync} from "node:zlib";
import {execFileSync} from "node:child_process";
import process from "node:process";
import assert from "node:assert/strict";
const require=createRequire(join(process.env.CALENDAR_BROWSER_TOOLS,"package.json"));
const {chromium}=require("playwright");
const output=resolve(process.env.CALENDAR_BROWSER_OUTPUT);
await mkdir(output,{recursive:true});
const baseline="f709f0fec2b5fd2b0af417cf08b359a2a0dad51d";
const files=["data/event-catalog.json","data/2026/calendar.json","data/2027/calendar.json","data/2027/holiday-review.json"];
const before=["js/data/eventCatalog.js","js/data/2026/calendar.js","js/data/2027/calendar.js","js/data/2027/holidayReview.js"];
const stats=bytes=>({bytes:bytes.length,gzipBytes:gzipSync(bytes).length,sha256:createHash("sha256").update(bytes).digest("hex")});
const report={schemaVersion:1,baseline,scope:"Live HTTP and desktop Chromium. PR checks deployed main data; no production changes. Cloudflare hostname candidate can be overridden by repository variable.",payload:{before:[],after:[]},hosts:[]};
for(const path of before)report.payload.before.push({path,...stats(execFileSync("git",["show",baseline+":"+path],{maxBuffer:1048576}))});
for(const path of files)report.payload.after.push({path,...stats(await readFile(path))});
const targets=[["github-pages","https://sachinkainth.github.io/greater-london-markets-events-calendar/"],["cloudflare",process.env.CALENDAR_CLOUDFLARE_URL||"https://greater-london-markets-events-calendar.sachinkainth.workers.dev/"]];
if(process.env.CALENDAR_PREVIEW_URL)targets.push(["cloudflare-preview",process.env.CALENDAR_PREVIEW_URL]);
const browser=await chromium.launch();
try{
 for(const [name,base] of targets){
  const result={name,base,assets:[],errors:[]};
  report.hosts.push(result);
  let context;
  try{
   assert(base.startsWith("https://"),"HTTPS required");
   const url=new URL(base.endsWith("/")?base:base+"/");
   for(const expected of report.payload.after){
    const asset=new URL(expected.path,url);
    asset.searchParams.set("migration-probe",process.env.GITHUB_SHA??"check");
    try{
     const response=await fetch(asset,{signal:AbortSignal.timeout(20000),cache:"no-store"});
     const mime=response.headers.get("content-type")??"";
     assert(response.ok,"HTTP "+response.status);
     assert(/^application\/json\b/i.test(mime),"Incorrect JSON MIME "+mime);
     const bytes=Buffer.from(await response.arrayBuffer());
     const actual=stats(bytes);
     assert.equal(actual.sha256,expected.sha256,"Hosted asset differs from canonical bytes");
     JSON.parse(bytes.toString("utf8"));
     result.assets.push({path:expected.path,status:response.status,mime,cacheControl:response.headers.get("cache-control"),...actual});
    }catch(error){result.errors.push(expected.path+": "+error.message);}
   }
   // Verify actual startup module bytes, not just data that might be identical on older previews.
   const startup=await fetch(new URL("js/start.js",url),{signal:AbortSignal.timeout(20000),cache:"no-store"});
   assert(startup.ok,"Startup module HTTP "+startup.status);
   const startupBytes=Buffer.from(await startup.arrayBuffer());
   assert.equal(stats(startupBytes).sha256,stats(await readFile("js/start.js")).sha256,"Hosted startup module differs");
   result.startupVerified=true;
   context=await browser.newContext({viewport:{width:1440,height:1000},timezoneId:"Europe/London"});
   const page=await context.newPage();
   const pageErrors=[];
   page.on("pageerror",e=>pageErrors.push(String(e)));
   url.searchParams.set("year","2026");
   const start=Date.now();
   await page.goto(url.href,{timeout:30000,waitUntil:"domcontentloaded"});
   await page.waitForFunction(()=>document.querySelectorAll(".month").length===12,{},{timeout:30000});
   result.readyMs=Date.now()-start;
   const actual=await page.evaluate(async()=>{
    const loader=await import(new URL("js/data/index.js",location.href).href);
    const next=await loader.getCalendarData(2027);
    return {year:Number(document.querySelector("h1")?.textContent.match(/\d{4}$/)?.[0]),title:document.querySelector("h1")?.textContent,count:document.querySelectorAll(".event").length,anchors:document.querySelectorAll(".month").length,build:globalThis.CALENDAR_BUILD_INFO??null,nextYear:next.year,nextExplicit:next.individualEvents.length,nextRules:next.normalSchedules.length,nextReviewIds:next.holidayReviewEventIds.length,results:document.getElementById("filterResults")?.textContent};
   });
   result.page=actual;
   result.pageErrors=pageErrors;
   assert.equal(actual.year,2026);
   assert.equal(actual.title,"Greater London Markets & Events Calendar 2026");
   assert.equal(actual.count,141);
   assert.equal(actual.nextYear,2027);
   assert.equal(actual.nextExplicit,626);
   assert.equal(actual.nextRules,161);
   assert.equal(actual.nextReviewIds,116);
   assert.deepEqual(pageErrors,[]);
   await page.goto(new URL("#month11",url).href);
   assert.equal(await page.locator("#month11").count(),1);
   if(name==="github-pages"){
    assert.match(actual.build?.sha??"",/^[a-f0-9]{40}$/,"Pages build SHA missing");
    if(process.env.EXPECTED_PAGES_SHA)assert.equal(actual.build.sha,process.env.EXPECTED_PAGES_SHA);
   }
   result.metadataVerified=name==="github-pages"?true:/^[a-f0-9]{40}$/.test(actual.build?.sha??"");
   await page.screenshot({path:join(output,name+".png")});
   const mobile=await browser.newContext({viewport:{width:390,height:844},timezoneId:"Europe/London"});
   try{
    const mobilePage=await mobile.newPage(),mobileErrors=[];
    mobilePage.on("pageerror",e=>mobileErrors.push(String(e)));
    const mobileStart=Date.now();
    await mobilePage.goto(url.href,{timeout:30000,waitUntil:"domcontentloaded"});
    await mobilePage.waitForFunction(()=>document.querySelectorAll(".month").length===12,{},{timeout:30000});
    result.mobile={readyMs:Date.now()-mobileStart,events:await mobilePage.locator(".event").count(),overflow:await mobilePage.evaluate(()=>document.documentElement.scrollWidth>innerWidth),errors:mobileErrors};
    assert.equal(result.mobile.events,141);
    assert.equal(result.mobile.overflow,false);
    assert.deepEqual(mobileErrors,[]);
    await mobilePage.screenshot({path:join(output,name+"-mobile.png")});
   }finally{await mobile.close();}
  }catch(error){result.errors.push(String(error));}
  finally{await context?.close();}
  console.log("HOSTED_MIGRATION "+JSON.stringify(result));
 }
}finally{
 await browser.close();
 await writeFile(join(output,"hosted-report.json"),JSON.stringify(report,null,2)+"\n");
}
if(report.hosts.some(h=>h.errors.length))process.exitCode=1;
