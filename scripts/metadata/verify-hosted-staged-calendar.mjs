// Public assets only; no real visitor inputs. Report a host's observed state, not its dashboard settings.
import {createRequire} from "node:module";
import {Buffer} from "node:buffer";
import {join} from "node:path";
import {readFile,writeFile} from "node:fs/promises";
import {setTimeout as delay} from "node:timers/promises";
import process from "node:process";
import assert from "node:assert/strict";
import {verifyEnabledPostcodeScenario} from "./hostedPostcodeScenario.js";
import {resolveCalendarYear} from "../../js/core/yearSelection.js";
import {PUBLISHED_YEARS} from "../../config/published-years.js";
import {POSTCODE_RELEASE} from "../../config/postcode.config.js";
const verificationTime = new Date();
const expectedYear = resolveCalendarYear("", verificationTime);
const require=createRequire(join(process.env.CALENDAR_BROWSER_TOOLS,"package.json"));
const {chromium}=require("playwright");
const {AxeBuilder}=require("@axe-core/playwright");
const output=process.argv[2];
const worker="greater-london-markets-events-calendar.sachinkainth.workers.dev";
const cloudflareUrl=process.env.CLOUDFLARE_URL||"https://"+worker+"/";
const cf=new URL(cloudflareUrl);
assert(cf.protocol==="https:"&&!cf.username&&!cf.password&&!cf.port&&!cf.search&&!cf.hash&&cf.pathname==="/"&&cf.hostname.endsWith(".workers.dev"),"Expected HTTPS Workers production URL");
const expectedProductionSha=process.env.EXPECTED_PRODUCTION_SHA||null;
if(expectedProductionSha){
 assert(/^[a-f0-9]{40}$/.test(expectedProductionSha),"Expected full production commit SHA");
 assert.equal(cf.hostname,worker,"Exact production verification uses the established Worker");
 assert.equal(process.env.REQUIRE_CLOUDFLARE,"true");
}
const lock=JSON.parse(await readFile(new URL("../../docs/architecture/postcode-published-lock.json",import.meta.url),"utf8"));
assert.equal(lock.status,"approved-published");
assert.match(lock.provenanceSha256,/^[a-f0-9]{64}$/);
const snapshotPath="data/postcodes/snapshots/"+lock.provenanceSha256+"/manifest.json";
const targets=[
 {name:"github-pages",url:"https://sachinkainth.github.io/greater-london-markets-events-calendar/",requireStaged:true,expectedSha:expectedProductionSha},
 {name:"cloudflare-production",url:cf.href,requireStaged:process.env.REQUIRE_CLOUDFLARE==="true",diagnostic:process.env.REQUIRE_CLOUDFLARE!=="true",expectedSha:expectedProductionSha}
];
if(process.env.PREVIEW_URL){
 const url=new URL(process.env.PREVIEW_URL);
 assert(url.protocol==="https:"&&!url.username&&!url.password&&!url.port&&!url.search&&!url.hash&&url.pathname==="/");
 assert(url.hostname.endsWith("-"+cf.hostname)||url.hostname.endsWith("."+cf.hostname),"Not a project preview host");
 assert(/^[a-f0-9]{40}$/.test(process.env.PREVIEW_SHA??""),"Preview commit SHA required");
 targets.push({name:"cloudflare-preview",url:url.href,requireStaged:true,expectedSha:process.env.PREVIEW_SHA});
}else assert(!process.env.PREVIEW_SHA,"Preview SHA requires preview URL");
if(expectedProductionSha){
 assert(Number.isInteger(expectedYear)&&expectedYear>=2026&&expectedYear<=9999);
 assert.deepEqual(POSTCODE_RELEASE,POSTCODE_RELEASE.enabled?{enabled:true,snapshotSha256:lock.provenanceSha256}:{enabled:false,snapshotSha256:null});
}
const report={schemaVersion:2,expectedProduction:expectedProductionSha?{sha:expectedProductionSha,year:expectedYear,postcode:POSTCODE_RELEASE}:null,scope:"Read-only public hosted checks; no deployment or privacy-policy inference",hosts:[]};
const browser=await chromium.launch();
try{
 for(const target of targets){
  const result={...target,assets:[],excluded:[],errors:[]};report.hosts.push(result);
  let context;
  try{
   if(target.expectedSha&&expectedProductionSha){
    // Deployment can complete after the workflow starts. Poll only the public
    // build metadata for the exact expected commit, not an arbitrary URL.
    for(let attempt=0;attempt<24;attempt++){
     try{
      const url=new URL("js/build-meta.js",target.url);
      url.searchParams.set("verify",target.expectedSha);
      const res=await fetch(url,{redirect:"manual",cache:"no-store",signal:AbortSignal.timeout(5000)});
      const body=await res.text();
      if(res.ok&&body.includes(target.expectedSha))break;
     }catch{/* retry while deployment is in progress */}
     if(attempt<23)await delay(10000);
    }
   }
   for(const [path,pattern] of [["",/^text\/html\b/i],["config/postcode.config.js",/(javascript|ecmascript)/i],["data/event-catalog.json",/^application\/json\b/i],...PUBLISHED_YEARS.map(year=>["data/"+year+"/calendar.json",/^application\/json\b/i])]){
    const response=await fetch(new URL(path,target.url),{redirect:"manual",signal:AbortSignal.timeout(20000)});
    if(response.status>=300&&response.status<400){
     const location=response.headers.get("location");
     const destination=location?new URL(location,target.url):null;
     result.redirect={path:path||"/",status:response.status,destinationOrigin:destination?.origin??null,destinationPath:destination?.pathname??null};
     await response.body?.cancel();
     throw Error("Unexpected redirect from canonical public path "+(path||"/"));
    }
    const mime=response.headers.get("content-type")??"";
    const bytes=await response.text();
    result.assets.push({path,status:response.status,mime,cacheControl:response.headers.get("cache-control"),etag:response.headers.get("etag"),bytes:Buffer.byteLength(bytes)});
    assert(response.ok,path+" HTTP "+response.status);assert(pattern.test(mime),path+" MIME "+mime);
    if(path.endsWith(".json"))JSON.parse(bytes);

   }
   for(const path of ["README.md","scripts/metadata/stage_public_site.py","docs/architecture/postcode-published-lock.json"]){
    const response=await fetch(new URL(path,target.url),{redirect:"manual",signal:AbortSignal.timeout(20000)});
    result.excluded.push({path,status:response.status,cacheControl:response.headers.get("cache-control")});
    await response.body?.cancel();
   }
   const snapshot=await fetch(new URL(snapshotPath,target.url),{redirect:"manual",signal:AbortSignal.timeout(20000)});
   result.snapshotStatus=snapshot.status;
   await snapshot.body?.cancel();
   result.staged=result.excluded.every(x=>[403,404,410].includes(x.status));
   if(target.requireStaged)assert(result.staged,"Non-public assets still served");
   result.browsers=[];
   for(const [viewport,width,height] of [["mobile",390,844],["desktop",1440,1000]]){
    context=await browser.newContext({viewport:{width,height},timezoneId:"Europe/London",serviceWorkers:"block"});
    const page=await context.newPage(),requests=[],pageErrors=[],external=[];
    const origin=new URL(target.url).origin;
    await page.route("**/*",route=>{
     const url=new URL(route.request().url());
     if(url.origin!==origin){external.push(url.origin);return route.abort();}
     if(url.pathname.includes("/data/postcodes/"))requests.push(url.pathname+url.search);
     return route.continue();
    });
    page.on("pageerror",err=>pageErrors.push(String(err)));
    await page.clock.setFixedTime(verificationTime);
    await page.goto(target.url,{waitUntil:"domcontentloaded",timeout:30000});
    await page.locator("#filter-query").waitFor();
    assert.equal(await page.locator(".month").count(),12);
    result.build=await page.evaluate(()=>globalThis.CALENDAR_BUILD_INFO??null);
    if(target.requireStaged)assert(/^[a-f0-9]{40}$/.test(result.build?.sha??""),"Build SHA missing");
    if(target.expectedSha)assert.equal(result.build?.sha,target.expectedSha,"Wrong deployed commit");
    const config=await page.evaluate(async()=>({year:Number(document.querySelector("h1")?.textContent.match(/\d{4}$/)?.[0]),postcode:(await import("./config/postcode.config.js")).POSTCODE_RELEASE}));
    result.year=config.year;
    assert(Number.isInteger(config.year)&&config.year>=2026);
    if(expectedProductionSha){assert.equal(config.year,expectedYear);assert.deepEqual(config.postcode,POSTCODE_RELEASE);}
    assert.deepEqual(config.postcode,config.postcode.enabled?{enabled:true,snapshotSha256:lock.provenanceSha256}:{enabled:false,snapshotSha256:null});
    await page.locator(".advanced-filters summary").click();
    assert.deepEqual(requests,[]);
    const item={viewport,publicGate:config.postcode.enabled?"enabled":"disabled"};
    if(!config.postcode.enabled){
     if(target.requireStaged)assert([403,404,410].includes(snapshot.status),"Disabled host exposes snapshot");
     assert.equal(await page.locator("#filter-postcode").count(),0);
     assert.match(await page.locator(".advanced-filters").textContent(),/Postcode lookup is not enabled yet/);
    }else{
     assert(snapshot.ok,"Enabled snapshot manifest not accessible");
     item.counts=await verifyEnabledPostcodeScenario({page,requests,year:config.year,
      base:new URL("data/postcodes/snapshots/"+lock.provenanceSha256+"/",target.url).pathname,
      requirePositiveInitialCount:true,checkPreviewDetails:false});
    }
    await page.locator("#filter-query").fill("art");
    await page.getByRole("button",{name:"Clear all filters",exact:true}).click();
    assert.equal(await page.locator("#filter-query").inputValue(),"");
    assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false);
    const axe=await new AxeBuilder({page}).analyze();
    assert(!axe.violations.some(v=>["serious","critical"].includes(v.impact)));
    assert.deepEqual(pageErrors,[]);assert.deepEqual(external,[]);
    assert.equal(requests.length,config.postcode.enabled?2:0);
    item.postcodeRequests=requests.length;result.browsers.push(item);
    await context.close();context=null;
   }
  }catch(error){result.errors.push(String(error));if(error.cause)result.networkCause={code:error.cause.code??null,message:String(error.cause.message??error.cause)};}
  finally{await context?.close();}
  console.log("HOSTED_STAGED "+JSON.stringify(result));
 }
}finally{await browser.close();await writeFile(output,JSON.stringify(report,null,2)+"\n");}
if(report.hosts.some(x=>!x.diagnostic&&x.errors.length))process.exitCode=1;
