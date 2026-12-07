import {chromium} from "playwright";
import AxeBuilder from "@axe-core/playwright";
import {createServer} from "node:http";
import {readFile,writeFile,mkdir,readdir} from "node:fs/promises";
import {resolve,extname,join} from "node:path";
import {fileURLToPath} from "node:url";
import {gzipSync} from "node:zlib";
import assert from "node:assert/strict";
import process from "node:process";
import {Buffer} from "node:buffer";
const here=fileURLToPath(new URL(".",import.meta.url)),repo=resolve(here,"../.."),out=join(here,"evidence");
await mkdir(out,{recursive:true});
const mime={".html":"text/html",".js":"text/javascript",".css":"text/css",".png":"image/png"};
const server=createServer(async(req,res)=>{
 try{
  const path=new URL(req.url,"http://localhost").pathname;
  const isExperiment=path.startsWith("/repo-preview/");
  const base=isExperiment?join(here,"dist"):repo;
  const relative=isExperiment?path.slice("/repo-preview/".length):path.replace(/^\/baseline\//,"");
  const file=resolve(base,relative);
  if(!file.startsWith(base+"/"))throw Error("path");
  let data=await readFile(file);
  // Local-only simulation of the approved 2027 preview; no file mutation.
  if(!isExperiment && relative==="config/calendar.config.js")data=Buffer.from(data.toString().replace("ACTIVE_YEAR = 2026","ACTIVE_YEAR = 2027"));
  res.writeHead(200,{"Content-Type":mime[extname(file)]??"application/octet-stream"});res.end(data);
 }catch{res.writeHead(404);res.end();}
});
await new Promise(r=>server.listen(0,"127.0.0.1",r));
const origin="http://127.0.0.1:"+server.address().port;
const browser=await chromium.launch({headless:true});
const report={node:process.version,results:[],assets:[]};
try{
 for(let trial=0;trial<3;trial++) for(const [label,width,height] of [["desktop",1440,1000],["mobile",390,844]]){
  const order=["baseline","vanilla","react"];
  for(const mode of [...order.slice(trial),...order.slice(0,trial)]){
   const context=await browser.newContext({viewport:{width,height}});
   const page=await context.newPage();await page.clock.setFixedTime(new Date("2027-06-15T12:00:00Z"));const errors=[];page.on("pageerror",e=>errors.push(String(e)));
   const url=origin+(mode==="baseline"?"/baseline/index.html":"/repo-preview/"+mode+".html");
   const start=Date.now();await page.goto(url);
   if(mode==="baseline")await page.waitForFunction(()=>document.querySelectorAll(".month").length===12);
   else await page.waitForFunction(()=>document.documentElement.dataset.ready==="true");
   const initialMs=Date.now()-start;
   const base=await page.evaluate(()=>({nodes:document.querySelectorAll("*").length,overflow:document.documentElement.scrollWidth>innerWidth,modelMs:Number(document.documentElement.dataset.modelMs??0),resources:performance.getEntriesByType("resource").map(r=>({url:r.name,bytes:r.decodedBodySize})),title:document.title}));
   assert(!base.overflow,mode+" horizontal overflow "+label);
   const accessibility=await new AxeBuilder({page}).analyze();
   const item={trial:trial+1,mode,label,initialMs,...base,accessibility:accessibility.violations.map(v=>({id:v.id,impact:v.impact,nodes:v.nodes.length}))};
   await page.getByRole("link",{name:"Jun",exact:true}).click();
   assert.equal(new URL(page.url()).hash,"#month5");
   assert.equal(await page.locator("#month5").count(),1);
   await page.getByRole("link",{name:"Today",exact:true}).click();
   assert.equal(new URL(page.url()).hash,"#today");
   assert.equal(await page.locator("#today").count(),1);
   item.navigation=true;
   if(mode!=="baseline"){
    await page.locator("#query").focus();
    await page.keyboard.type("art");
    await page.waitForFunction(()=>new URLSearchParams(location.search).get("q")==="art");
    assert.equal(await page.locator("#result").textContent(),"108 explicit / 177 regular");
    await page.keyboard.press("ControlOrMeta+a");await page.keyboard.press("Backspace");
    await page.waitForFunction(()=>!new URLSearchParams(location.search).has("q"));
    assert.equal(await page.locator("#result").textContent(),"626 explicit / 24377 regular");
    const times=[];
    for(const q of ["art","market","chiswick",""]){
     const t=Date.now();await page.locator("#query").fill(q);
     await page.waitForFunction(q=>new URLSearchParams(location.search).get("q")===(q||null),q);
     times.push({query:q,ms:Date.now()-t,result:await page.locator("#result").textContent()});
    }
    await page.locator("#boroughs").selectOption(["Ealing","Camden"]);
    await page.locator("#maxPrice").selectOption("10");
    await page.locator("#radius").selectOption("6");
    await page.waitForFunction(()=>new URLSearchParams(location.search).get("radius")==="6");
    item.combined=await page.locator("#result").textContent();
    await page.reload();await page.waitForFunction(()=>document.documentElement.dataset.ready==="true");
    assert.equal(await page.locator("#result").textContent(),item.combined);
    item.filters=times;
    await page.getByRole("button",{name:"Clear"}).click();
    await page.waitForFunction(()=>location.search==="");
    assert.equal(await page.locator("#result").textContent(),"626 explicit / 24377 regular");
    const details=page.locator("details").filter({has:page.locator("summary",{hasText:"Regular markets"})}).first();
    await details.locator("summary").focus();await page.keyboard.press("Enter");await details.locator("li").first().waitFor();
    item.keyboard=true;
   }
   assert.deepEqual(errors,[]);if(trial===0){await page.evaluate(()=>window.scrollTo(0,0));await page.screenshot({path:join(out,mode+"-"+label+".png")});}
   console.log("COMPARISON_RESULT "+JSON.stringify({trial:item.trial,mode,label,initialMs,modelMs:item.modelMs,nodes:item.nodes,accessibility:item.accessibility,filters:item.filters,combined:item.combined,navigation:item.navigation,keyboard:item.keyboard}));
   report.results.push(item);await context.close();
  }
  const v=report.results.find(r=>r.trial===trial+1&&r.label===label&&r.mode==="vanilla"),r=report.results.find(r=>r.trial===trial+1&&r.label===label&&r.mode==="react");
  assert.equal(v.combined,r.combined);assert.deepEqual(v.filters.map(x=>x.result),r.filters.map(x=>x.result));
 }
 for(const file of await readdir(join(here,"dist/assets"))){
  const data=await readFile(join(here,"dist/assets",file));report.assets.push({file,bytes:data.length,gzipBytes:gzipSync(data).length});
 }
}finally{
 await writeFile(join(out,"report.json"),JSON.stringify(report,null,2)+"\n");await browser.close();server.close();
}
