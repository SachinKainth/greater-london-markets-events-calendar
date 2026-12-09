// Live diagnostic, deliberately separate from mocked browser acceptance tests.
import {createRequire} from "node:module";
import {join} from "node:path";
import {mkdir,writeFile,readFile} from "node:fs/promises";
import process from "node:process";
import assert from "node:assert/strict";
const require=createRequire(join(process.env.CALENDAR_BROWSER_TOOLS,"package.json"));
const {chromium}=require("playwright");
const output=process.env.CALENDAR_BROWSER_OUTPUT;
await mkdir(output,{recursive:true});
const targets=["https://sachinkainth.github.io/greater-london-markets-events-calendar/"];
const preview=process.env.CLOUDFLARE_PROBE_URL?.trim();
if(preview){
 const u=new URL(preview);
 assert(u.protocol==="https:"&&!u.username&&!u.password&&!u.port&&!u.search&&!u.hash);
 assert(/^(?:[a-z0-9-]+-)?greater-london-markets-events-calendar\.sachinkainth\.workers\.dev$/.test(u.hostname),"Unrecognised project preview host");
 targets.push(u.href);
}
const source=await readFile(new URL("../js/core/postcodeLookup.js",import.meta.url),"utf8");
const geo=await readFile(new URL("../js/core/geographyFilter.js",import.meta.url),"utf8");
const boroughs=await readFile(new URL("../js/core/boroughs.js",import.meta.url),"utf8");
const browser=await chromium.launch();
const report={schemaVersion:1,checkedAt:new Date().toISOString(),scope:"Fixed public example postcode only; live CORS from hosted origin, checked-out adapter; no visitor input or returned point retained",cases:[]};
try{
 for(const target of targets){
  const context=await browser.newContext({serviceWorkers:"block"});
  const item={target,status:"failed"};
  try{
   const page=await context.newPage();
   const response=await page.goto(target,{waitUntil:"domcontentloaded",timeout:30000});
   assert(response?.ok(),"Hosted page did not load successfully");
   assert.equal(new URL(page.url()).origin,new URL(target).origin,"Unexpected hosted origin");
   // Inline isolated test modules via data URLs. Only the provider request is live;
   // the tested adapter is the exact checked-out source, not a reimplementation.
   const result=await page.evaluate(async({source,geo,boroughs})=>{
    const moduleUrl=s=>"data:text/javascript;charset=utf-8,"+encodeURIComponent(s);
    const b=moduleUrl(boroughs);
    const g=moduleUrl(geo.replace('"./boroughs.js"',JSON.stringify(b)));
    const lookup=moduleUrl(source.replace('"./geographyFilter.js"',JSON.stringify(g)));
    const {lookupPostcode}=await import(lookup);
    const value=await lookupPostcode("SW1A 1AA",{signal:AbortSignal.timeout(10000)});
    return {status:value.status,validPoint:!!value.origin&&Number.isFinite(value.origin.latitude)&&Number.isFinite(value.origin.longitude)};
   },{source,geo,boroughs});
   item.lookupStatus=result.status;item.validPoint=result.validPoint;
   assert.equal(result.status,"resolved");assert(result.validPoint);
   item.status="passed";
  }catch(error){item.error=String(error);}
  finally{await context.close();report.cases.push(item);}
 }
}finally{
 await browser.close();
 await writeFile(join(output,"hosted-postcode-probe.json"),JSON.stringify(report,null,2)+"\n");
 console.log(JSON.stringify(report));
}
assert(report.cases.every(x=>x.status==="passed"),"Hosted postcode probe failed");
