// Actual published snapshot, disposable HTTP server, response-only feature flag and year selection.
// No fixture postcode responses, no public deployment, no visitor inputs.
import {createRequire} from "node:module";
import {createServer} from "node:http";
import {readFile,writeFile} from "node:fs/promises";
import {resolve,join,extname,sep} from "node:path";
import process from "node:process";
import assert from "node:assert/strict";
import {getCalendarData} from "../../js/data/index.js";
import {buildOccurrenceIndex} from "../../js/core/occurrenceIndex.js";
import {initialFilterState,reduceFilters,selectOccurrenceMatches} from "../../js/core/filterState.js";
const [site,digest,output]=process.argv.slice(2);
assert(/^[0-9a-f]{64}$/.test(digest));
const root=resolve(site),snapshot=join(root,"data/postcodes/snapshots",digest);
const manifest=JSON.parse(await readFile(join(snapshot,"manifest.json"),"utf8"));
const readShard=async code=>JSON.parse(await readFile(join(snapshot,manifest.release,code+".json"),"utf8"));
const sw=await readShard("SW1A");
const [latitude,longitude]=sw.units["1AA"];
const point={latitude,longitude};
let missing=null,nullUnit=null;
for(const code of manifest.outwardCodes){
 const shard=await readShard(code);
 if(!nullUnit){
  const unit=Object.keys(shard.units).find(k=>shard.units[k]===null);
  if(unit)nullUnit={code,unit};
 }
 if(!missing){
  const unit=["0AA","9ZZ","1AA","9AA"].find(k=>!Object.hasOwn(shard.units,k));
  if(unit)missing={code,unit};
 }
 if(missing&&nullUnit)break;
}
assert(missing&&nullUnit,"Expected absent and unusable units in real release");
const require=createRequire(join(process.env.CALENDAR_BROWSER_TOOLS,"package.json"));
const {chromium}=require("playwright");
const {AxeBuilder}=require("@axe-core/playwright");
const mime={".html":"text/html",".js":"text/javascript",".css":"text/css",".png":"image/png",".json":"application/json"};
const server=createServer(async(req,res)=>{
 try{
  const path=new URL(req.url,"http://localhost").pathname;
  const m=/^\/(2026|2027)\/calendar\/(.+)$/.exec(path);
  if(!m)throw Error("path");
  const file=resolve(root,m[2]);
  if(!file.startsWith(root+sep))throw Error("path");
  let body=await readFile(file);
  if(m[2]==="config/calendar.config.js")body=body.toString().replace(/ACTIVE_YEAR = \d{4}/,"ACTIVE_YEAR = "+m[1]);
  if(m[2]==="config/postcode.config.js"){
   const text=body.toString();
   assert(text.includes("enabled:false,snapshotSha256:null"));
   body=text.replace("enabled:false,snapshotSha256:null","enabled:true,snapshotSha256:"+JSON.stringify(digest));
  }
  res.writeHead(200,{"Content-Type":mime[extname(file)]??"application/octet-stream"});res.end(body);
 }catch{res.writeHead(404);res.end();}
});
await new Promise(r=>server.listen(0,"127.0.0.1",r));
const origin="http://127.0.0.1:"+server.address().port;
const browser=await chromium.launch(),cases=[];
try{
 for(const year of [2026,2027]){
  const index=buildOccurrenceIndex(await getCalendarData(year)),initial=initialFilterState(year);
  for(const [viewport,width,height] of [["desktop",1440,1000],["mobile",390,844]]){
   const context=await browser.newContext({viewport:{width,height},timezoneId:"Europe/London"});
   try{
    const page=await context.newPage(),requests=[],external=[],errors=[],failed=[];
    await page.route("**/*",route=>{
     const url=route.request().url();
     if(!url.startsWith(origin+"/")){external.push(url);return route.abort();}
     if(url.includes("/data/postcodes/"))requests.push(new URL(url).pathname);
     return route.continue();
    });
    page.on("pageerror",e=>errors.push(String(e)));
    page.on("response",r=>{if(r.status()>=400&&!r.url().endsWith("/js/build-meta.js"))failed.push(r.url());});
    await page.goto(origin+"/"+year+"/calendar/index.html?keep=yes");
    await page.locator("#filter-query").waitFor();
    await page.locator(".advanced-filters summary").click();
    const field=page.locator("#filter-postcode"),status=page.locator("#filter-postcode-status"),radius=page.locator("#filter-radius-miles");
    const basePath="/"+year+"/calendar/data/postcodes/snapshots/"+digest+"/";
    const expectedRequests=code=>[basePath+"manifest.json",basePath+manifest.release+"/"+code+".json"];
    let state=initial;
    async function expectMatches(){
     const matches=selectOccurrenceMatches(index,state),normal=matches.filter(x=>x.occurrence.kind==="normal").length;
     await page.waitForFunction(({count,normal})=>{
      const t=document.getElementById("filterResults")?.textContent??"";
      return count===0?t.startsWith("No matching events"):t.startsWith(count+" matching occurrences — "+(count-normal)+" dated or legacy recurring; "+normal+" usual market patterns");
     },{count:matches.length,normal});
     assert.equal(await page.locator(".event:not(.normal-schedules .event)").count(),matches.length-normal);
     assert.equal(await page.locator(".normal-schedules").evaluateAll(nodes=>nodes.reduce((n,g)=>n+Number(g.dataset.count),0)),normal);
     return matches.length;
    }
    async function submit(value,expected){
     await field.fill(value);await field.press("Enter");
     await page.waitForFunction(text=>document.getElementById("filter-postcode-status")?.textContent.includes(text),expected);
     assert((await status.textContent()).includes(expected));
    }
    assert.deepEqual(requests,[]);
    await submit("bad","Enter a complete UK postcode");
    assert.equal(await field.getAttribute("aria-invalid"),"true");assert.deepEqual(requests,[]);
    await submit("SW1A 1AA","Radius applied.");
    assert.deepEqual(requests,expectedRequests("SW1A"));
    state=reduceFilters(initial,{type:"geography",value:{radius:{origin:point,miles:5}}});
    const within5=await expectMatches();
    await page.locator("#filter-borough-E09000033").check();
    state=reduceFilters(state,{type:"geography",value:{...state.geography,boroughIds:["E09000033"]}});
    const boroughMatches=await expectMatches();
    await radius.selectOption("0.25");
    state=reduceFilters(state,{type:"geography",value:{...state.geography,radius:{origin:point,miles:0.25}}});
    const withinQuarter=await expectMatches();
    assert(withinQuarter<=boroughMatches&&boroughMatches<=within5);
    assert.equal(requests.length,2);
    await page.locator("#filter-admission").selectOption("free");
    state=reduceFilters(state,{type:"admission",value:{status:"free"}});
    const freeMatches=await expectMatches();
    assert(freeMatches<=withinQuarter);
    assert(!/SW1A|1AA|latitude|radius=/.test(page.url()));
    const text=await page.locator("fieldset").filter({has:page.getByText("Postcode radius",{exact:true})}).textContent();
    assert(text.includes("Royal Mail")&&text.includes("National Statistics")&&text.includes("IP address"));
    assert.equal(await page.getByRole("link",{name:"Open Government Licence",exact:true}).count(),1);
    const axe=await new AxeBuilder({page}).analyze();
    assert(!axe.violations.some(v=>["serious","critical"].includes(v.impact)));
    assert(!(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth)));
    await page.getByRole("button",{name:"Clear postcode radius",exact:true}).click();
    state=reduceFilters(state,{type:"geography",value:{boroughIds:["E09000033"]}});await expectMatches();
    assert.equal(await field.inputValue(),"");
    await submit(missing.code+" "+missing.unit,"not recognised");
    assert.deepEqual(requests.slice(2),expectedRequests(missing.code));await expectMatches();
    await submit(nullUnit.code+" "+nullUnit.unit,"No usable coordinates");
    assert.deepEqual(requests.slice(4),expectedRequests(nullUnit.code));await expectMatches();
    await submit("BT1 5GS","Northern Ireland");
    assert.equal(requests.length,6);await expectMatches();
    await page.getByRole("button",{name:"Clear all filters",exact:true}).click();state=initial;await expectMatches();
    assert.equal(await field.inputValue(),"");
    assert.equal(await page.evaluate(()=>localStorage.length+sessionStorage.length),0);
    assert.deepEqual(external,[]);assert.deepEqual(errors,[]);assert.deepEqual(failed,[]);
    cases.push({year,viewport,within5,boroughMatches,withinQuarter,freeMatches,lookupRequests:requests.length,invalid:true,missing:true,nullCoordinates:true,unsupported:true,axeSeriousCritical:0,privacy:"no external requests, URL or browser storage persistence; only outward shards"});
    console.log("PUBLISHED_POSTCODE_UI "+JSON.stringify(cases.at(-1)));
   }finally{await context.close();}
  }
 }
}finally{
 await writeFile(output,JSON.stringify({schemaVersion:1,scope:"local response-only activation; real published assets; no hosting changes",snapshotSha256:digest,cases},null,2)+"\n");
 await browser.close();await new Promise(r=>server.close(r));
}
