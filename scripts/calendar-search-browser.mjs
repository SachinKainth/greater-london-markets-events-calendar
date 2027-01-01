// Real-browser checks for the production application, not the React experiment.
// Install isolated, pinned browser tooling outside the checkout.
import {createRequire} from "node:module";
import {createServer} from "node:http";
import {readFile,mkdir,writeFile} from "node:fs/promises";
import {resolve,join,extname,sep} from "node:path";
import {fileURLToPath} from "node:url";
import {Buffer} from "node:buffer";
import process from "node:process";
import assert from "node:assert/strict";
import {getCalendarData} from "../js/data/index.js";
import {buildOccurrenceIndex} from "../js/core/occurrenceIndex.js";
import {initialFilterState,reduceFilters,selectOccurrenceMatches} from "../js/core/filterState.js";
import {resolvedGeography} from "../js/core/geographyFilter.js";
const require=createRequire(join(process.env.CALENDAR_BROWSER_TOOLS,"package.json"));
const {chromium}=require("playwright");
const {AxeBuilder}=require("@axe-core/playwright");
const root=fileURLToPath(new URL("../",import.meta.url));
const output=resolve(process.env.CALENDAR_BROWSER_OUTPUT??"browser-evidence");
await mkdir(output,{recursive:true});
const mime={".html":"text/html",".js":"text/javascript",".css":"text/css",".png":"image/png",".json":"application/json"};
const server=createServer(async(req,res)=>{
 try{
  const path=new URL(req.url,"http://localhost").pathname;
  const route=/^\/(2026|2027)\/calendar\/(.+)$/.exec(path);
  if(!route)throw Error("path");
  const file=resolve(root,route[2]);
  if(!file.startsWith(resolve(root)+sep))throw Error("path");
  let body=await readFile(file);
  // The baseline local browser suite always uses a disabled gate; fixture cases
  // independently replace it. Never fetch a real release in this local harness.
  if(route[2]==="config/postcode.config.js")body=Buffer.from("export const POSTCODE_RELEASE = Object.freeze({enabled:false,snapshotSha256:null});\n");
  res.writeHead(200,{"Content-Type":mime[extname(file)]??"application/octet-stream"});res.end(body);
 }catch{res.writeHead(404);res.end();}
});
await new Promise(r=>server.listen(0,"127.0.0.1",r));
const origin="http://127.0.0.1:"+server.address().port;
const browser=await chromium.launch();
const report={schemaVersion:1,node:process.version,scope:"local Chromium; explicit year URLs and disabled baseline gate, real annual data, isolated enabled fixture, no production deployment or external postcode calls",cases:[],failureCases:[],postcodeCases:[]};
try{
 for(const year of [2026,2027]){
  const index=buildOccurrenceIndex(await getCalendarData(year));
  const initial=initialFilterState(year);
  for(const [viewport,width,height] of [["desktop",1440,1000],["mobile",390,844]]){
   const context=await browser.newContext({viewport:{width,height},timezoneId:"Europe/London"});
   try{
    const page=await context.newPage();await page.clock.setFixedTime(new Date(year+"-06-15T12:00:00Z"));
    const errors=[],failed=[];
    page.on("pageerror",error=>errors.push(String(error)));
    page.on("response",response=>{if(response.url().startsWith(origin)&&response.status()>=400)failed.push(response.url());});
    const url=origin+"/"+year+"/calendar/index.html";
    const query=page.locator("#filter-query");
    async function expectMatches(state){
     const rows=selectOccurrenceMatches(index,state);
     const normal=rows.filter(m=>m.occurrence.kind==="normal").length;
     await page.waitForFunction(({count,normal})=>{
       const status=document.getElementById("filterResults")?.textContent??"";
       return count===0?status.startsWith("No matching events"):status.startsWith(count+" matching occurrences — "+(count-normal)+" dated or legacy recurring; "+normal+" usual market patterns");
     },{count:rows.length,normal});
     assert.equal(await page.locator(".event:not(.normal-schedules .event)").count(),rows.length-normal);
     assert.equal(await page.locator(".normal-schedules").evaluateAll(nodes=>nodes.reduce((n,g)=>n+Number(g.dataset.count),0)),normal);
     return rows.length;
    }
    const start=Date.now();await page.goto(url+"?year="+year+"&keep=yes#month5");
    await query.waitFor();await expectMatches(initial);
    const readyMs=Date.now()-start;
    const jsonProbe=await page.evaluate(async()=>{
      const module=await import("./tests/fixtures/json-compatibility/probe.js");
      return module.data;
    });
    assert.equal(jsonProbe.records[0].name,"Café – test");
    assert.equal(jsonProbe.records[0].overrides.admission,null);
    assert.equal(jsonProbe.records[0].overrides.appendDateToLink,false);
    assert.equal(await page.locator(".month").count(),12);
    assert.equal(await page.locator("#today").count(),1);
    assert.equal(await page.locator(".normal-schedules[open]").count(),0);
    assert.equal(await page.locator(".title").last().textContent(),"Greater London Markets & Events Calendar "+year);
    const initialNodes=await page.locator("*").count();
    const times=[];
    for(const text of ["art","chiswick","no-such-event-abcdef",""]){
     const t=Date.now();await query.fill(text);
     await expectMatches(reduceFilters(initial,{type:"query",value:text}));
     times.push({query:text,ms:Date.now()-t});
     assert.equal(await query.evaluate(node=>document.activeElement===node),true);
    }
    await query.fill("art");await expectMatches(reduceFilters(initial,{type:"query",value:"art"}));
    const jump=page.getByRole("button",{name:"Jump to first matching event",exact:true});
    const first=selectOccurrenceMatches(index,reduceFilters(initial,{type:"query",value:"art"}))[0]?.occurrence;
    if(first){
     await jump.focus();await page.keyboard.press("Enter");
     assert.equal(await page.evaluate(()=>document.activeElement.closest(".day")?.dataset.date),first.date);
     assert.equal(await page.evaluate(()=>document.activeElement.dataset.occurrenceId),first.id,"Actual matching card is focused immediately after jump");
    }
    assert.equal(new URL(page.url()).hash,"#month5");
    assert.equal(new URL(page.url()).searchParams.get("keep"),"yes");
    await page.reload();await query.waitFor();assert.equal(await query.inputValue(),"art");
    await expectMatches(reduceFilters(initial,{type:"query",value:"art"}));
    const advanced=page.locator(".advanced-filters");
    if(!await advanced.evaluate(node=>node.open))await advanced.locator("summary").click();
    await page.locator("#filter-category-markets").check();
    let state=reduceFilters(reduceFilters(initial,{type:"query",value:"art"}),{type:"categories",value:["markets"]});
    await expectMatches(state);
    await page.getByRole("button",{name:"Next 7 days",exact:true}).click();
    state=reduceFilters(state,{type:"dates",from:year+"-06-15",to:year+"-06-21"});await expectMatches(state);
    await page.locator("#filter-borough-E09000009").check();
    state=reduceFilters(state,{type:"geography",value:{boroughIds:["E09000009"]}});await expectMatches(state);
    await page.locator("#filter-admission").selectOption("free");
    state=reduceFilters(state,{type:"admission",value:{status:"free"}});await expectMatches(state);
    await page.getByRole("button",{name:"Clear all filters",exact:true}).click();await expectMatches(initial);
    assert.equal(new URL(page.url()).searchParams.get("q"),null);
    assert.equal(new URL(page.url()).searchParams.get("keep"),"yes");
    if(year===2027){
     const group=page.locator(".normal-schedules").first();await group.locator("summary").focus();
     await page.keyboard.press("Enter");await group.locator(".event").first().waitFor();
     assert.equal(await group.evaluate(node=>node.open),true);
     assert.equal(await group.locator(".normal-schedule-note").count(),1);
     await group.locator("summary").click();
    }
    await page.locator("#todayNav a").click();assert.equal(new URL(page.url()).hash,"#today");
    await page.locator("#monthNav a").nth(11).click();assert.equal(new URL(page.url()).hash,"#month11");
    // Open controls for accessibility and viewport verification.
    if(!await advanced.evaluate(node=>node.open))await advanced.locator("summary").click();
    await page.evaluate(()=>window.scrollTo(0,0));
    const overflow=await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth);
    assert(!overflow,"Horizontal overflow");
    const axe=await new AxeBuilder({page}).analyze();
    const accessibility=axe.violations.map(v=>({id:v.id,impact:v.impact,nodes:v.nodes.map(n=>({target:n.target,summary:n.failureSummary}))}));
    await page.screenshot({path:join(output,year+"-"+viewport+".png")});
    const entry={year,viewport,readyMs,initialNodes,jsonImportProbe:true,queries:times,accessibility,errors,failed,overflow,coverage:await page.locator("#filterCoverage").textContent()};
    report.cases.push(entry);
    console.log("CALENDAR_BROWSER "+JSON.stringify(entry));
    assert.deepEqual(errors,[]);
    // The local server intentionally has no generated deployment metadata.
    assert.deepEqual(failed.filter(url=>!url.includes("/js/build-meta.js")),[]);
    assert(!accessibility.some(v=>["serious","critical"].includes(v.impact)),"Serious/critical accessibility defect");
   }finally{await context.close();}
  }
 }
 // The same static deployment selects different London years across midnight.
 // Use a non-London browser time zone to prove the date is not its local year.
 {
  const context=await browser.newContext({timezoneId:"America/Los_Angeles",viewport:{width:390,height:844}});
  try{
   const page=await context.newPage(),url=origin+"/2027/calendar/index.html";
   await page.clock.setFixedTime(new Date("2026-12-31T23:59:59Z"));
   await page.goto(url);await page.locator("#filter-query").waitFor();
   assert.equal(await page.locator("#yearNav [aria-current=page]").getAttribute("data-year"),"2026");
   await page.clock.setFixedTime(new Date("2027-01-01T00:00:00Z"));
   await page.reload();await page.locator("#filter-query").waitFor();
   assert.equal(await page.locator("#yearNav [aria-current=page]").getAttribute("data-year"),"2027");
   assert.equal(await page.locator("#today").getAttribute("data-date"),"2027-01-01");
   await page.locator("#filter-query").fill("art");
   await page.locator("#yearNav a[data-year='2026']").click();await page.locator("#filter-query").waitFor();
   assert.equal(new URL(page.url()).searchParams.get("year"),"2026");
   assert.equal(await page.locator("#filter-query").inputValue(),"art");
   assert.equal(await page.locator("#yearNav [aria-current=page]").getAttribute("data-year"),"2026");
   assert.equal(await page.locator("#today").count(),0);
   await page.locator("#todayNav a").click();await page.locator("#filter-query").waitFor();
   assert.equal(new URL(page.url()).hash,"#today");
   assert.equal(await page.locator("#yearNav [aria-current=page]").getAttribute("data-year"),"2027");
   await page.goBack();await page.locator("#filter-query").waitFor();
   assert.equal(await page.locator("#yearNav [aria-current=page]").getAttribute("data-year"),"2026");
   report.yearSelection={boundary:true,archive:true,today:true,back:true,searchPreserved:true};
  }finally{await context.close();}
 }
 // Exercise the static postcode UI with a response-only release configuration and same-origin fixtures.
 for(const year of [2026,2027]){
  const index=buildOccurrenceIndex(await getCalendarData(year)),initial=initialFilterState(year);
  const sample=index.occurrences.find(o=>resolvedGeography(o.event).point&&resolvedGeography(o.event).boroughId);
  // The legacy 2026 calendar currently has no verified venue points. Exercise
  // its honest zero-result path with a synthetic origin instead of inventing venue data.
  const {point,boroughId}=sample?resolvedGeography(sample.event):{point:{latitude:51.5,longitude:-0.12},boroughId:"E09000033"};
  for(const [viewport,width,height] of [["desktop",1440,1000],["mobile",390,844]]){
   const context=await browser.newContext({viewport:{width,height},timezoneId:"Europe/London"});
   try{
    const page=await context.newPage(),errors=[],requests=[];
    page.on("pageerror",error=>errors.push(String(error)));
    const digest="a".repeat(64),release="2026-12-10",externalRequests=[];
    await page.route("**/config/postcode.config.js",async route=>{
      const response=await route.fetch(),body=await response.text();
      const enabled=body.replace("enabled:false,snapshotSha256:null", "enabled:true,snapshotSha256:"+JSON.stringify(digest));
      assert.notEqual(enabled,body,"Postcode release fixture injection no longer matches");
      await route.fulfill({response,body:enabled});
    });
    await page.route("**/*",async route=>{
      const url=new URL(route.request().url());
      if(url.origin!==origin){externalRequests.push(url.origin);return route.abort();}
      return route.fallback();
    });
    await page.route("**/data/postcodes/snapshots/**",async route=>{
      const path=new URL(route.request().url()).pathname;
      requests.push(path);
      assert(path.includes("/snapshots/"+digest+"/"));
      const respond=body=>route.fulfill({contentType:"application/json",body:JSON.stringify(body)});
      if(path.endsWith("/manifest.json"))await respond({schemaVersion:1,release,outwardCodes:["SW1A"]});
      else if(path.endsWith("/"+release+"/SW1A.json"))await respond({schemaVersion:1,release,outward:"SW1A",units:{"1AA":[point.latitude,point.longitude]}});
      else await route.fulfill({status:404,body:"unexpected shard"});
    });
    await page.goto(origin+"/"+year+"/calendar/index.html?year="+year+"&keep=yes");
    const query=page.locator("#filter-query"),advanced=page.locator(".advanced-filters");
    await query.waitFor();await advanced.locator("summary").click();
    const postcode=page.locator("#filter-postcode"),radius=page.locator("#filter-radius-miles");
    await postcode.fill("bad");await postcode.press("Enter");
    await page.waitForFunction(()=>document.getElementById("filter-postcode")?.getAttribute("aria-invalid")==="true");
    assert.equal(requests.length,0);
    await postcode.fill("SW1A 1AA");assert.equal(requests.length,0);
    await page.getByRole("button",{name:"Apply postcode radius",exact:true}).click();
    await page.waitForFunction(()=>document.getElementById("filter-postcode-status")?.textContent==="Radius applied.");
    assert.equal(requests.length,2);
    assert(requests[0].endsWith('/manifest.json')&&requests[1].endsWith('/SW1A.json'));
    let state=reduceFilters(initial,{type:"geography",value:{radius:{origin:point,miles:5}}});
    async function expectRadiusMatches(){
      const matches=selectOccurrenceMatches(index,state),normal=matches.filter(m=>m.occurrence.kind==="normal").length;
      await page.waitForFunction(({count,normal})=>{
       const status=document.getElementById("filterResults")?.textContent??"";
       return count===0?status.startsWith("No matching events"):status.startsWith(count+" matching occurrences — "+(count-normal)+" dated or legacy recurring; "+normal+" usual market patterns");
      },{count:matches.length,normal});
      assert.equal(await page.locator(".event:not(.normal-schedules .event)").count(),matches.length-normal);
      assert.equal(await page.locator(".normal-schedules").evaluateAll(nodes=>nodes.reduce((n,g)=>n+Number(g.dataset.count),0)),normal);
      return matches.length;
    }
    const initialMatches=await expectRadiusMatches();assert(sample?initialMatches>0:initialMatches===0);
    await page.locator("#filter-borough-"+boroughId).check();
    state=reduceFilters(state,{type:"geography",value:{...state.geography,boroughIds:[boroughId]}});await expectRadiusMatches();
    await radius.selectOption("0.25");state=reduceFilters(state,{type:"geography",value:{...state.geography,radius:{origin:point,miles:0.25}}});
    const closeMatches=await expectRadiusMatches();assert(sample?closeMatches>0:closeMatches===0);assert.equal(requests.length,2);
    await page.locator("#filter-admission").selectOption("free");state=reduceFilters(state,{type:"admission",value:{status:"free"}});await expectRadiusMatches();
    assert(!page.url().includes("SW1A")&&!page.url().includes("radius")&&!page.url().includes("latitude"));
    const axe=await new AxeBuilder({page}).analyze();assert(!axe.violations.some(v=>["serious","critical"].includes(v.impact)));
    assert(!(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth)));
    await page.getByRole("button",{name:"Clear postcode radius",exact:true}).click();
    assert.equal(await postcode.inputValue(),"");
    state=reduceFilters(state,{type:"geography",value:{boroughIds:[boroughId]}});await expectRadiusMatches();
    await postcode.fill("EC1A 1BB");await postcode.press("Enter");
    await page.waitForFunction(()=>document.getElementById("filter-postcode-status")?.textContent.includes("not recognised"));
    assert.equal(requests.length,3);await expectRadiusMatches();
    await postcode.fill("BT1 5GS");await postcode.press("Enter");
    await page.waitForFunction(()=>document.getElementById("filter-postcode-status")?.textContent.includes("Northern Ireland"));
    assert.equal(requests.length,3);assert.deepEqual(externalRequests,[]);
    assert(requests.every(path=>!path.includes('1AA')&&!path.includes('1BB')&&!path.includes('5GS')));
    await expectRadiusMatches();
    await page.getByRole("button",{name:"Clear all filters",exact:true}).click();state=initial;await expectRadiusMatches();
    assert.equal(await postcode.inputValue(),"");assert.deepEqual(errors,[]);
    await page.screenshot({path:join(output,year+"-"+viewport+"-postcode.png")});
    report.postcodeCases.push({year,viewport,initialMatches,closeMatches,mockedRequests:requests.length,privacy:"no postcode/origin in URL",errors});
   }finally{await context.close();}
  }
 }
 // Corrupt/missing data must produce a visible error, not an empty success.
 for(const [year,path,kind] of [[2026,"data/event-catalog.json","missing"],[2026,"data/2026/calendar.json","malformed"],[2027,"data/2027/calendar.json","missing"],[2027,"data/2027/holiday-review.json","missing"],[2027,"data/2027/holiday-review.json","malformed"]]){
  const context=await browser.newContext();
  try{
   const page=await context.newPage();
   await page.route("**/"+path,route=>route.fulfill({status:kind==="missing"?404:200,contentType:"application/json",body:kind==="missing"?"{}":"{broken"}));
   await page.goto(origin+"/"+year+"/calendar/index.html?year="+year);
   await page.waitForFunction(()=>document.getElementById("filterResults")?.textContent.startsWith("Unable to load calendar data"));
   assert.equal(await page.locator(".event").count(),0);
   report.failureCases.push({year,path,kind,visibleError:true});
   console.log("CALENDAR_LOAD_FAILURE "+JSON.stringify(report.failureCases.at(-1)));
  }finally{await context.close();}
 }
}finally{
 await writeFile(join(output,"report.json"),JSON.stringify(report,null,2)+"\n");await browser.close();server.close();
}
