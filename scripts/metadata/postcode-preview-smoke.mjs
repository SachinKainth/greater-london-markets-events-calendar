// Disposable browser preview: exercise the disabled gate regardless of production configuration.
import {createRequire} from "node:module";
import {createServer} from "node:http";
import {readFile,writeFile} from "node:fs/promises";
import {resolve,join,extname,sep} from "node:path";
import process from "node:process";
import assert from "node:assert/strict";
const [site,digest,output]=process.argv.slice(2);
assert(/^[0-9a-f]{64}$/.test(digest));
const root=resolve(site);
const require=createRequire(join(process.env.CALENDAR_BROWSER_TOOLS,"package.json"));
const {chromium}=require("playwright");
const mime={".html":"text/html",".js":"text/javascript",".css":"text/css",".png":"image/png",".json":"application/json"};
const server=createServer(async(req,res)=>{
 try{
  const path=new URL(req.url,"http://localhost").pathname.replace(/^\/project\//,"/");
  const file=resolve(root,"."+path);
  if(!file.startsWith(root+sep))throw Error("invalid path");
  // This is a local-only fixture, not a change to the staged or public site.
  const body=path==="/config/postcode.config.js"
    ? "export const POSTCODE_RELEASE = Object.freeze({enabled:false,snapshotSha256:null});\n"
    : await readFile(file);
  res.writeHead(200,{"Content-Type":mime[extname(file)]??"application/octet-stream"});
  res.end(body);
 }catch{res.writeHead(404);res.end();}
});
await new Promise(r=>server.listen(0,"127.0.0.1",r));
const origin="http://127.0.0.1:"+server.address().port;
let browser;
const cases=[];
try{
 browser=await chromium.launch();
 for(const prefix of ["/","/project/"]){
  const page=await browser.newPage();
  const requests=[],errors=[],external=[],failed=[];
  await page.route("**/*",route=>{
   if(!route.request().url().startsWith(origin+"/")){
    external.push(route.request().url());return route.abort();
   }
   return route.continue();
  });
  page.on("request",req=>{if(req.url().includes("/data/postcodes/"))requests.push(new URL(req.url()).pathname);});
  page.on("pageerror",error=>errors.push(String(error)));
  page.on("response",res=>{if(res.status()>=400)failed.push(res.url());});
  await page.goto(origin+prefix+"index.html");
  await page.locator("#filter-query").waitFor();
  assert.equal(await page.locator(".month").count(),12);
  assert.match(await page.locator("#filterCoverage").textContent(),/Postcode search is not enabled/);
  assert.deepEqual(requests,[]);
  const result=await page.evaluate(async snapshotSha256=>{
   const {lookupStaticPostcode}=await import("./js/core/staticPostcodeLookup.js");
   return {valid:await lookupStaticPostcode("SW1A 1AA",{snapshotSha256}),
           unsupported:await lookupStaticPostcode("BT1 5GS",{snapshotSha256}),
           invalid:await lookupStaticPostcode("bad",{snapshotSha256})};
  },digest);
  assert.equal(result.valid.status,"resolved");
  assert(result.valid.origin.latitude>51.49&&result.valid.origin.latitude<51.51);
  assert(result.valid.origin.longitude> -0.16&&result.valid.origin.longitude< -0.12);
  assert.equal(result.unsupported.status,"unsupported-region");
  assert.equal(result.invalid.status,"invalid");
  const base=prefix+"data/postcodes/snapshots/"+digest+"/";
  assert.equal(requests.length,2);
  assert.equal(requests[0],base+"manifest.json");
  assert.match(requests[1],/^.*\/\d{4}-\d{2}-\d{2}\/SW1A\.json$/);
  assert(requests[1].startsWith(base));
  assert(requests.every(path=>!path.includes("1AA")));
  assert.deepEqual(errors,[]);
  assert.deepEqual(external,[]);
  assert.deepEqual(failed,[]);
  cases.push({prefix,publicGate:"disabled",requestCount:requests.length,lookupStatus:result.valid.status});
  await page.close();
 }
 await writeFile(output,JSON.stringify({schemaVersion:1,mode:"local Chromium; no deployment",snapshotSha256:digest,cases},null,2)+"\n");
}finally{
 await browser?.close();
 await new Promise(r=>server.close(r));
}
