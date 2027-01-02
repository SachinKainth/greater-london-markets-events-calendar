// Test the actual deployed preview, never patch responses or deploy/activate production.
import {createRequire} from "node:module";
import {readFile,writeFile,mkdir} from "node:fs/promises";
import {join} from "node:path";
import process from "node:process";
import assert from "node:assert/strict";
import {hostedStaticPreviewTarget} from "./hostedStaticPreviewTarget.js";
import {verifyEnabledPostcodeScenario} from "./hostedPostcodeScenario.js";
const target=hostedStaticPreviewTarget(process.env.STATIC_PREVIEW_URL,process.env.STATIC_PREVIEW_SHA,process.env.STATIC_PREVIEW_MODE);
const lock=JSON.parse(await readFile(new URL("../../docs/architecture/postcode-published-lock.json",import.meta.url),"utf8"));
const digest=lock.provenanceSha256;
assert.equal(lock.status,"approved-published");
assert.match(digest,/^[a-f0-9]{64}$/);
const require=createRequire(join(process.env.CALENDAR_BROWSER_TOOLS,"package.json"));
const {chromium}=require("playwright");
const {AxeBuilder}=require("@axe-core/playwright");
const output=process.env.CALENDAR_BROWSER_OUTPUT;
await mkdir(output,{recursive:true});
const report={schemaVersion:1,checkedAt:new Date().toISOString(),target,expectedSnapshot:digest,
 scope:"Actual non-production hosted preview; fixed public example postcode only; no returned coordinates retained; no host configuration changed",cases:[]};
const browser=await chromium.launch();
try{
 for(const [viewport,width,height] of [["desktop",1440,1000],["mobile",390,844]]){
  const item={viewport,status:"failed"};
  const context=await browser.newContext({viewport:{width,height},timezoneId:"Europe/London",serviceWorkers:"block"});
  try{
   const page=await context.newPage(),requests=[],external=[],errors=[];
   const origin=new URL(target.url).origin;
   await page.route("**/*",route=>{
    const u=new URL(route.request().url());
    if(u.origin!==origin){external.push(u.origin);return route.abort();}
    if(u.pathname.includes("/data/postcodes/"))requests.push(u.pathname+u.search);
    return route.continue();
   });
   page.on("pageerror",error=>errors.push(String(error)));
   const response=await page.goto(target.url,{waitUntil:"domcontentloaded",timeout:30000});
   // Record only HTTP status and redirect origin, not query strings, tokens,
   // response bodies or private headers.
   item.httpStatus=response?.status()??null;
   item.finalOrigin=new URL(page.url()).origin;
   assert(response?.ok(),"Preview navigation returned HTTP "+item.httpStatus);
   assert.equal(page.url(),target.url,"Preview did not remain at its expected URL");
   await page.locator("#filter-query").waitFor();
   // Collect independent hosting diagnostics before enforcing build identity.
   const meta=await page.evaluate(()=>globalThis.CALENDAR_BUILD_INFO?.sha??null);
   item.observedBuildSha=typeof meta==="string"&&(/^[0-9a-f]{7,40}$/.test(meta)||meta==="development")?meta:null;
   item.publicPathStatus={};
   for(const path of ["js/build-meta.js","README.md","scripts/metadata/stage_public_site.py","docs/architecture/postcode-published-lock.json"]){
    const res=await context.request.get(new URL(path,target.url).href,{maxRedirects:0,timeout:10000});
    item.publicPathStatus[path]=res.status();
   }
   assert.equal(item.observedBuildSha,target.sha,"Hosted build identity does not match expected commit");
   const config=await page.evaluate(async()=>({
    postcode:(await import("./config/postcode.config.js")).POSTCODE_RELEASE,
    year:Number(document.querySelector("h1")?.textContent.match(/\d{4}$/)?.[0])
   }));
   item.year=config.year;
   assert(Number.isInteger(config.year)&&config.year>=2026);assert.equal(await page.locator(".month").count(),12);
   assert.deepEqual(config.postcode,target.mode==="enabled"?{enabled:true,snapshotSha256:digest}:{enabled:false,snapshotSha256:null});
   for(const path of ["README.md","scripts/metadata/stage_public_site.py","docs/architecture/postcode-published-lock.json"]){
    assert([403,404].includes(item.publicPathStatus[path]),"Non-public path exposed: "+path);
   }
   assert.deepEqual(requests,[]);
   if(target.mode==="disabled"){
    assert.match(await page.locator("#filterCoverage").textContent(),/Postcode search is not enabled/);
    const res=await context.request.get(new URL("data/postcodes/snapshots/"+digest+"/manifest.json",target.url).href,{maxRedirects:0});
    assert([403,404].includes(res.status()),"Disabled preview exposes postcode snapshot");
   }else{
    await page.locator(".advanced-filters summary").click();
    item.counts=await verifyEnabledPostcodeScenario({page,requests,year:config.year,
     base:"/data/postcodes/snapshots/"+digest+"/",requirePositiveInitialCount:false,checkPreviewDetails:true});
    item.staticRequests=requests.length;
   }
   const axe=await new AxeBuilder({page}).analyze();
   assert(!axe.violations.some(v=>["serious","critical"].includes(v.impact)));
   assert(!(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth)));
   assert.deepEqual(external,[]);assert.deepEqual(errors,[]);
   item.status="passed";
  }catch(error){item.error=String(error);}
  finally{await context.close();report.cases.push(item);}
 }
}finally{
 await browser.close();
 await writeFile(join(output,"hosted-static-postcode-preview.json"),JSON.stringify(report,null,2)+"\n");
 console.log(JSON.stringify(report));
}
assert(report.cases.every(x=>x.status==="passed"),"Hosted static preview verification failed");
