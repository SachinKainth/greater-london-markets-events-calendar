// Offline publication reader/capacity fixtures. The real publication guard,
// private CAS transport, lease, controls and no-work lifecycle are exercised;
// all Git objects and provider responses are synthetic. No external traffic.
import assert from "node:assert/strict";
import {Buffer} from "node:buffer";
import {createHash} from "node:crypto";
import {performance} from "node:perf_hooks";
import process from "node:process";
import {createMonitoringPublicationReader,PUBLICATION_SNAPSHOT_LIMITS} from "./sourceMonitoringPublicationReader.js";
import {createProducerPublicationBudget} from "./sourceMonitoringProducerBudget.js";
import {createMonitoringPublicationControls} from "./sourceMonitoringPublicationControls.js";
import {executeMonitoringPublicationLifecycle} from "./sourceMonitoringPublicationLifecycle.js";
import {createPrivateMonitoringStorage} from "./sourceMonitoringPrivateStorage.js";
import {createSharedMonitoringLease,initialSharedMonitoringFiles,MONITORING_STATE_BRANCH} from "./sourceMonitoringSharedStore.js";
import {replayMonitoringLeaseState} from "./sourceMonitoringLeaseState.js";
import {CALENDAR_REPOSITORY,MONITORING_PRIVATE_STATE_REPOSITORY} from "./sourceMonitoringStorageTarget.js";

const api="https://api.github.com/repos/",calendarRoot=api+CALENDAR_REPOSITORY,stateRoot=api+MONITORING_PRIVATE_STATE_REPOSITORY;
const folder="docs/research/evidence/2027/published-verification/";
const base="a".repeat(40),head="b".repeat(40),baseTree="c".repeat(40),headTree="d".repeat(40);
const publicToken="fixture-publication",privateToken="fixture-private",stateId=987654321;
const now=Date.parse("2026-12-30T06:17:00Z");
const branchPath="/branches/"+encodeURIComponent(MONITORING_STATE_BRANCH),query="?ref="+encodeURIComponent(MONITORING_STATE_BRANCH);
const gitBlob=bytes=>createHash("sha1").update("blob "+bytes.length+"\0").update(bytes).digest("hex");
const pathFor=i=>folder+String(i).padStart(4,"0")+".json";
const emptyCounters=()=>({gets:0,writes:0,requestBodyBytes:0,responseBodyBytes:0});
function fixture({fileCount=64,fileBytes=65536,privateLimit=1000,problem="",publicationLimit=1000}={}){
 const files=new Map(initialSharedMonitoringFiles().map(f=>["/contents/"+f.path,Buffer.from(f.content,"utf8")]));
 const blobs=new Map(),baseEntries=[],publicCounts=emptyCounters(),privateCounts=emptyCounters();
 let writesRawBytes=0,blobReads=0,treeReads=0,refReads=0,violations=0,main=base,failedBlob=false;
 function add(i,label){
  const prefix=JSON.stringify({name:label,observations:[],padding:""}).slice(0,-2);
  const bytes=Buffer.from(prefix+"x".repeat(fileBytes-Buffer.byteLength(prefix)-2)+'"}');
  assert.equal(bytes.length,fileBytes);
  const sha=gitBlob(bytes);blobs.set(sha,bytes);
  return {path:pathFor(i),type:"blob",mode:"100644",sha,size:bytes.length};
 }
 for(let i=0;i<fileCount;i++)baseEntries.push(add(i,"fixture-"+i));
 const headEntries=[add(0,"changed-fixture-zero"),...baseEntries.slice(1)];
 const counts=()=>publicCounts.gets+publicCounts.writes+privateCounts.gets+privateCounts.writes;
 const transport=async(url,init)=>{
  const isPublic=url.startsWith(calendarRoot+"/"),isPrivate=url===stateRoot||url.startsWith(stateRoot+"/");
  const count=isPublic?publicCounts:privateCounts;
  if(!isPublic&&!isPrivate||init.redirect!=="error"||new Headers(init.headers).get("authorization")!=="Bearer "+(isPublic?publicToken:privateToken)){violations++;throw Error("Unexpected synthetic route");}
  if(init.method==="GET")count.gets++;else count.writes++;
  if(init.body)count.requestBodyBytes+=Buffer.byteLength(init.body);
  const path=url.slice((isPublic?calendarRoot:stateRoot).length);
  let body;
  if(isPublic&&init.method==="GET"){
   if(path==="/git/ref/heads/main"){refReads++;body={ref:"refs/heads/main",object:{type:"commit",sha:main}};}
   else if(path==="/git/commits/"+base||path==="/git/commits/"+head){const sha=path.split("/").at(-1);body={sha,tree:{sha:sha===base?baseTree:headTree}};}
   else if(path==="/git/trees/"+baseTree+"?recursive=1"||path==="/git/trees/"+headTree+"?recursive=1"){
    treeReads++;const isBase=path.includes(baseTree),entries=isBase?baseEntries:headEntries;
    const items=problem==="oversize"?[...entries,{...entries[0],path:pathFor(fileCount),size:1}]:
     problem==="cached-size"&&treeReads===2?entries.map((item,i)=>i===0?{...item,size:item.size+1}:item):entries;
    body={sha:isBase?baseTree:headTree,truncated:problem==="truncated"&&treeReads===2,tree:items};
   }else if(path.startsWith("/git/blobs/")&&blobs.has(path.split("/").at(-1))){
    blobReads++;const sha=path.split("/").at(-1),bytes=blobs.get(sha);
    let content=bytes.toString("base64");
    if(problem==="corrupt"&&!failedBlob){failedBlob=true;const bad=Buffer.from(bytes);bad[0]=0;content=bad.toString("base64");}
    body={sha,encoding:"base64",size:bytes.length,content};
   }
  }else if(isPrivate){
   if(path===""&&init.method==="GET")body={id:stateId,full_name:MONITORING_PRIVATE_STATE_REPOSITORY,private:true,visibility:"private",disabled:false,archived:false,fork:false,has_pages:false};
   else if(path===branchPath&&init.method==="GET")body={name:MONITORING_STATE_BRANCH,commit:{sha:base}};
   else if(init.method==="GET"&&path.endsWith(query)&&files.has(path.slice(0,-query.length))){
    const p=path.slice(0,-query.length),bytes=files.get(p);
    body={type:"file",path:p.slice("/contents/".length),encoding:"base64",content:bytes.toString("base64"),size:bytes.length,sha:gitBlob(bytes)};
   }else if(init.method==="PUT"&&files.has(path)){
    const value=JSON.parse(init.body);
    assert.equal(value.branch,MONITORING_STATE_BRANCH);assert.equal(value.sha,gitBlob(files.get(path)));
    const bytes=Buffer.from(value.content,"base64");writesRawBytes+=bytes.length;files.set(path,bytes);body={};
   }
  }
  if(body===undefined){violations++;throw Error("Unexpected synthetic endpoint");}
  const text=JSON.stringify(body);count.responseBodyBytes+=Buffer.byteLength(text);
  return new Response(text,{status:200,headers:{"x-ratelimit-resource":"core","x-ratelimit-limit":"5000","x-ratelimit-remaining":String(5000-counts()),"x-ratelimit-reset":String(now/1000+3600)}});
 };
 const publication=createProducerPublicationBudget({budget:{commitSha:base,armedAt:now-1000,stopAt:now+3600000,gets:publicationLimit,posts:0},privateRequestLimit:privateLimit,token:publicToken,fetchImpl:transport,clock:()=>now});
 const state=createPrivateMonitoringStorage({repositoryId:stateId,credential:privateToken,mode:"write",requestLimit:privateLimit,fetchImpl:transport,clock:()=>now});
 const storage={...state.storage,delay:async()=>{throw Error("Unexpected write retry");}};
 const lease=createSharedMonitoringLease({...storage,holder:"fixture:producer",clock:()=>now});
 const verify=()=>{
  const privateStatus=state.counters(),publicStatus=publication.counters();
  assert.equal(publicCounts.gets,publicStatus.gets);assert.equal(publicCounts.writes,publicStatus.posts);
  assert.equal(privateCounts.gets+privateCounts.writes,privateStatus.requests);
  assert.equal(privateCounts.writes,privateStatus.writes);assert.equal(violations,0);
  assert.equal(publicCounts.writes,0); // Fixtures never stage/submit real evidence.
  const owner=replayMonitoringLeaseState(JSON.parse(files.get("/contents/source-monitoring-state/lease.json")).journal);
  return {publicCalls:publicCounts.gets+publicCounts.writes,privateCalls:privateStatus.requests,totalCalls:counts(),blobReads,treeReads,refReads,
   publicationResponseBodyBytes:publicCounts.responseBodyBytes,privateResponseBodyBytes:privateCounts.responseBodyBytes,
   privateRequestBodyBytes:privateCounts.requestBodyBytes,privateWrites:privateCounts.writes,privateWrittenRawBytes:writesRawBytes,
   privateLeaseHeld:owner!==null,publicationHalted:publicStatus.halted,privateHalted:privateStatus.halted,externalRequests:0};
 };
 const seedBlobs=()=>baseEntries.map(e=>({sha:e.sha,bytes:Buffer.from(blobs.get(e.sha))}));
 const reader=(cacheValidatedBlobs,seeds=[])=>createMonitoringPublicationReader({token:publicToken,fetchImpl:publication.fetchImpl,cacheValidatedBlobs,seedBlobs:seeds});
 const underLease=async(cacheValidatedBlobs,work)=>lease.withLease(({assertOwned})=>{
  const controls=createMonitoringPublicationControls({storage,token:publicToken,requiredChecks:["fixture-build"],assertOwned,fetchImpl:publication.fetchImpl,clock:()=>now,cacheValidatedBlobs});
  return work(controls,assertOwned);
 });
 return {reader,seedBlobs,underLease,verify,moveMain:()=>{main=head;}};
}

export async function runSyntheticPublicationCapacity(){
 const results=[];
 async function measured(scenario,fn){
  const start=performance.now(),cpu=process.cpuUsage();
  const result=await fn();const used=process.cpuUsage(cpu);
  results.push({scenario,...result,elapsedMs:Math.round((performance.now()-start)*100)/100,cpuMs:(used.user+used.system)/1000,rssBytes:process.memoryUsage().rss});
 }
 for(const cached of [false,true]){
  await measured(cached?"cached-repeated-snapshots":"uncached-repeated-snapshots",async()=>{
   const f=fixture();
   await f.underLease(cached,async({reader})=>{
    assert.equal(await reader.mainHead(),base);
    const initial=await reader.snapshot(base);assert.equal(initial.files.length,64);
    initial.files[0].batch.name="caller-mutated";
    assert.equal((await reader.snapshot(base)).files[0].batch.name,"fixture-0");
    assert.equal((await reader.snapshot(head)).files[0].batch.name,"changed-fixture-zero");
    assert.deepEqual(await reader.changedPaths(base,head),[pathFor(0)]);
    f.moveMain();assert.equal(await reader.mainHead(),head);
   });
   const stats=f.verify();
   assert.equal(stats.blobReads,cached?65:192);
   assert.equal(stats.treeReads,5);assert.equal(stats.refReads,2);assert.equal(stats.privateWrites,2);assert.equal(stats.privateLeaseHeld,false);
   assert.equal(stats.publicCalls,cached?77:204);assert.equal(stats.privateCalls,cached?327:835);
   return stats;
  });
 }
 await measured("seeded-base-only-new-blobs-fetched",async()=>{
  const f=fixture({fileCount:4,fileBytes:256});
  const seeds=f.seedBlobs(),reader=f.reader(true,seeds);
  // Neither caller mutation of seed bytes nor of a parsed snapshot can
  // corrupt the cached, digest-validated immutable bytes.
  seeds[0].bytes.fill(0);
  const local=await reader.snapshot(base);local.files[0].batch.name="caller-mutated";
  assert.equal((await reader.snapshot(base)).files[0].batch.name,"fixture-0");
  assert.equal((await reader.snapshot(head)).files[0].batch.name,"changed-fixture-zero");
  assert.deepEqual(await reader.changedPaths(base,head),[pathFor(0)]);
  assert.equal(await reader.mainHead(),base);
  f.moveMain();assert.equal(await reader.mainHead(),head);
  const result=f.verify();assert.equal(result.blobReads,1);assert.equal(result.treeReads,5);assert.equal(result.refReads,2);return result;
 });
 await measured("seeded-base-new-remote-blob-integrity",async()=>{
  const f=fixture({fileCount:4,fileBytes:256,problem:"corrupt"}),reader=f.reader(true,f.seedBlobs());
  assert.equal((await reader.snapshot(base)).files[0].batch.name,"fixture-0");
  await assert.rejects(()=>reader.snapshot(head),/Blob integrity mismatch/);
  assert.equal((await reader.snapshot(head)).files[0].batch.name,"changed-fixture-zero");
  const result=f.verify();assert.equal(result.blobReads,2);return result;
 });
 for(const problem of ["cached-size","truncated"]){
  await measured("seeded-fresh-tree-"+problem,async()=>{
   const f=fixture({fileCount:1,fileBytes:256,problem}),reader=f.reader(true,f.seedBlobs());
   await reader.snapshot(base);
   await assert.rejects(()=>reader.snapshot(base),problem==="cached-size"?/Cached blob size mismatch/:/Incomplete Git tree/);
   const result=f.verify();assert.equal(result.blobReads,0);assert.equal(result.treeReads,2);return result;
  });
 }
 await measured("healthy-no-work-lifecycle",async()=>{
  const f=fixture({fileCount:8,fileBytes:1024});
  await f.underLease(true,async(controls,assertOwned)=>{
   const outcome=await executeMonitoringPublicationLifecycle({controls,assertOwned,
    run:async({baseCommit,readPending})=>{assert.equal(baseCommit,base);assert.equal((await readPending()).batches.length,8);return {status:"finished"};},
    notify:async()=>({status:"disabled"})});
   assert.equal(outcome.status,"finished");
  });
  const result=f.verify();assert.equal(result.blobReads,8);assert.equal(result.privateWrites,2);assert.equal(result.privateLeaseHeld,false);return result;
 });
 await measured("exact-32MiB-snapshot",async()=>{
  const f=fixture({fileCount:16,fileBytes:2*1024*1024});
  await f.underLease(true,async({reader})=>{
   assert.equal((await reader.snapshot(base)).files.length,16);
   assert.equal((await reader.snapshot(base)).files.length,16);
   // One changed blob takes the cache over its byte ceiling; the oldest
   // blob must be fetched again when returning to the base.
   assert.equal((await reader.snapshot(head)).files[0].batch.name,"changed-fixture-zero");
   assert.equal((await reader.snapshot(base)).files[0].batch.name,"fixture-0");
  });
  const result=f.verify();assert.equal(result.blobReads,18);assert.equal(result.treeReads,4);
  assert.ok(result.publicationResponseBodyBytes>PUBLICATION_SNAPSHOT_LIMITS.bytes);assert.equal(result.privateLeaseHeld,false);return result;
 });
 await measured("over-32MiB-preflight",async()=>{
  const f=fixture({fileCount:16,fileBytes:2*1024*1024,problem:"oversize"});
  await assert.rejects(()=>f.reader(true).snapshot(base),/Canonical snapshot exceeds producer byte limit/);
  const result=f.verify();assert.equal(result.blobReads,0);assert.equal(result.publicCalls,2);return result;
 });
 await measured("failed-integrity-not-cached",async()=>{
  const f=fixture({fileCount:1,fileBytes:256,problem:"corrupt"}),reader=f.reader(true);
  await assert.rejects(()=>reader.snapshot(base),/Blob integrity mismatch/);
  assert.equal((await reader.snapshot(base)).files[0].batch.name,"fixture-0");
  assert.equal((await reader.snapshot(base)).files[0].batch.name,"fixture-0");
  const result=f.verify();assert.equal(result.blobReads,2);return result;
 });
 for(const problem of ["cached-size","truncated"]){
  await measured("fresh-tree-"+problem,async()=>{
   const f=fixture({fileCount:1,fileBytes:256,problem}),reader=f.reader(true);
   await reader.snapshot(base);
   await assert.rejects(()=>reader.snapshot(base),problem==="cached-size"?/Cached blob size mismatch/:/Incomplete Git tree/);
   const result=f.verify();assert.equal(result.blobReads,1);assert.equal(result.treeReads,2);return result;
  });
 }
 await measured("publication-budget-refusal-retains-lease",async()=>{
  const f=fixture({fileCount:8,fileBytes:1024,publicationLimit:3});
  await assert.rejects(()=>f.underLease(true,({reader})=>reader.snapshot(base)),/Producer publication capacity unavailable/);
  const result=f.verify();assert.equal(result.publicCalls,3);assert.equal(result.publicationHalted,true);
  // Existing recovery policy intentionally retains a lease after uncertain work.
  assert.equal(result.privateLeaseHeld,true);assert.equal(result.privateHalted,false);assert.equal(result.privateWrites,1);return result;
 });
 await measured("private-budget-refusal-retains-lease",async()=>{
  const f=fixture({fileCount:8,fileBytes:1024,privateLimit:20});
  await assert.rejects(()=>f.underLease(true,({reader})=>reader.snapshot(base)));
  const result=f.verify();assert.equal(result.privateHalted,true);assert.equal(result.privateLeaseHeld,true);assert.equal(result.privateWrites,1);return result;
 });
 await measured("1000-file-snapshot-exceeds-private-call-cap",async()=>{
  const f=fixture({fileCount:1000,fileBytes:256});
  await assert.rejects(()=>f.underLease(true,({reader})=>reader.snapshot(base)));
  const result=f.verify();
  assert.ok(result.publicCalls<1000&&result.privateCalls<=1000);
  assert.equal(result.privateHalted,true);assert.equal(result.privateLeaseHeld,true);assert.equal(result.privateWrites,1);
  return result;
 });
 return results;
}
