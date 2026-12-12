// Public assets only; no real visitor inputs. Report a host's observed state, not its dashboard settings.
import {createRequire} from "node:module";
import {Buffer} from "node:buffer";
import {join} from "node:path";
import {readFile,writeFile} from "node:fs/promises";
import {setTimeout as delay} from "node:timers/promises";
import process from "node:process";
import assert from "node:assert/strict";
const require=createRequire(join(process.env.CALENDAR_BROWSER_TOOLS,"package.json"));
const {chromium}=require("playwright");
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
const report={schemaVersion:1,scope:"Read-only public hosted checks; no deployment or privacy-policy inference",hosts:[]};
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
   for(const [path,pattern] of [["",/^text\/html\b/i],["config/postcode.config.js",/(javascript|ecmascript)/i],["data/event-catalog.json",/^application\/json\b/i],["data/2027/calendar.json",/^application\/json\b/i]]){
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
    if(path==="config/postcode.config.js")assert(bytes.includes("enabled:false,snapshotSha256:null"),"Unexpected public activation");
   }
   for(const path of ["README.md","scripts/metadata/stage_public_site.py","docs/architecture/postcode-published-lock.json"]){
    const response=await fetch(new URL(path,target.url),{redirect:"manual",signal:AbortSignal.timeout(20000)});
    result.excluded.push({path,status:response.status,cacheControl:response.headers.get("cache-control")});
    await response.body?.cancel();
   }
   const snapshot=await fetch(new URL(snapshotPath,target.url),{redirect:"manual",signal:AbortSignal.timeout(20000)});
   result.disabledSnapshotStatus=snapshot.status;
   await snapshot.body?.cancel();
   if(target.requireStaged)assert([403,404,410].includes(snapshot.status),"Disabled host exposes snapshot");
   result.staged=result.excluded.every(x=>[403,404,410].includes(x.status));
   if(target.requireStaged)assert(result.staged,"Non-public assets still served");
   context=await browser.newContext({viewport:{width:390,height:844},timezoneId:"Europe/London"});
   const page=await context.newPage(),requests=[],pageErrors=[];
   page.on("request",req=>{if(req.url().includes("/data/postcodes/"))requests.push(req.url());});
   page.on("pageerror",err=>pageErrors.push(String(err)));
   await page.goto(target.url,{waitUntil:"domcontentloaded",timeout:30000});
   await page.locator("#filter-query").waitFor();
   assert.equal(await page.locator(".month").count(),12);
   result.build=await page.evaluate(()=>globalThis.CALENDAR_BUILD_INFO??null);
   if(target.requireStaged)assert(/^[a-f0-9]{40}$/.test(result.build?.sha??""),"Build SHA missing");
   if(target.expectedSha)assert.equal(result.build?.sha,target.expectedSha,"Wrong deployed commit");
   result.year=await page.evaluate(async()=>(await import("./config/calendar.config.js")).ACTIVE_YEAR);
   if(expectedProductionSha)assert.equal(result.year,2026,"Production staging migration must preserve 2026");
   await page.locator(".advanced-filters summary").click();
   assert.equal(await page.locator("#filter-postcode").count(),0);
   assert.match(await page.locator(".advanced-filters").textContent(),/Postcode lookup is not enabled yet/);
   await page.locator("#filter-query").fill("art");
   await page.getByRole("button",{name:"Clear all filters",exact:true}).click();
   assert.equal(await page.locator("#filter-query").inputValue(),"");
   assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false);
   assert.deepEqual(requests,[]);assert.deepEqual(pageErrors,[]);
   result.browser={mobile:true,publicGate:"disabled",postcodeRequests:0};
  }catch(error){result.errors.push(String(error));if(error.cause)result.networkCause={code:error.cause.code??null,message:String(error.cause.message??error.cause)};}
  finally{await context?.close();}
  console.log("HOSTED_STAGED "+JSON.stringify(result));
 }
}finally{await browser.close();await writeFile(output,JSON.stringify(report,null,2)+"\n");}
if(report.hosts.some(x=>!x.diagnostic&&x.errors.length))process.exitCode=1;
