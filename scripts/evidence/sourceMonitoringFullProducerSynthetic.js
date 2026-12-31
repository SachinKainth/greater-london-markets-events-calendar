// Hosted producer integration capacity fixtures. All Git objects, DNS answers,
// HTTPS responses and journals are in-memory. No real source URLs or tokens.
import assert from "node:assert/strict";
import {Buffer} from "node:buffer";
import {createHash} from "node:crypto";
import {EventEmitter} from "node:events";
import {performance} from "node:perf_hooks";
import process from "node:process";
import {runHostedMonitoring} from "./sourceMonitoringHostedEntry.js";
import {executeSharedPublicationMonitoring} from "./sourceMonitoringSharedPublicationExecution.js";
import {canonicalInventory,CANONICAL_EVIDENCE_FOLDER} from "./sourceMonitoringSnapshotInventory.js";
import {createPrivateMonitoringStorage} from "./sourceMonitoringPrivateStorage.js";
import {initialSharedMonitoringFiles,MONITORING_STATE_BRANCH} from "./sourceMonitoringSharedStore.js";
import {replayMonitoringLeaseState} from "./sourceMonitoringLeaseState.js";
import {planMonitoringRun} from "./sourceMonitoringSchedule.js";
import {replayMonitoringRunJournal} from "./sourceMonitoringRunJournal.js";
import {replayMonitoringPublicationJournal} from "./sourceMonitoringPublicationJournal.js";
import {CALENDAR_REPOSITORY,MONITORING_PRIVATE_STATE_REPOSITORY} from "./sourceMonitoringStorageTarget.js";

const calendarRoot="https://api.github.com/repos/"+CALENDAR_REPOSITORY;
const stateRoot="https://api.github.com/repos/"+MONITORING_PRIVATE_STATE_REPOSITORY;
const base="a".repeat(40),baseTree="b".repeat(40),head="c".repeat(40),headTree="d".repeat(40);
const publicToken="fixture-publication",privateToken="fixture-private",stateId=987654321;
const initialTime=Date.parse("2026-12-30T06:17:00Z");
const branch="ops/source-monitoring-evidence-"+head,branchPath="/branches/"+encodeURIComponent(MONITORING_STATE_BRANCH);
const query="?ref="+encodeURIComponent(MONITORING_STATE_BRANCH);
const gitBlob=bytes=>createHash("sha1").update("blob "+bytes.length+"\0").update(bytes).digest("hex");
const emptyCounters=()=>({gets:0,writes:0,requestBodyBytes:0,responseBodyBytes:0});
const sourceBudget={maxScheduledSources:4,maxRequestsPerRun:2,maxRequestsPerRolling24Hours:12,maxRequestsPerHostPerRolling24Hours:3,maxConcurrentRequests:1,minHostSpacingSeconds:10,timeoutSeconds:20,maxResponseBytes:2097152,maxRedirects:2,maxRunMinutes:10};

function fixture({sourceCount=0,fileCount=64,fileBytes=65536,gets=128,privateLimit=941,robotsDenied=false,maxRequestsPerRun=2,slowReadbacks=false}={}){
 let now=initialTime,blobReads=0,violations=0,sourceRequests=0,robotsRequests=0,rawWrittenBytes=0,branchCreated=false,pr=null,stagedEntries=null,binding;
 const files=new Map(initialSharedMonitoringFiles().map(f=>["/contents/"+f.path,Buffer.from(f.content,"utf8")]));
 const stale=new Map();
 const state=kind=>JSON.parse(files.get("/contents/source-monitoring-state/"+kind+".json")).journal;
 const blobs=new Map(),baseEntries=[],publicCounts=emptyCounters(),privateCounts=emptyCounters(),writesByKind={};
 const sources=Array.from({length:sourceCount},(_,i)=>({sourceId:"source:https://fixture-"+i+".invalid/events",anchorObservationId:"anchor-"+i,mode:"scheduled-candidate",notBefore:"2026-12-01",intervalDays:1}));
 const terms=(sourceId,url,kind)=>({sourceId,url,kind,allowed:true,reviewRef:"offline fixture",reviewedAt:initialTime-1000,expiresAt:initialTime+3600000});
 const sourceReviews=sources.map(s=>({sourceId:s.sourceId,layoutValidated:true,layoutReviewRef:"offline fixture",terms:terms(s.sourceId,s.sourceId.slice(7),"source"),robotsTerms:terms(s.sourceId,new URL(s.sourceId.slice(7)).origin+"/robots.txt","robots")}));
 const context={commitSha:base,config:{enabled:true,approvedForNetwork:true,sources,budget:{...sourceBudget,maxRequestsPerRun}},sourceReviews,report:{rows:[]}};
 function entry(path,bytes){
  const sha=gitBlob(bytes);blobs.set(sha,bytes);return {path,type:"blob",mode:"100644",sha,size:bytes.length};
 }
 for(let i=0;i<fileCount;i++){
  const source=sources[i];
  const observations=source?[{id:source.anchorObservationId,sourceId:source.sourceId,url:source.sourceId.slice(7),publisher:"Synthetic publisher",role:"primary",consultedOn:"2026-12-01",timePrecision:"date",publicationDate:null,outcome:"fixture",locator:"fixture",facts:"Synthetic anchor only"}]:[];
  const batch={schemaVersion:1,year:2027,name:"fixture-"+i,observations,checks:[],padding:""};
  const length=Buffer.byteLength(JSON.stringify(batch));
  batch.padding="x".repeat(fileBytes-length);
  const bytes=Buffer.from(JSON.stringify(batch));assert.equal(bytes.length,fileBytes);
  baseEntries.push(entry(CANONICAL_EVIDENCE_FOLDER+String(i).padStart(4,"0")+".json",bytes));
 }
 const initialInventory=canonicalInventory(baseEntries,{producerByteLimit:true});
 const total=()=>publicCounts.gets+publicCounts.writes+privateCounts.gets+privateCounts.writes;
 const unexpected=()=>{violations++;throw Error("Unexpected synthetic endpoint or operation");};
 const transport=async(url,init)=>{
  const isPublic=url.startsWith(calendarRoot+"/"),isPrivate=url===stateRoot||url.startsWith(stateRoot+"/");
  if((!isPublic&&!isPrivate)||init.redirect!=="error"||new Headers(init.headers).get("authorization")!=="Bearer "+(isPublic?publicToken:privateToken))return unexpected();
  const count=isPublic?publicCounts:privateCounts;
  if(init.method==="GET")count.gets++;else count.writes++;
  if(init.body)count.requestBodyBytes+=Buffer.byteLength(init.body);
  const path=url.slice((isPublic?calendarRoot:stateRoot).length);
  let body,status=200;
  if(isPublic&&init.method==="GET"){
   if(path==="/git/ref/heads/main")body={ref:"refs/heads/main",object:{type:"commit",sha:base}};
   else if(path==="/git/commits/"+base||stagedEntries&&path==="/git/commits/"+head){const sha=path.split("/").at(-1);body={sha,tree:{sha:sha===base?baseTree:headTree}};}
   else if(path==="/git/trees/"+baseTree+"?recursive=1"||stagedEntries&&path==="/git/trees/"+headTree+"?recursive=1"){const isBase=path.includes(baseTree);body={sha:isBase?baseTree:headTree,truncated:false,tree:isBase?baseEntries:stagedEntries};}
   else if(path.startsWith("/git/blobs/")&&blobs.has(path.split("/").at(-1))){blobReads++;const sha=path.split("/").at(-1),bytes=blobs.get(sha);body={sha,encoding:"base64",size:bytes.length,content:bytes.toString("base64")};}
   else if(path==="/git/ref/heads/"+branch&&branchCreated)body={ref:"refs/heads/"+branch,object:{type:"commit",sha:head}};
   else if(path==="/pulls?state=all&head="+encodeURIComponent("SachinKainth:"+branch)+"&base=main&per_page=100")body=pr?[pr]:[];
  }else if(isPublic&&init.method==="POST"){
   const value=JSON.parse(init.body);status=201;
   if(path==="/git/trees"&&!stagedEntries){
    assert.equal(value.base_tree,baseTree);
    const changes=new Map(value.tree.map(item=>[item.path,item]));
    assert.equal(changes.size,value.tree.length);
    assert.ok([...changes.keys()].every(p=>baseEntries.some(e=>e.path===p)));
    stagedEntries=baseEntries.map(e=>changes.has(e.path)?entry(e.path,Buffer.from(changes.get(e.path).content)):e);
    body={sha:headTree};
   }else if(path==="/git/commits"&&stagedEntries){
    assert.equal(value.tree,headTree);assert.deepEqual(value.parents,[base]);body={sha:head,tree:{sha:headTree},parents:[{sha:base}]};
   }else if(path==="/git/refs"&&!branchCreated){
    assert.deepEqual(value,{ref:"refs/heads/"+branch,sha:head});
    assert.equal(replayMonitoringPublicationJournal(state("publication")).at(-1)?.status,"prepared");
    branchCreated=true;body={ref:value.ref,object:{type:"commit",sha:head}};
   }else if(path==="/pulls"&&branchCreated&&!pr){
    assert.equal(value.head,branch);assert.equal(value.base,"main");
    assert.equal(replayMonitoringPublicationJournal(state("publication")).at(-1)?.status,"prepared");
    pr={number:1,head:{sha:head,ref:branch,repo:{full_name:CALENDAR_REPOSITORY}},base:{ref:"main",repo:{full_name:CALENDAR_REPOSITORY}}};body=pr;
   }
  }else if(isPrivate){
   if(path===""&&init.method==="GET")body={id:stateId,full_name:MONITORING_PRIVATE_STATE_REPOSITORY,private:true,visibility:"private",disabled:false,archived:false,fork:false,has_pages:false};
   else if(path===branchPath&&init.method==="GET")body={name:MONITORING_STATE_BRANCH,commit:{sha:base}};
   else if(init.method==="GET"&&path.endsWith(query)&&files.has(path.slice(0,-query.length))){
    const p=path.slice(0,-query.length),old=stale.get(p),bytes=old?old.bytes:files.get(p);
    if(old&&--old.remaining===0)stale.delete(p);
    body={type:"file",path:p.slice("/contents/".length),encoding:"base64",content:bytes.toString("base64"),size:bytes.length,sha:gitBlob(bytes)};
   }else if(init.method==="PUT"&&files.has(path)){
    const value=JSON.parse(init.body);
    assert.equal(value.branch,MONITORING_STATE_BRANCH);assert.equal(value.sha,gitBlob(files.get(path)));
    const bytes=Buffer.from(value.content,"base64"),kind=JSON.parse(bytes).kind;
    writesByKind[kind]=(writesByKind[kind]??0)+1;rawWrittenBytes+=bytes.length;
    if(slowReadbacks)stale.set(path,{bytes:files.get(path),remaining:4});
    files.set(path,bytes);body={};
   }
  }
  if(body===undefined)return unexpected();
  const text=JSON.stringify(body);count.responseBodyBytes+=Buffer.byteLength(text);
  return new Response(text,{status,headers:{"x-ratelimit-resource":"core","x-ratelimit-limit":"5000","x-ratelimit-remaining":String(5000-total()),"x-ratelimit-reset":String(initialTime/1000+3600)}});
 };
 function request(options,callback){
  if(!sources.some(s=>new URL(s.sourceId.slice(7)).hostname===options.hostname)||!["/robots.txt","/events"].includes(options.path))return unexpected();
  const robots=options.path==="/robots.txt";
  // A real ledger write must have preceded each synthetic HTTP request.
  const reservations=state("requests").state.rows;
  assert.equal(reservations.at(-1).hostname,options.hostname);
  assert.equal(reservations.at(-1).kind,robots?"robots":"source");
  assert.equal(reservations.length,robotsRequests+sourceRequests+1);
  if(robots)robotsRequests++;else sourceRequests++;
  const bytes=Buffer.from(robotsDenied?"User-agent: *\nDisallow: /\n":"User-agent: *\nDisallow:\n");
  const req=new EventEmitter();req.destroy=()=>{};
  req.end=()=>queueMicrotask(()=>{
   const response=new EventEmitter();
   Object.assign(response,{statusCode:robots?200:404,headers:{"content-type":"text/plain","content-length":String(bytes.length)},socket:{remoteAddress:"8.8.8.8"},complete:true,destroy:()=>{}});
   callback(response);
   if(robots){response.emit("data",bytes);response.emit("end");}
  });
  return req;
 }
 const env={GITHUB_ACTIONS:"true",GITHUB_REPOSITORY:CALENDAR_REPOSITORY,GITHUB_REF:"refs/heads/main",GITHUB_EVENT_NAME:"schedule",GITHUB_SHA:base,GITHUB_RUN_ID:"1",GITHUB_RUN_ATTEMPT:"1",SOURCE_MONITORING_ENABLED:"true",SOURCE_MONITORING_PRIVATE_STATE_READY:"true",SOURCE_MONITORING_NOTIFICATIONS_ENABLED:"false",SOURCE_MONITORING_REQUIRED_CHECKS_JSON:'["fixture-build"]',SOURCE_MONITORING_PRODUCER_CAPACITY_REVIEWED:"true",SOURCE_MONITORING_PRODUCER_BUDGET_JSON:JSON.stringify({commitSha:base,armedAt:initialTime-1000,stopAt:initialTime+3600000,gets,posts:8}),SOURCE_MONITORING_PRIVATE_STATE_REPOSITORY_ID:String(stateId),SOURCE_MONITORING_PRIVATE_STATE_REQUEST_LIMIT:String(privateLimit),SOURCE_MONITORING_PRIVATE_STATE_WRITE_TOKEN:privateToken,SOURCE_MONITORING_PUBLICATION_TOKEN:publicToken};
 const clock=()=>now,delay=async ms=>{now+=ms;};
 return {
  run:()=>runHostedMonitoring({env,clock,readInventory:()=>initialInventory,readBlobSeeds:()=>baseEntries.map(e=>({sha:e.sha,bytes:blobs.get(e.sha)})),makeContext:()=>async commit=>{assert.equal(commit,base);return structuredClone(context);},fetchImpl:transport,
   makeStorage:options=>{binding=createPrivateMonitoringStorage(options);return {...binding,storage:{...binding.storage,delay},beginLeaseSettlement:async options=>({...await binding.beginLeaseSettlement(options),delay})};},
   execute:options=>executeSharedPublicationMonitoring({...options,clock,createResolver:()=>({resolve4:async host=>{assert.ok(sources.some(s=>new URL(s.sourceId.slice(7)).hostname===host));return ["8.8.8.8"];},cancel(){}}),request,wait:async ms=>{now+=ms;}})}),
  stats:()=>{
   assert.equal(violations,0);assert.equal(stale.size,0);
   const privateStatus=binding?.counters();
   assert.equal(privateCounts.gets+privateCounts.writes,privateStatus?.requests??0);assert.equal(privateCounts.writes,privateStatus?.writes??0);
   const run=replayMonitoringRunJournal(state("runs")).at(-1),publication=replayMonitoringPublicationJournal(state("publication")).at(-1);
   const nextPlan=planMonitoringRun({config:context.config,sourceReviews,ledger:state("requests").state.rows,runId:"next-synthetic",runStartedAt:now,now});
   return {nextSelected:nextPlan.selected.map(id=>sources.findIndex(s=>s.sourceId===id)),selection:run?.selected.map(id=>sources.findIndex(s=>s.sourceId===id))??[],deferred:state("runs").events.find(e=>e.type==="run-started")?.decisions.filter(d=>d.reason==="request-budget").length??0,canonicalFiles:fileCount,canonicalBytes:initialInventory.bytes,configuredSources:sourceCount,selectedSources:run?.selected.length??0,publicGets:publicCounts.gets,publicPosts:publicCounts.writes,privateCalls:privateStatus?.requests??0,totalCalls:total(),blobReads,publicRequestBodyBytes:publicCounts.requestBodyBytes,publicResponseBodyBytes:publicCounts.responseBodyBytes,privateRequestBodyBytes:privateCounts.requestBodyBytes,privateResponseBodyBytes:privateCounts.responseBodyBytes,rawWrittenBytes,writesByKind,robotsRequests,sourceRequests,reservations:state("requests").state.rows.length,runStatus:run?.status??null,recorded:run?.outcomes.filter(o=>o.status==="recorded").length??0,pending:state("pending").records.length,publicationStatus:publication?.status??null,privateLeaseHeld:replayMonitoringLeaseState(state("lease"))!==null,privateHalted:privateStatus?.halted??false,mainUnchanged:true,externalRequests:0,virtualWaitMs:now-initialTime};
  }
 };
}
export async function runSyntheticFullProducerCapacity(){
 const results=[];
 for(const scenario of [
  {name:"bounded-no-work",sourceCount:0},
  {name:"bounded-one-source",sourceCount:1},
  {name:"bounded-four-due",sourceCount:4},
  {name:"bounded-four-due-delayed-readbacks",sourceCount:4,slowReadbacks:true},
  {name:"bounded-robots-denied",sourceCount:1,robotsDenied:true},
  {name:"batch-too-wide",sourceCount:4,maxRequestsPerRun:12},
  {name:"private-envelope-short",sourceCount:4,privateLimit:940},
  {name:"publication-envelope-short",sourceCount:4,gets:121}
 ]){
  const f=fixture(scenario),start=performance.now(),cpu=process.cpuUsage();
  let status;
  const refusal={
   "batch-too-wide":/single-source limit/,
   "private-envelope-short":/private budget cannot cover publication envelope/,
   "publication-envelope-short":/publication budget cannot cover single-source lifecycle/
  }[scenario.name];
  if(refusal){await assert.rejects(f.run,refusal);status="admission-refused";}
  else status=(await f.run()).status;
  const metrics=f.stats(),used=process.cpuUsage(cpu);
  const expected={
   "bounded-no-work":["finished",23,0,235,0,0,"finished",0,0,null,false,false],
   "bounded-one-source":["submitted",58,4,557,1,1,"finished",1,1,"submitted",false,false],
   "bounded-four-due":["submitted",58,4,557,1,1,"finished",1,1,"submitted",false,false],
   "bounded-four-due-delayed-readbacks":["submitted",58,4,645,1,1,"finished",1,1,"submitted",false,false],
   "bounded-robots-denied":["submitted",58,4,531,1,0,"finished",1,1,"submitted",false,false]
  }[scenario.name]??["admission-refused",0,0,0,0,0,null,0,0,null,false,false];
  assert.deepEqual([status,metrics.publicGets,metrics.publicPosts,metrics.privateCalls,metrics.robotsRequests,metrics.sourceRequests,metrics.runStatus,metrics.recorded,metrics.pending,metrics.publicationStatus,metrics.privateLeaseHeld,metrics.privateHalted],expected,scenario.name);
  assert.equal(metrics.blobReads,metrics.recorded); // Candidate blobs only; no base blob GETs.
  assert.equal(metrics.reservations,metrics.robotsRequests+metrics.sourceRequests);
  assert.equal(metrics.writesByKind.lease,refusal?undefined:2);
  assert.equal(metrics.writesByKind.provider,undefined);
  assert.equal(metrics.writesByKind.reviews,undefined);
  assert.ok(metrics.privateCalls<=941&&metrics.publicGets<=128&&metrics.publicPosts<=8);
  assert.ok(metrics.selectedSources<=1);
  if(scenario.name.startsWith("bounded-four-due")){
   assert.deepEqual(metrics.selection,[0]);
   assert.equal(metrics.deferred,3);
   assert.deepEqual(metrics.nextSelected,[1]); // Charged source is no longer due; oldest untouched candidate is next.
   assert.equal(Object.values(metrics.writesByKind).reduce((a,b)=>a+b,0),11);
  }
  results.push({scenario:scenario.name,status,...metrics,elapsedMs:Math.round((performance.now()-start)*100)/100,cpuMs:(used.user+used.system)/1000,rssBytes:process.memoryUsage().rss});
 }
 return results;
}
