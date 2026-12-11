// Test the actual deployed preview, never patch responses or deploy/activate production.
import {createRequire} from "node:module";
import {readFile,writeFile,mkdir} from "node:fs/promises";
import {join} from "node:path";
import process from "node:process";
import assert from "node:assert/strict";
import {hostedStaticPreviewTarget} from "./hostedStaticPreviewTarget.js";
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
   assert(response?.ok());assert.equal(page.url(),target.url);
   await page.locator("#filter-query").waitFor();
   await page.waitForFunction(sha=>globalThis.CALENDAR_BUILD_INFO?.sha===sha,target.sha);
   const config=await page.evaluate(async()=>({
    postcode:(await import("./config/postcode.config.js")).POSTCODE_RELEASE,
    year:(await import("./config/calendar.config.js")).ACTIVE_YEAR
   }));
   item.year=config.year;
   assert([2026,2027].includes(config.year));assert.equal(await page.locator(".month").count(),12);
   assert.deepEqual(config.postcode,target.mode==="enabled"?{enabled:true,snapshotSha256:digest}:{enabled:false,snapshotSha256:null});
   for(const path of ["README.md","scripts/metadata/stage_public_site.py","docs/architecture/postcode-published-lock.json"]){
    const res=await context.request.get(new URL(path,target.url).href,{maxRedirects:0});
    assert([403,404].includes(res.status()),"Non-public path exposed: "+path);
   }
   assert.deepEqual(requests,[]);
   if(target.mode==="disabled"){
    assert.match(await page.locator("#filterCoverage").textContent(),/Postcode search is not enabled/);
    const res=await context.request.get(new URL("data/postcodes/snapshots/"+digest+"/manifest.json",target.url).href,{maxRedirects:0});
    assert([403,404].includes(res.status()),"Disabled preview exposes postcode snapshot");
   }else{
    await page.locator(".advanced-filters summary").click();
    const field=page.locator("#filter-postcode"),radius=page.locator("#filter-radius-miles");
    const status=page.locator("#filter-postcode-status");
    async function submit(value,message){
     await field.fill(value);await field.press("Enter");
     await page.waitForFunction(t=>document.getElementById("filter-postcode-status")?.textContent.includes(t),message);
     assert((await status.textContent()).includes(message));
    }
    async function expectMatches(miles,boroughIds=[],admission="all"){
     const expected=await page.evaluate(async({miles,boroughIds,admission,year,digest})=>{
      const {lookupStaticPostcode}=await import("./js/core/staticPostcodeLookup.js");
      const {getCalendarData}=await import("./js/data/index.js");
      const {buildOccurrenceIndex}=await import("./js/core/occurrenceIndex.js");
      const {initialFilterState,reduceFilters,selectOccurrenceMatches}=await import("./js/core/filterState.js");
      // Read the already loaded static assets from a separate fetch path only
      // once, outside UI network accounting below.
      const result=await lookupStaticPostcode("SW1A 1AA",{snapshotSha256:digest});
      if(result.status!=="resolved")throw Error("Static lookup failed");
      const index=buildOccurrenceIndex(await getCalendarData(year));
      let state=initialFilterState(year);
      state=reduceFilters(state,{type:"geography",value:{radius:{origin:result.origin,miles},boroughIds}});
      state=reduceFilters(state,{type:"admission",value:{status:admission}});
      const matches=selectOccurrenceMatches(index,state);
      return {count:matches.length,normal:matches.filter(x=>x.occurrence.kind==="normal").length};
     },{miles,boroughIds,admission,year:config.year,digest});
     await page.waitForFunction(({count,normal})=>{
      const text=document.getElementById("filterResults")?.textContent??"";
      return count===0?text.startsWith("No matching events"):text.startsWith(count+" matching occurrences — "+(count-normal)+" dated or legacy recurring; "+normal+" usual market patterns");
     },expected);
     return expected.count;
    }
    await submit("bad","Enter a complete UK postcode");assert.deepEqual(requests,[]);
    await submit("SW1A 1AA","Radius applied.");
    const base="/data/postcodes/snapshots/"+digest+"/";
    assert.equal(requests.length,2);assert.equal(requests[0],base+"manifest.json");
    assert(requests[1].startsWith(base)&&/\/\d{4}-\d{2}-\d{2}\/SW1A\.json$/.test(requests[1]));
    const initialCount=await expectMatches(5);
    await page.locator("#filter-borough-E09000033").check();
    const boroughCount=await expectMatches(5,["E09000033"]);
    await radius.selectOption("0.25");
    const quarterCount=await expectMatches(0.25,["E09000033"]);
    await page.locator("#filter-admission").selectOption("free");
    const freeCount=await expectMatches(0.25,["E09000033"],"free");
    assert(freeCount<=quarterCount&&quarterCount<=boroughCount&&boroughCount<=initialCount);
    // Four independent expected-result checks each use two static GETs.
    assert.equal(requests.length,10);
    await page.getByRole("button",{name:"Clear postcode radius",exact:true}).click();
    await submit("BT1 5GS","Northern Ireland");assert.equal(requests.length,10);
    await page.getByRole("button",{name:"Clear all filters",exact:true}).click();
    assert.equal(await field.inputValue(),"");
    assert(requests.every(p=>p===base+"manifest.json"||p===requests[1]));
    assert(!/SW1A|1AA|latitude|radius=/.test(page.url()));
    assert.equal(await page.evaluate(()=>localStorage.length+sessionStorage.length),0);
    item.counts={initialCount,boroughCount,quarterCount,freeCount};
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
