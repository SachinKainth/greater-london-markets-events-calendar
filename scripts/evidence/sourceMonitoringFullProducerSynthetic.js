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
import {createProducerDeadline,PRODUCER_TIME_LIMITS} from "./sourceMonitoringProducerDeadline.js";
import {PRODUCER_PUBLICATION_LIMITS} from "./sourceMonitoringProducerBudget.js";
import {createPrivateMonitoringStorage} from "./sourceMonitoringPrivateStorage.js";
import {initialSharedMonitoringFiles,MONITORING_STATE_BRANCH,PRODUCER_STATE_LIMITS,createSharedMonitoringLease,createSharedMonitoringStore} from "./sourceMonitoringSharedStore.js";
import {advanceMonitoringLeaseState,replayMonitoringLeaseState} from "./sourceMonitoringLeaseState.js";
import {inspectLostMonitoringSubmission} from "./sourceMonitoringPublicationAbandonment.js";
import {inspectMonitoringOperator} from "./sourceMonitoringOperatorInspection.js";
import {applyMonitoringOperatorRecovery} from "./sourceMonitoringOperatorRecovery.js";
import {inspectMonitoringRecovery} from "./sourceMonitoringRecoveryReport.js";
import {recoverFinishedMonitoringLease} from "./sourceMonitoringPreRetrievalRecovery.js";
import {planMonitoringRun} from "./sourceMonitoringSchedule.js";
import {replayMonitoringRunJournal} from "./sourceMonitoringRunJournal.js";
import {replayMonitoringPublicationJournal,advanceMonitoringPublicationJournal,newMonitoringPublicationJournal} from "./sourceMonitoringPublicationJournal.js";
import {CALENDAR_REPOSITORY,MONITORING_PRIVATE_STATE_REPOSITORY} from "./sourceMonitoringStorageTarget.js";

const calendarRoot="https://api.github.com/repos/"+CALENDAR_REPOSITORY;
const stateRoot="https://api.github.com/repos/"+MONITORING_PRIVATE_STATE_REPOSITORY;
const base="a".repeat(40),baseTree="b".repeat(40),head="c".repeat(40),headTree="d".repeat(40),merge="e".repeat(40);
const publicToken="fixture-publication",privateToken="fixture-private",stateId=987654321;
const initialTime=Date.parse("2026-12-30T06:17:00Z");
const branch="ops/source-monitoring-evidence-"+head,branchPath="/branches/"+encodeURIComponent(MONITORING_STATE_BRANCH);
const query="?ref="+encodeURIComponent(MONITORING_STATE_BRANCH);
const gitBlob=bytes=>createHash("sha1").update("blob "+bytes.length+"\0").update(bytes).digest("hex");
const emptyCounters=()=>({gets:0,writes:0,requestBodyBytes:0,responseBodyBytes:0});
const sourceBudget={maxScheduledSources:4,maxRequestsPerRun:2,maxRequestsPerRolling24Hours:12,maxRequestsPerHostPerRolling24Hours:3,maxConcurrentRequests:1,minHostSpacingSeconds:10,timeoutSeconds:20,maxResponseBytes:2097152,maxRedirects:2,maxRunMinutes:10};

// Real validated append-only histories, not whitespace padding. The size
// search and final holder adjustments create a specific byte boundary.
function seedHistory(files,target,holderPadding=80){
 const at=i=>initialTime-3*86400000+i*1000;
 const uuid=i=>"aaaaaaaa-aaaa-4aaa-8aaa-"+i.toString(16).padStart(12,"0");
 const envelope=(kind,events)=>Buffer.from(JSON.stringify({schemaVersion:1,kind,mutationId:uuid(0),journal:{schemaVersion:1,revision:events.length,events,checksum:createHash("sha256").update(JSON.stringify(events)).digest("hex")}})+"\n");
 const leaseEvents=n=>Array.from({length:n},(_,i)=>{
  const holder="history:"+i+":"+"h".repeat(holderPadding),leaseId=uuid(i+1);
  return [{type:"acquire",at:at(i),holder,leaseId},{type:"release",at:at(i),holder,leaseId}];
 }).flat();
 let low=1,high=2000,best=[];
 while(low<=high){
  const n=Math.floor((low+high)/2),events=leaseEvents(n);
  if(envelope("lease",events).length<=target){best=events;low=n+1;}else high=n-1;
 }
 assert.ok(best.length>0);
 let remaining=target-envelope("lease",best).length;
 for(let i=0;i<best.length&&remaining>=2;i+=2){
  const added=Math.min(200-best[i].holder.length,Math.floor(remaining/2));
  best[i].holder+="h".repeat(added);best[i+1].holder=best[i].holder;remaining-=2*added;
 }
 const lease=envelope("lease",best);assert.ok(lease.length<=target&&target-lease.length<=1);
 assert.equal(replayMonitoringLeaseState(JSON.parse(lease).journal),null);
 const runs=envelope("runs",Array.from({length:best.length/2},(_,i)=>[
  {type:"run-started",runId:"history:"+i,at:at(i),decisions:[]},
  {type:"run-finished",runId:"history:"+i,at:at(i),recorded:0,skipped:0}
 ]).flat());
 replayMonitoringRunJournal(JSON.parse(runs).journal);
 files.set("/contents/source-monitoring-state/lease.json",lease);
 files.set("/contents/source-monitoring-state/runs.json",runs);
 return {lease:lease.length,runs:runs.length};
}

function fixture({sourceCount=0,fileCount=64,fileBytes=65536,gets=129,privateLimit=953,robotsDenied=false,maxRequestsPerRun=2,hostSpacingSeconds=10,slowReadbacks=false,historyBytes=0,historyHolderPadding=80,paddedKinds=[],padMetadata=false,padPublicMetadata=false,expireOnReservation=false,privateLatencyMs=0,raceLease=false,lostSubmission=false,priorAcquisitions=0,reusedHolder=false,duplicateScheduledHistory=false,slotCount=8}={}){
 let workerRunning=false,checkConclusion="success",duplicatePr=false,blockReadback=false,failWriteKind=null;
 let main=base,runNumber=0,priorReservations=0,startedMain=base,runStartedAt=initialTime,scheduledSlot=initialTime,now=initialTime,blobReads=0,violations=0,sourceRequests=0,robotsRequests=0,rawWrittenBytes=0,branchCreated=false,pr=null,stagedEntries=null,binding;
 const files=new Map(initialSharedMonitoringFiles().map(f=>["/contents/"+f.path,Buffer.from(f.content,"utf8")]));
 const startingHistory=historyBytes?seedHistory(files,historyBytes,historyHolderPadding):null;
 if(priorAcquisitions){
  const path="/contents/source-monitoring-state/lease.json",before=JSON.parse(files.get(path));
  let journal=before.journal;
  for(let i=0;i<priorAcquisitions;i++){
   const identity={holder:reusedHolder&&i===0?"github:1:1":"prior:"+i,leaseId:"aaaaaaaa-aaaa-4aaa-8aaa-"+(i+1).toString(16).padStart(12,"0")};
   const at=initialTime-60000+i*1000;
   journal=advanceMonitoringLeaseState(journal,{...identity,type:"acquire",at});
   // Both released and operator-reconciled acquisitions remain charged.
   journal=advanceMonitoringLeaseState(journal,i%2?{...identity,type:"reconcile",at,evidenceDigest:"0".repeat(64)}:{...identity,type:"release",at});
  }
  files.set(path,Buffer.from(JSON.stringify({...before,mutationId:journal.events.at(-1).leaseId,journal})+"\n"));
 }
 for(const kind of paddedKinds){
  const path="/contents/source-monitoring-state/"+kind+".json",before=files.get(path);
  files.set(path,Buffer.concat([before,Buffer.alloc(45*1024-before.length,32)]));
 }
 if(historyBytes===512*1024-200){
  const before=JSON.parse(files.get("/contents/source-monitoring-state/lease.json")),leaseId="bbbbbbbb-bbbb-4bbb-8bbb-bbbbbbbbbbbb",identity={holder:"github:1:1",leaseId};
  const acquire=advanceMonitoringLeaseState(before.journal,{...identity,type:"acquire",at:initialTime});
  const release=advanceMonitoringLeaseState(acquire,{...identity,type:"release",at:initialTime});
  const size=journal=>Buffer.byteLength(JSON.stringify({...before,mutationId:leaseId,journal})+"\n");
  assert.ok(size(acquire)<=512*1024);assert.ok(size(release)>512*1024);
 }
 const stale=new Map();
 const state=kind=>JSON.parse(files.get("/contents/source-monitoring-state/"+kind+".json")).journal;
 const blobs=new Map(),baseEntries=[],publicCounts=emptyCounters(),privateCounts=emptyCounters(),writesByKind={};
 const sources=Array.from({length:sourceCount},(_,i)=>({sourceId:"source:https://fixture-"+i+".invalid/events",anchorObservationId:"anchor-"+i,mode:"scheduled-candidate",notBefore:"2026-12-01",intervalDays:1}));
 const terms=(sourceId,url,kind)=>({sourceId,url,kind,allowed:true,reviewRef:"offline fixture",reviewedAt:initialTime-1000,expiresAt:initialTime+6*86400000});
 const sourceReviews=sources.map(s=>({sourceId:s.sourceId,layoutValidated:true,layoutReviewRef:"offline fixture",terms:terms(s.sourceId,s.sourceId.slice(7),"source"),robotsTerms:terms(s.sourceId,new URL(s.sourceId.slice(7)).origin+"/robots.txt","robots")}));
 const context={commitSha:base,config:{enabled:true,approvedForNetwork:true,hostedPilotWindow:{firstSlot:initialTime,slotCount,publicationGets:129,publicationPosts:8,privateRequests:953},sources,budget:{...sourceBudget,maxRequestsPerRun,minHostSpacingSeconds:hostSpacingSeconds}},sourceReviews,report:{rows:[]}};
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
 const total=()=>publicCounts.gets+publicCounts.writes+privateCounts.gets+privateCounts.writes;
 const unexpected=()=>{violations++;throw Error("Unexpected synthetic endpoint or operation");};
 const transport=async(url,init)=>{
  const isPublic=url.startsWith(calendarRoot+"/"),isPrivate=url===stateRoot||url.startsWith(stateRoot+"/");
  if((!isPublic&&!isPrivate)||init.redirect!=="error"||new Headers(init.headers).get("authorization")!=="Bearer "+(isPublic?publicToken:privateToken))return unexpected();
  const count=isPublic?publicCounts:privateCounts;
  if(isPrivate)now+=privateLatencyMs;
  if(init.method==="GET")count.gets++;else count.writes++;
  if(init.body)count.requestBodyBytes+=Buffer.byteLength(init.body);
  const path=url.slice((isPublic?calendarRoot:stateRoot).length);
  let body,status=200;
  if(isPublic&&init.method==="GET"){
   if(path==="/actions/workflows/source-monitoring.yml/runs?branch=main&event=schedule&per_page=20&created="+encodeURIComponent(">="+new Date(scheduledSlot).toISOString()))body={total_count:duplicateScheduledHistory?2:1,workflow_runs:[{id:runNumber,run_attempt:1,event:"schedule",status:"in_progress",conclusion:null,head_branch:"main",head_sha:main,repository:{id:1187438579,full_name:CALENDAR_REPOSITORY},head_repository:{id:1187438579,full_name:CALENDAR_REPOSITORY},path:".github/workflows/source-monitoring.yml",created_at:new Date(scheduledSlot).toISOString(),run_started_at:new Date(scheduledSlot).toISOString()}]};
   else if(path==="/git/ref/heads/main")body={ref:"refs/heads/main",object:{type:"commit",sha:main}};
   else if(path==="/git/commits/"+base||stagedEntries&&[head,merge].some(h=>path==="/git/commits/"+h)){const sha=path.split("/").at(-1);body={sha,tree:{sha:sha===base?baseTree:headTree},...(sha===merge?{parents:[{sha:base}]}:{})};}
   else if(path==="/git/trees/"+baseTree+"?recursive=1"||stagedEntries&&path==="/git/trees/"+headTree+"?recursive=1"){const isBase=path.includes(baseTree);body={sha:isBase?baseTree:headTree,truncated:false,tree:isBase?baseEntries:stagedEntries};}
   else if(path.startsWith("/git/blobs/")&&blobs.has(path.split("/").at(-1))){blobReads++;const sha=path.split("/").at(-1),bytes=blobs.get(sha);body={sha,encoding:"base64",size:bytes.length,content:bytes.toString("base64")};}
   else if(path==="/git/ref/heads/"+branch&&branchCreated)body={ref:"refs/heads/"+branch,object:{type:"commit",sha:head}};
   else if(path==="/pulls?state=all&head="+encodeURIComponent("SachinKainth:"+branch)+"&base=main&per_page=100"||path==="/pulls?state=all&head="+encodeURIComponent("SachinKainth:"+branch)+"&per_page=100")body=pr?(duplicatePr?[pr,{...pr,number:2}]:[pr]):[];
   else if(path==="/pulls/1"&&pr)body=pr;
   else if(path==="/commits/"+head+"/check-runs?filter=latest&per_page=100"&&pr?.merged)body={total_count:1,check_runs:[{name:"fixture-build",head_sha:head,app:{slug:"github-actions"},status:"completed",conclusion:checkConclusion}]};
   else if(/^\/actions\/runs\/[12](?:\/attempts\/1)?$/.test(path))body={id:Number(path.split("/")[3]),run_attempt:1,repository:{full_name:CALENDAR_REPOSITORY},head_repository:{full_name:CALENDAR_REPOSITORY},head_branch:"main",path:".github/workflows/source-monitoring.yml",event:"schedule",status:workerRunning?"in_progress":"completed",conclusion:"failure",head_sha:base,updated_at:new Date(Math.max(now,initialTime+60000)).toISOString()};
   else if(/^\/actions\/runs\/[12]\/attempts\/1\/jobs\?per_page=100$/.test(path))body={total_count:1,jobs:[{id:1,name:"monitor",run_id:Number(path.split("/")[3]),run_attempt:1,status:"completed",conclusion:"failure",runner_id:1,started_at:new Date(initialTime-1000).toISOString(),completed_at:new Date(Math.max(now,initialTime+60000)).toISOString()}]};
   else if(path==="/compare/"+base+"..."+merge+"?per_page=1"&&main===merge)body={status:"ahead",merge_base_commit:{sha:base},base_commit:{sha:base},behind_by:0,ahead_by:1};
   else if(path==="/compare/"+merge+"..."+base+"?per_page=1"&&main===base)body={status:"behind",merge_base_commit:{sha:base},base_commit:{sha:merge},behind_by:1,ahead_by:0};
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
    pr={number:1,state:"open",merged:false,merged_at:null,head:{sha:head,ref:branch,repo:{full_name:CALENDAR_REPOSITORY}},base:{ref:"main",repo:{full_name:CALENDAR_REPOSITORY}}};body=pr;
    if(lostSubmission)throw Error("Synthetic lost PR acknowledgement");
   }
  }else if(isPrivate){
   if(path===""&&init.method==="GET")body={id:stateId,full_name:MONITORING_PRIVATE_STATE_REPOSITORY,private:true,visibility:"private",disabled:false,archived:false,fork:false,has_pages:false};
   else if(path===branchPath&&init.method==="GET")body={name:MONITORING_STATE_BRANCH,commit:{sha:base}};
   else if(init.method==="GET"&&path.endsWith(query)&&files.has(path.slice(0,-query.length))){
    const p=path.slice(0,-query.length),old=stale.get(p),bytes=old?old.bytes:files.get(p);
    if(raceLease&&p.endsWith("/reviews.json")){
     const leasePath="/contents/source-monitoring-state/lease.json",prior=JSON.parse(files.get(leasePath));
     const identity={holder:"other:fixture",leaseId:"aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa"};
     const acquired=advanceMonitoringLeaseState(prior.journal,{...identity,type:"acquire",at:initialTime});
     const released=advanceMonitoringLeaseState(acquired,{...identity,type:"release",at:initialTime});
     files.set(leasePath,Buffer.from(JSON.stringify({...prior,mutationId:identity.leaseId,journal:released})+"\n"));
    }
    if(blockReadback&&p.endsWith("/"+failWriteKind+".json"))throw Error("Synthetic unavailable CAS readback");
    if(old&&--old.remaining===0)stale.delete(p);
    body={type:"file",path:p.slice("/contents/".length),encoding:"base64",content:bytes.toString("base64"),size:bytes.length,sha:gitBlob(bytes)};
   }else if(init.method==="PUT"&&files.has(path)){
    const value=JSON.parse(init.body);
    assert.equal(value.branch,MONITORING_STATE_BRANCH);assert.equal(value.sha,gitBlob(files.get(path)));
    const bytes=Buffer.from(value.content,"base64"),kind=JSON.parse(bytes).kind;
    writesByKind[kind]=(writesByKind[kind]??0)+1;rawWrittenBytes+=bytes.length;
    if(slowReadbacks)stale.set(path,{bytes:files.get(path),remaining:4});
    files.set(path,bytes);body={};
    if(expireOnReservation&&kind==="requests")now=runStartedAt+PRODUCER_TIME_LIMITS.ordinaryMs;
    if(kind===failWriteKind){blockReadback=true;throw Error("Synthetic applied PUT acknowledgement lost");}
   }
  }
  if(body===undefined)return unexpected();
  let text=JSON.stringify(body);
  if(padMetadata&&isPrivate&&path==="")text=text.padEnd(120*1024," ");
  if(padPublicMetadata&&isPublic&&init.method==="GET")text=text.padEnd(PRODUCER_PUBLICATION_LIMITS.readResponseBytes," ");
  count.responseBodyBytes+=Buffer.byteLength(text);
  return new Response(text,{status,headers:{"x-ratelimit-resource":"core","x-ratelimit-limit":"5000","x-ratelimit-remaining":String(5000-total()),"x-ratelimit-reset":String(Math.floor(now/1000)+3600)}});
 };
 function request(options,callback){
  if(!sources.some(s=>new URL(s.sourceId.slice(7)).hostname===options.hostname)||!["/robots.txt","/events"].includes(options.path))return unexpected();
  const robots=options.path==="/robots.txt";
  // A real ledger write must have preceded each synthetic HTTP request.
  const reservations=state("requests").state.rows;
  assert.equal(reservations.at(-1).hostname,options.hostname);
  assert.equal(reservations.at(-1).kind,robots?"robots":"source");
  assert.equal(reservations.length,priorReservations+robotsRequests+sourceRequests+1);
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
 const env={GITHUB_ACTIONS:"true",GITHUB_REPOSITORY:CALENDAR_REPOSITORY,GITHUB_REF:"refs/heads/main",GITHUB_REPOSITORY_ID:"1187438579",GITHUB_WORKFLOW_REF:CALENDAR_REPOSITORY+"/.github/workflows/source-monitoring.yml@refs/heads/main",GITHUB_WORKFLOW_SHA:base,GITHUB_EVENT_NAME:"schedule",GITHUB_SHA:base,GITHUB_RUN_ID:"1",GITHUB_RUN_ATTEMPT:"1",SOURCE_MONITORING_ENABLED:"true",SOURCE_MONITORING_PRIVATE_STATE_READY:"true",SOURCE_MONITORING_NOTIFICATIONS_ENABLED:"false",SOURCE_MONITORING_REQUIRED_CHECKS_JSON:'["fixture-build"]',SOURCE_MONITORING_PRODUCER_CAPACITY_REVIEWED:"true",SOURCE_MONITORING_PRODUCER_BUDGET_JSON:JSON.stringify({commitSha:base,armedAt:initialTime-1000,stopAt:initialTime+3600000,gets,posts:8}),SOURCE_MONITORING_PRIVATE_STATE_REPOSITORY_ID:String(stateId),SOURCE_MONITORING_PRIVATE_STATE_REQUEST_LIMIT:String(privateLimit),SOURCE_MONITORING_PRIVATE_STATE_WRITE_TOKEN:privateToken,SOURCE_MONITORING_PUBLICATION_TOKEN:publicToken};
 const clock=()=>now,delay=async ms=>{now+=ms;};
 const operatorEnv={SOURCE_MONITORING_OPERATOR_TARGET:"private-state",SOURCE_MONITORING_OPERATOR_READ_TOKEN:"fixture-operator-calendar-read",SOURCE_MONITORING_OPERATOR_STATE_READ_TOKEN:"fixture-operator-state-read",SOURCE_MONITORING_OPERATOR_STATE_WRITE_TOKEN:"fixture-operator-state-write",SOURCE_MONITORING_OPERATOR_APPLY:"true",SOURCE_MONITORING_ENABLED:"false",SOURCE_MONITORING_PRIVATE_STATE_READY:"true",SOURCE_MONITORING_PRIVATE_STATE_REPOSITORY_ID:String(stateId),SOURCE_MONITORING_PRIVATE_STATE_REQUEST_LIMIT:String(privateLimit),SOURCE_MONITORING_OPERATOR_REQUIRED_CHECKS_JSON:'["fixture-build"]'};
 const operatorTransport=(url,init)=>{
  const authorization=new Headers(init.headers).get("authorization");
  if(url.startsWith(calendarRoot+"/")){
   assert.equal(init.method,"GET");assert.equal(authorization,"Bearer "+operatorEnv.SOURCE_MONITORING_OPERATOR_READ_TOKEN);
   return transport(url,{...init,headers:{...init.headers,Authorization:"Bearer "+publicToken}});
  }
  assert.ok(url===stateRoot||url.startsWith(stateRoot+"/"));
  const expected=init.method==="PUT"?[operatorEnv.SOURCE_MONITORING_OPERATOR_STATE_WRITE_TOKEN]:url===stateRoot||url===stateRoot+branchPath?[operatorEnv.SOURCE_MONITORING_OPERATOR_STATE_READ_TOKEN,operatorEnv.SOURCE_MONITORING_OPERATOR_STATE_WRITE_TOKEN]:[operatorEnv.SOURCE_MONITORING_OPERATOR_STATE_READ_TOKEN];
  assert.ok(expected.some(t=>authorization==="Bearer "+t),"Operator credential isolation");
  assert.ok(["GET","PUT"].includes(init.method));
  return transport(url,{...init,headers:{...init.headers,Authorization:"Bearer "+privateToken}});
 };
 function resetOperator(){
  Object.assign(publicCounts,emptyCounters());Object.assign(privateCounts,emptyCounters());
  for(const k of Object.keys(writesByKind))delete writesByKind[k];
  blockReadback=false;failWriteKind=null;now=Math.max(now,initialTime+60000);
 }
 function operatorMetrics(scenario,status){
  assert.equal(violations,0);assert.equal(publicCounts.writes,0);
  return {scenario,status,publicGets:publicCounts.gets,publicPosts:0,privateCalls:privateCounts.gets+privateCounts.writes,totalCalls:total(),privateWrites:privateCounts.writes,writesByKind:{...writesByKind},pending:state("pending").records.length,publicationStatus:replayMonitoringPublicationJournal(state("publication")).at(-1)?.status,privateLeaseHeld:replayMonitoringLeaseState(state("lease"))!==null,chargedRequests:state("requests").state.rows.length,lifetimeAcquisitions:state("lease").events.filter(e=>e.type==="acquire").length,externalRequests:0};
 }
 return {
  // Exercise the underlying transport with legitimate lease history changes
  // independently of the hosted one-source engine.
  privateBoundary:async(test)=>{
   const deadline=test.startsWith("deadline-")?createProducerDeadline({startedAt:now,stopAt:now+3600000,clock}):undefined;
   binding=createPrivateMonitoringStorage({repositoryId:stateId,credential:privateToken,mode:"write",requestLimit:953,fetchImpl:transport,clock,reserveLeaseSettlement:true,producerCapacityAdmission:test!=="legacy-lease-margin",deadline});
   const storage={...binding.storage,delay};
   if(deadline){
    const lease=createSharedMonitoringLease({...storage,holder:"boundary:fixture",clock,producerCapacityAdmission:true,beginLeaseSettlement:binding.beginLeaseSettlement});
    const work=()=>lease.withLease(async()=>{
     now=initialTime+PRODUCER_TIME_LIMITS.ordinaryMs+(test==="deadline-hard-expired"?PRODUCER_TIME_LIMITS.settlementMs:1);
     if(test==="deadline-ordinary-halted")await createSharedMonitoringStore({...storage,kind:"runs"}).read();
    });
    if(test==="deadline-reserved-release"){
     await work();assert.equal(binding.counters().writes,2);assert.equal(replayMonitoringLeaseState(state("lease")),null);
    }else{
     await assert.rejects(work,/Private storage guard rejected|transport unconfirmed/);assert.equal(binding.counters().writes,1);
     assert.notEqual(replayMonitoringLeaseState(state("lease")),null);
    }
   }else if(test==="legacy-lease-margin"){
    await assert.rejects(createSharedMonitoringLease({...storage,holder:"github:1:1",clock}).withLease(()=>assert.fail("Unexpected lease acquisition")),/Shared monitoring state capacity exceeded/);
   }else if(test==="write-attempt-limit"){
    const store=createSharedMonitoringStore({...storage,kind:"lease"});
    const identity=i=>({holder:"boundary:fixture",leaseId:"aaaaaaaa-aaaa-4aaa-8aaa-"+Math.floor(i/2).toString(16).padStart(12,"0")});
    for(let i=0;i<PRODUCER_STATE_LIMITS.writeAttempts-1;i++){
     const before=await store.read();
     await store.advance({expectedBlobSha:before.blobSha,expectedRevision:before.state.journal.revision,event:{...identity(i),type:i%2?"release":"acquire",at:initialTime}});
    }
    const before=await store.read();
    await assert.rejects(store.advance({expectedBlobSha:before.blobSha,expectedRevision:before.state.journal.revision,event:{...identity(31),type:"release",at:initialTime}}),/transport unconfirmed/);
    assert.equal(binding.counters().writes,31);assert.equal(binding.counters().halted,true);
   }else if(test==="write-attempt-reserved-release"){
    const lease=createSharedMonitoringLease({...storage,holder:"boundary:fixture",clock,producerCapacityAdmission:true,beginLeaseSettlement:binding.beginLeaseSettlement});
    await lease.withLease(async({assertOwned})=>{
     const store=createSharedMonitoringStore({...storage,kind:"runs"});
     for(let i=0;i<30;i++){
      await assertOwned();
      const before=await store.read(),runId="boundary:"+Math.floor(i/2);
      const event=i%2?{type:"run-finished",runId,at:initialTime,recorded:0,skipped:0}:{type:"run-started",runId,at:initialTime,decisions:[]};
      await store.advance({expectedBlobSha:before.blobSha,expectedRevision:before.state.journal.revision,event});
     }
     assert.equal(binding.counters().writes,31);
    });
    assert.equal(binding.counters().writes,32);assert.equal(binding.counters().halted,false);assert.equal(replayMonitoringLeaseState(state("lease")),null);
   }else if(test==="raw-write-limit"){
    const path="/contents/source-monitoring-state/lease.json",before=files.get(path),state=JSON.parse(before),identity={holder:"boundary:fixture",leaseId:"aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa"};
    const next=Buffer.from(JSON.stringify({...state,mutationId:identity.leaseId,journal:advanceMonitoringLeaseState(state.journal,{...identity,type:"acquire",at:initialTime})}));
    const bytes=Buffer.concat([next,Buffer.alloc(PRODUCER_STATE_LIMITS.writeBytes+1-next.length,32)]);
    await assert.rejects(storage.fetchImpl(calendarRoot+path,{method:"PUT",redirect:"error",headers:{Authorization:"Bearer "+storage.token},body:JSON.stringify({branch:MONITORING_STATE_BRANCH,sha:gitBlob(before),message:"fixture",content:bytes.toString("base64")})}),/Disallowed private storage route/);
    assert.equal(binding.counters().requests,0);
   }
   return {scenario:test,status:["write-attempt-reserved-release","deadline-reserved-release"].includes(test)?"finished":"refused",privateCalls:binding.counters().requests,privateWrites:binding.counters().writes,externalRequests:0};
  },
  revisePilotWindow:changes=>{context.config.hostedPilotWindow={...context.config.hostedPilotWindow,...changes};},
  renewPermit:()=>{env.SOURCE_MONITORING_PRODUCER_BUDGET_JSON=JSON.stringify({...JSON.parse(env.SOURCE_MONITORING_PRODUCER_BUDGET_JSON),armedAt:now-1,stopAt:now+3600000});},
  run:({sameSlot=false}={})=>{
   if(runNumber&&!sameSlot){scheduledSlot+=12*3600000;now=Math.max(now,scheduledSlot);}
   runNumber++;priorReservations=state("requests").state.rows.length;startedMain=main;runStartedAt=now;
   Object.assign(publicCounts,emptyCounters());Object.assign(privateCounts,emptyCounters());for(const k of Object.keys(writesByKind))delete writesByKind[k];
   binding=undefined;blobReads=robotsRequests=sourceRequests=rawWrittenBytes=0;
   env.GITHUB_RUN_ID=String(runNumber);env.GITHUB_SHA=main;env.GITHUB_WORKFLOW_SHA=main;
   env.SOURCE_MONITORING_PRODUCER_BUDGET_JSON=JSON.stringify({...JSON.parse(env.SOURCE_MONITORING_PRODUCER_BUDGET_JSON),commitSha:main,armedAt:scheduledSlot-1000,stopAt:scheduledSlot+3600000});
   const entries=main===base?baseEntries:stagedEntries,inventory=canonicalInventory(entries,{producerByteLimit:true});
   return runHostedMonitoring({env,clock,readInventory:()=>inventory,readBlobSeeds:()=>entries.map(e=>({sha:e.sha,bytes:blobs.get(e.sha)})),makeContext:()=>async commit=>{assert.equal(commit,main);return structuredClone({...context,commitSha:main});},fetchImpl:transport,
    makeStorage:options=>{binding=createPrivateMonitoringStorage(options);return {...binding,storage:{...binding.storage,delay},beginLeaseSettlement:async options=>({...await binding.beginLeaseSettlement(options),delay})};},
    execute:options=>executeSharedPublicationMonitoring({...options,clock,createResolver:()=>({resolve4:async host=>{assert.ok(sources.some(s=>new URL(s.sourceId.slice(7)).hostname===host));return ["8.8.8.8"];},cancel(){}}),request,wait:delay})});
  },
  inspectLost:async()=>{
   Object.assign(publicCounts,emptyCounters());Object.assign(privateCounts,emptyCounters());
   const readOnly=(url,init)=>{assert.equal(init.method,"GET");return transport(url,init);};
   const operator=createPrivateMonitoringStorage({repositoryId:stateId,credential:privateToken,mode:"read",requestLimit:941,fetchImpl:readOnly,clock});
   const storage=operator.storage,publication={token:publicToken,requiredChecks:["fixture-build"],fetchImpl:readOnly};
   const report=await inspectMonitoringRecovery({enabled:true,storage});
   const plan=await inspectLostMonitoringSubmission({enabled:true,storage,publication});
   assert.deepEqual(report.reasons,["lease-held","pending-observations","publication-unresolved"]);
   assert.equal(report.latestRun.status,"finished");
   assert.equal(plan.snapshotDigest,report.snapshotDigest);assert.equal(plan.plan.prNumber,1);
   assert.equal(plan.plan.headCommit,head);assert.equal(plan.plan.submission.state,"open");
   assert.equal(plan.recoveryAuthorized,false);
   await assert.rejects(recoverFinishedMonitoringLease({enabled:true,storage,publication,approval:{snapshotDigest:report.snapshotDigest,inspectionDigest:"a".repeat(64),evidenceDigest:"b".repeat(64),evidenceRef:"synthetic fixture only",exclusiveRecoveryConfirmed:true},clock}),/requires separate evidence or provider reconciliation/);
   assert.equal((await inspectMonitoringRecovery({enabled:true,storage})).snapshotDigest,report.snapshotDigest);
   assert.equal(publicCounts.writes+privateCounts.writes,0);assert.equal(violations,0);
   return {scenario:"lost-pr-read-only-inspection",status:"review-required",confirmedPr:1,publicationStatus:report.publication.status,runStatus:report.latestRun.status,privateLeaseHeld:true,recoveryAuthorized:false,reasons:report.reasons,publicGets:publicCounts.gets,publicPosts:0,privateCalls:operator.counters().requests,totalCalls:total(),externalRequests:0};
  },
  operatorInspect:async(mode,{error,scenario=mode+"-inspection"}={})=>{
   resetOperator();const before=new Map(files),sourceBefore=sourceRequests,robotsBefore=robotsRequests;
   let inspected;
   const call=()=>inspectMonitoringOperator({mode,env:operatorEnv,fetchImpl:operatorTransport,clock});
   if(error)await assert.rejects(call,error);else inspected=await call();
   assert.deepEqual(files,before);assert.equal(sourceRequests,sourceBefore);assert.equal(robotsRequests,robotsBefore);
   const metrics=operatorMetrics(scenario,error?"refused":inspected.report.status);
   assert.equal(metrics.privateWrites,0);
   if(inspected){assert.equal(inspected.recoveryAuthorized,false);assert.equal(inspected.report.recoveryAuthorized,false);}
   return {inspected,metrics};
  },
  operatorApply:async(mode,inspected,{error,scenario=mode+"-apply",staleApproval=false,failKind=null}={})=>{
   resetOperator();const before=new Map(files),sourceBefore=sourceRequests,robotsBefore=robotsRequests;
   const report=inspected.report;
   const envelope={schemaVersion:1,mode,target:"private-state",stateRepositoryId:stateId,approval:{snapshotDigest:report.snapshotDigest,evidenceDigest:"b".repeat(64),evidenceRef:"synthetic fixture only",exclusiveRecoveryConfirmed:true,...(mode==="finished"?{inspectionDigest:report.evidenceDigest}:mode==="unstarted"?{}:{planDigest:staleApproval?"f".repeat(64):report.plan.planDigest})}};
   failWriteKind=failKind;
   let result;
   const call=()=>applyMonitoringOperatorRecovery({mode,env:operatorEnv,envelope,fetchImpl:operatorTransport,clock});
   if(error)await assert.rejects(call,error);else result=await call();
   const kind=mode==="published-cleanup"?"pending":["finished","unstarted"].includes(mode)?"lease":"publication";
   const expectedWrite=!error||failKind!==null;
   for(const [path,bytes] of before){
    if(expectedWrite&&path.endsWith("/"+kind+".json"))assert.notDeepEqual(files.get(path),bytes);
    else assert.deepEqual(files.get(path),bytes);
   }
   assert.equal(sourceRequests,sourceBefore);assert.equal(robotsRequests,robotsBefore);
   const metrics=operatorMetrics(scenario,error?"refused":result.result.status);
   assert.deepEqual(metrics.writesByKind,expectedWrite?{[kind]:1}:{});
   if(result){assert.equal(result.journalWrites,1);assert.equal(result.providerReads,0);if(!["finished","unstarted"].includes(mode))assert.equal(result.result.leaseReleased,false);if(mode==="merged-publication")assert.equal(replayMonitoringPublicationJournal(state("publication")).at(-1).publicationRecoveryDigest,result.result.evidenceDigest);}
   blockReadback=false;failWriteKind=null;
   return {result,metrics};
  },
  // Synthetic-only legacy checkpoint seeding: start from a valid
  // generated pending payload and replay an earlier publication prefix.
  // No production path rewrites or removes journal events.
  seedLegacyPublicationPrefix:prepared=>{
   const p="/contents/source-monitoring-state/publication.json",before=JSON.parse(files.get(p));
   const journal=prepared?advanceMonitoringPublicationJournal(newMonitoringPublicationJournal(),before.journal.events[0]):newMonitoringPublicationJournal();
   files.set(p,Buffer.from(JSON.stringify({...before,mutationId:prepared?before.mutationId:null,journal})+"\n"));
  },
  setWorkerRunning:value=>{workerRunning=value;},
  setCheckConclusion:value=>{checkConclusion=value;},
  setDuplicatePr:value=>{duplicatePr=value;},
  setMergedMain:value=>{main=value?merge:base;},
  changePendingPath:()=>{
   const p="/contents/source-monitoring-state/pending.json",before=files.get(p),envelope=JSON.parse(before);
   envelope.journal.records[0].path=baseEntries[1].path;
   const {checksum:priorChecksum,...payload}=envelope.journal;assert.ok(priorChecksum);
   envelope.journal.checksum=createHash("sha256").update(JSON.stringify(payload)).digest("hex");
   files.set(p,Buffer.from(JSON.stringify(envelope)+"\n"));
   return ()=>files.set(p,before);
  },
  merge:()=>{assert.equal(pr?.state,"open");pr={...pr,state:"closed",merged:true,merged_at:new Date(now).toISOString(),merge_commit_sha:merge};main=merge;},
  stats:()=>{
   assert.equal(violations,0);assert.equal(stale.size,0);
   const privateStatus=binding?.counters();
   assert.equal(privateCounts.gets+privateCounts.writes,privateStatus?.requests??0);assert.equal(privateCounts.writes,privateStatus?.writes??0);
   const run=replayMonitoringRunJournal(state("runs")).at(-1),publication=replayMonitoringPublicationJournal(state("publication")).at(-1);
   const currentRun=run?.runId==="github:"+runNumber+":1"?run:null;
   const nextPlan=planMonitoringRun({config:context.config,sourceReviews,ledger:state("requests").state.rows,runId:"next-synthetic",runStartedAt:now,now});
   return {nextSelected:nextPlan.selected.map(id=>sources.findIndex(s=>s.sourceId===id)),selection:currentRun?.selected.map(id=>sources.findIndex(s=>s.sourceId===id))??[],deferred:state("runs").events.findLast(e=>e.type==="run-started"&&e.runId===currentRun?.runId)?.decisions.filter(d=>d.reason==="request-budget").length??0,canonicalFiles:fileCount,canonicalBytes:canonicalInventory(startedMain===base?baseEntries:stagedEntries,{producerByteLimit:true}).bytes,configuredSources:sourceCount,selectedSources:currentRun?.selected.length??0,publicGets:publicCounts.gets,publicPosts:publicCounts.writes,privateCalls:privateStatus?.requests??0,totalCalls:total(),blobReads,publicRequestBodyBytes:publicCounts.requestBodyBytes,publicResponseBodyBytes:publicCounts.responseBodyBytes,privateRequestBodyBytes:privateCounts.requestBodyBytes,privateResponseBodyBytes:privateCounts.responseBodyBytes,acceptedPrivateResponseBytes:privateStatus?.responseBytes??0,attemptedPrivateRequestBytes:privateStatus?.requestBodyBytes??0,rawWrittenBytes,writesByKind:{...writesByKind},robotsRequests,sourceRequests,reservations:state("requests").state.rows.length-priorReservations,runStatus:run?.status??null,recorded:currentRun?.outcomes.filter(o=>o.status==="recorded").length??0,pending:state("pending").records.length,publicationStatus:publication?.status??null,privateLeaseHeld:replayMonitoringLeaseState(state("lease"))!==null,privateHalted:privateStatus?.halted??false,publicationPrExists:pr!==null,mainUnchanged:main===startedMain,startingHistory,lifetimeAcquisitions:state("lease").events.filter(e=>e.type==="acquire").length,endingLeaseBytes:files.get("/contents/source-monitoring-state/lease.json").length,endingRunBytes:files.get("/contents/source-monitoring-state/runs.json").length,externalRequests:0,virtualWaitMs:now-runStartedAt};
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
  {name:"private-envelope-short",sourceCount:4,privateLimit:952},
  {name:"publication-envelope-short",sourceCount:4,gets:122}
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
   "bounded-no-work":["finished",24,0,247,0,0,"finished",0,0,null,false,false],
   "bounded-one-source":["submitted",59,4,569,1,1,"finished",1,1,"submitted",false,false],
   "bounded-four-due":["submitted",59,4,569,1,1,"finished",1,1,"submitted",false,false],
   "bounded-four-due-delayed-readbacks":["submitted",59,4,657,1,1,"finished",1,1,"submitted",false,false],
   "bounded-robots-denied":["submitted",59,4,543,1,0,"finished",1,1,"submitted",false,false]
  }[scenario.name]??["admission-refused",0,0,0,0,0,null,0,0,null,false,false];
  assert.deepEqual([status,metrics.publicGets,metrics.publicPosts,metrics.privateCalls,metrics.robotsRequests,metrics.sourceRequests,metrics.runStatus,metrics.recorded,metrics.pending,metrics.publicationStatus,metrics.privateLeaseHeld,metrics.privateHalted],expected,scenario.name);
  assert.equal(metrics.blobReads,metrics.recorded); // Candidate blobs only; no base blob GETs.
  assert.equal(metrics.reservations,metrics.robotsRequests+metrics.sourceRequests);
  assert.equal(metrics.writesByKind.lease,refusal?undefined:2);
  assert.equal(metrics.writesByKind.provider,undefined);
  assert.equal(metrics.writesByKind.reviews,undefined);
  assert.ok(metrics.privateCalls<=953&&metrics.publicGets<=129&&metrics.publicPosts<=8);
  assert.ok(metrics.selectedSources<=1);
  assert.equal(metrics.attemptedPrivateRequestBytes,metrics.privateRequestBodyBytes);
  assert.ok(metrics.acceptedPrivateResponseBytes<=PRODUCER_STATE_LIMITS.aggregateResponseBytes);
  if(scenario.name.startsWith("bounded-four-due")){
   assert.deepEqual(metrics.selection,[0]);
   assert.equal(metrics.deferred,3);
   assert.deepEqual(metrics.nextSelected,[1]); // Charged source is no longer due; oldest untouched candidate is next.
   assert.equal(Object.values(metrics.writesByKind).reduce((a,b)=>a+b,0),11);
  }
  results.push({scenario:scenario.name,status,...metrics,elapsedMs:Math.round((performance.now()-start)*100)/100,cpuMs:(used.user+used.system)/1000,rssBytes:process.memoryUsage().rss});
 }
 // A real hosted invocation is re-composed for each tick; its cache and
 // transport counters reset. The same mock durable files and PR persist.
 const record=async(name,f,expectedStatus,error)=>{
  const start=performance.now(),cpu=process.cpuUsage();
  let status;
  if(error){await assert.rejects(f.run,error);status=expectedStatus;}
  else{status=(await f.run()).status;assert.equal(status,expectedStatus);}
  const metrics=f.stats(),used=process.cpuUsage(cpu);
  assert.equal(metrics.externalRequests,0);assert.ok(metrics.mainUnchanged);
  results.push({scenario:name,status,...metrics,elapsedMs:Math.round((performance.now()-start)*100)/100,cpuMs:(used.user+used.system)/1000,rssBytes:process.memoryUsage().rss});
  return metrics;
 };
 const lifecycle=fixture({sourceCount:4});
 const submitted=await record("lifecycle-submit",lifecycle,"submitted");
 assert.equal(submitted.publicPosts,4);assert.equal(submitted.pending,1);
 const pending=await record("lifecycle-open-pr",lifecycle,"pending");
 assert.equal(pending.publicGets,6);assert.equal(pending.privateCalls,65);assert.deepEqual(pending.writesByKind,{lease:2});assert.equal(pending.selectedSources,0);assert.equal(pending.publicPosts,0);assert.equal(pending.sourceRequests+pending.robotsRequests,0);assert.equal(pending.pending,1);assert.equal(pending.privateLeaseHeld,false);
 lifecycle.merge();
 const published=await record("lifecycle-protected-merge",lifecycle,"published");
 assert.equal(published.publicGets,43);assert.equal(published.privateCalls,259);assert.deepEqual(published.writesByKind,{lease:2,publication:1,pending:1});assert.equal(published.selectedSources,0);assert.equal(published.publicPosts,0);assert.equal(published.sourceRequests+published.robotsRequests,0);assert.equal(published.pending,0);assert.equal(published.publicationStatus,"published");assert.equal(published.privateLeaseHeld,false);
 const lost=fixture({sourceCount:4,lostSubmission:true});
 const uncertain=await record("lost-pr-acknowledgement",lost,"held-for-recovery",/publication capacity unavailable/i);
 assert.equal(uncertain.publicGets,59);assert.equal(uncertain.privateCalls,545);assert.deepEqual(uncertain.writesByKind,{lease:1,runs:4,requests:2,pending:1,publication:1});assert.equal(uncertain.publicPosts,4);assert.equal(uncertain.publicationStatus,"prepared");assert.equal(uncertain.pending,1);assert.equal(uncertain.publicationPrExists,true);assert.equal(uncertain.privateLeaseHeld,true);
 const blocked=await record("lost-pr-next-tick",lost,"held-for-recovery",/lease already held/i);
 assert.equal(blocked.publicPosts,0);assert.equal(blocked.privateCalls,3);assert.equal(blocked.robotsRequests+blocked.sourceRequests,0);assert.equal(blocked.pending,1);assert.equal(blocked.privateLeaseHeld,true);assert.deepEqual(blocked.writesByKind,{});
 results.push(await lost.inspectLost());
 // Actual separately credentialed operator entrypoints, not direct journal
 // edits. Each approval binds its own immutable inspection and one write.
 const lostPlan=await lost.operatorInspect("lost-submission");
 results.push(lostPlan.metrics);
 const submittedRecovery=await lost.operatorApply("lost-submission",lostPlan.inspected);
 results.push(submittedRecovery.metrics);assert.equal(submittedRecovery.metrics.publicationStatus,"submitted");assert.equal(submittedRecovery.metrics.privateLeaseHeld,true);
 results.push((await lost.operatorInspect("merged-publication",{error:/Exact merged submission not confirmed/,scenario:"operator-refuses-open-pr"})).metrics);
 lost.merge();
 lost.setDuplicatePr(true);
 results.push((await lost.operatorInspect("merged-publication",{error:/Existing submission missing or ambiguous/,scenario:"operator-refuses-ambiguous-pr"})).metrics);
 lost.setDuplicatePr(false);lost.setCheckConclusion("failure");
 results.push((await lost.operatorInspect("merged-publication",{error:/Required publication check not confirmed/,scenario:"operator-refuses-failed-check"})).metrics);
 lost.setCheckConclusion("success");lost.setMergedMain(false);
 results.push((await lost.operatorInspect("merged-publication",{error:/Publication not on current main/,scenario:"operator-refuses-merge-absent-from-main"})).metrics);
 lost.setMergedMain(true);
 results.push((await lost.operatorInspect("published-cleanup",{error:/requires separate reconciliation/,scenario:"operator-refuses-premature-cleanup"})).metrics);
 const mergePlan=await lost.operatorInspect("merged-publication");
 results.push(mergePlan.metrics);
 results.push((await lost.operatorApply("merged-publication",mergePlan.inspected,{error:/Reviewed merged publication is stale/,staleApproval:true,scenario:"operator-refuses-stale-merge-plan"})).metrics);
 lost.setWorkerRunning(true);
 results.push((await lost.operatorApply("merged-publication",mergePlan.inspected,{error:/termination unconfirmed/,scenario:"operator-refuses-running-worker"})).metrics);
 lost.setWorkerRunning(false);
 const recordedMerge=await lost.operatorApply("merged-publication",mergePlan.inspected);
 results.push(recordedMerge.metrics);assert.equal(recordedMerge.metrics.publicationStatus,"published");assert.equal(recordedMerge.metrics.pending,1);assert.equal(recordedMerge.metrics.privateLeaseHeld,true);
 results.push((await lost.operatorApply("merged-publication",mergePlan.inspected,{error:/requires separate reconciliation/,scenario:"operator-refuses-repeat-merge-checkpoint"})).metrics);
 const prematureFinished=await lost.operatorInspect("interrupted");
 results.push((await lost.operatorApply("finished",prematureFinished.inspected,{error:/requires separate evidence or provider reconciliation/,scenario:"operator-refuses-release-before-cleanup"})).metrics);
 const restorePending=lost.changePendingPath();
 results.push((await lost.operatorInspect("published-cleanup",{error:/Invalid pending evidence append|Merged proposal differs from pending evidence/,scenario:"operator-refuses-mismatched-pending-payload"})).metrics);
 restorePending();
 const cleanPlan=await lost.operatorInspect("published-cleanup");
 results.push(cleanPlan.metrics);
 const cleared=await lost.operatorApply("published-cleanup",cleanPlan.inspected);
 results.push(cleared.metrics);assert.equal(cleared.metrics.pending,0);assert.equal(cleared.metrics.privateLeaseHeld,true);
 const finishedPlan=await lost.operatorInspect("interrupted");
 results.push(finishedPlan.metrics);assert.ok(finishedPlan.inspected.report.outcomes.every(o=>o.status==="canonical"||o.status==="skipped"));
 const release=await lost.operatorApply("finished",finishedPlan.inspected);
 results.push(release.metrics);assert.equal(release.metrics.privateLeaseHeld,false);assert.equal(release.metrics.chargedRequests,2);
 const settled=await lost.operatorInspect("status");
 results.push(settled.metrics);assert.equal(settled.inspected.report.status,"no-observed-blocker");
 // Lost cleanup readback: the single PUT applied, but its confirmation
 // failed. Do not retry; fresh inspection proves the new snapshot and
 // permits only the separate finished-lease checkpoint.
 const uncertainCleanup=fixture({sourceCount:1,fileCount:4,lostSubmission:true});
 await record("uncertain-cleanup-submit",uncertainCleanup,"held-for-recovery",/publication capacity unavailable/i);
 const uncertainPr=await uncertainCleanup.operatorInspect("lost-submission");
 await uncertainCleanup.operatorApply("lost-submission",uncertainPr.inspected);
 uncertainCleanup.merge();
 const uncertainMerge=await uncertainCleanup.operatorInspect("merged-publication");
 await uncertainCleanup.operatorApply("merged-publication",uncertainMerge.inspected);
 const uncertainPlan=await uncertainCleanup.operatorInspect("published-cleanup");
 const uncertainClear=await uncertainCleanup.operatorApply("published-cleanup",uncertainPlan.inspected,{error:/write|confirmation|unconfirmed|guard/i,failKind:"pending",scenario:"operator-uncertain-cleanup-readback"});
 results.push(uncertainClear.metrics);assert.equal(uncertainClear.metrics.pending,0);assert.equal(uncertainClear.metrics.privateLeaseHeld,true);
 results.push((await uncertainCleanup.operatorApply("published-cleanup",uncertainPlan.inspected,{error:/requires separate reconciliation/,scenario:"operator-refuses-repeat-cleanup"})).metrics);
 const freshFinished=await uncertainCleanup.operatorInspect("interrupted");
 const freshRelease=await uncertainCleanup.operatorApply("finished",freshFinished.inspected,{scenario:"operator-fresh-release-after-uncertain-cleanup"});
 results.push(freshRelease.metrics);assert.equal(freshRelease.metrics.privateLeaseHeld,false);assert.equal(freshRelease.metrics.chargedRequests,2);
 // The former 118 MiB loaded-history path now stops on the first
 // oversized response, before acquisition or any external source activity.
 for(const [name,historyBytes,error] of [
  ["loaded-lease-and-run-history",400*1024,/transport unconfirmed/],
  ["lease-history-settlement-margin",512*1024-200,/transport unconfirmed/],
  ["producer-journal-admission",49*1024,/Producer journal capacity exceeded/]
 ]){
  const f=fixture({sourceCount:4,historyBytes});
  const refused=await record(name,f,"admission-refused",error);
  assert.equal(refused.privateCalls,3);assert.equal(refused.publicGets,5);assert.equal(refused.publicPosts,0);
  assert.equal(refused.privateLeaseHeld,false);assert.equal(refused.endingLeaseBytes,refused.startingHistory.lease);
  assert.deepEqual(refused.writesByKind,{});assert.equal(refused.robotsRequests+refused.sourceRequests,0);
 }
 const aggregate=fixture({sourceCount:4,paddedKinds:["pending","publication","provider"]});
 const aggregateRefused=await record("producer-aggregate-journal-admission",aggregate,"admission-refused",/Producer aggregate journal capacity exceeded/);
 assert.equal(aggregateRefused.publicGets,5);assert.deepEqual(aggregateRefused.writesByKind,{});assert.equal(aggregateRefused.privateLeaseHeld,false);
 const revisions=fixture({sourceCount:4,historyBytes:40*1024,historyHolderPadding:0});
 const revisionRefused=await record("producer-journal-revision-admission",revisions,"admission-refused",/Producer journal revision capacity exceeded/);
 assert.equal(revisionRefused.publicGets,5);assert.deepEqual(revisionRefused.writesByKind,{});assert.equal(revisionRefused.privateLeaseHeld,false);
 const race=fixture({sourceCount:4,raceLease:true});
 const raceRefused=await record("producer-admission-lease-race",race,"admission-refused",/Stale monitoring state identity/);
 assert.equal(raceRefused.publicGets,5);assert.deepEqual(raceRefused.writesByKind,{});assert.equal(raceRefused.privateLeaseHeld,false);
 // The eighth acquisition is allowed; a fresh process, different holder and
 // renewed daily permit cannot acquire a ninth. Reconciled leases count too.
 const sameSlot=fixture({sourceCount:0});
 await record("producer-same-slot-first",sameSlot,"finished");
 // Provider listing may be eventually consistent: the second exact run
 // is the only one visible, but the prior confirmed acquisition is durable.
 await assert.rejects(sameSlot.run({sameSlot:true}),/Producer scheduled slot already acquired/);
 const sameSlotRefusal=sameSlot.stats();
 assert.equal(sameSlotRefusal.lifetimeAcquisitions,1);assert.equal(sameSlotRefusal.privateCalls,3);
 assert.equal(sameSlotRefusal.privateLeaseHeld,false);
 assert.equal(sameSlotRefusal.publicPosts+sameSlotRefusal.sourceRequests+sameSlotRefusal.robotsRequests,0);
 assert.deepEqual(sameSlotRefusal.writesByKind,{});
 results.push({scenario:"producer-different-run-same-slot",status:"admission-refused",...sameSlotRefusal});
 const followingSlot=await record("producer-next-scheduled-slot",sameSlot,"finished");
 assert.equal(followingSlot.lifetimeAcquisitions,2);
 const ambiguous=fixture({duplicateScheduledHistory:true});
 const ambiguity=await record("producer-ambiguous-scheduled-history",ambiguous,"admission-refused",/Producer scheduled history ambiguous/);
 assert.equal(ambiguity.publicGets,1);assert.equal(ambiguity.privateCalls,0);assert.deepEqual(ambiguity.writesByKind,{});
 // A short absolute pilot uses its final scheduled slot for drainage,
 // even though many of the lifetime acquisitions are still unused.
 const shortPilot=fixture({sourceCount:4,slotCount:2});
 const shortSubmission=await record("producer-short-window-submit",shortPilot,"submitted");
 assert.equal(shortSubmission.lifetimeAcquisitions,1);
 shortPilot.merge();
 const shortDrain=await record("producer-short-window-final-drain",shortPilot,"drained");
 assert.equal(shortDrain.lifetimeAcquisitions,2);assert.equal(shortDrain.pending,0);assert.equal(shortDrain.publicationStatus,"published");
 assert.deepEqual(shortDrain.writesByKind,{lease:2,publication:1,pending:1});
 assert.equal(shortDrain.publicPosts+shortDrain.sourceRequests+shortDrain.robotsRequests,0);
 const expiredWindow=await record("producer-short-window-expired-renewal",shortPilot,"admission-refused",/outside reviewed pilot window/);
 assert.equal(expiredWindow.publicGets+expiredWindow.privateCalls+expiredWindow.publicPosts,0);assert.deepEqual(expiredWindow.writesByKind,{});
 // Even changing the committed config cannot renew the already bound window.
 shortPilot.revisePilotWindow({slotCount:8});
 const extendedWindow=await record("producer-bound-window-extension-refused",shortPilot,"admission-refused",/pilot window differs from durable acquisition history/);
 assert.equal(extendedWindow.publicGets,5);assert.equal(extendedWindow.privateCalls,3);assert.equal(extendedWindow.lifetimeAcquisitions,2);assert.deepEqual(extendedWindow.writesByKind,{});
 assert.equal(extendedWindow.publicPosts+extendedWindow.robotsRequests+extendedWindow.sourceRequests,0);
 const lifetime=fixture({sourceCount:4,priorAcquisitions:PRODUCER_STATE_LIMITS.lifetimeAcquisitions-1});
 const eighth=await record("producer-final-lifetime-acquisition",lifetime,"drained");
 assert.equal(eighth.lifetimeAcquisitions,PRODUCER_STATE_LIMITS.lifetimeAcquisitions);
 assert.equal(eighth.privateLeaseHeld,false);assert.deepEqual(eighth.writesByKind,{lease:2});
 assert.equal(eighth.publicPosts,0);assert.equal(eighth.sourceRequests+eighth.robotsRequests,0);
 assert.equal(eighth.runStatus,null);assert.equal(eighth.reservations,0);
 // A due source cannot displace the final reconciliation opportunity.
 assert.deepEqual(eighth.nextSelected,[0]);
 lifetime.renewPermit();
 const ninth=await record("producer-lifetime-exhausted-renewal",lifetime,"admission-refused",/Producer lifetime acquisition limit exhausted/);
 assert.equal(ninth.lifetimeAcquisitions,eighth.lifetimeAcquisitions);assert.equal(ninth.endingLeaseBytes,eighth.endingLeaseBytes);
 assert.equal(ninth.publicGets,5);assert.equal(ninth.privateCalls,15);assert.equal(ninth.publicPosts,0);
 assert.equal(ninth.privateLeaseHeld,false);assert.deepEqual(ninth.writesByKind,{});assert.equal(ninth.robotsRequests+ninth.sourceRequests,0);
 // Seven acquisitions may publish to a protected PR; the eighth may
 // only reconcile it. A confirmed merge drains without a new run or POST.
 const finalMerged=fixture({sourceCount:4,priorAcquisitions:PRODUCER_STATE_LIMITS.lifetimeAcquisitions-2});
 const seventh=await record("producer-penultimate-submit",finalMerged,"submitted");
 assert.equal(seventh.lifetimeAcquisitions,7);assert.equal(seventh.pending,1);
 finalMerged.merge();
 const drained=await record("producer-final-drain-merged",finalMerged,"drained");
 assert.equal(drained.lifetimeAcquisitions,8);assert.equal(drained.pending,0);assert.equal(drained.publicationStatus,"published");
 assert.deepEqual(drained.writesByKind,{lease:2,publication:1,pending:1});
 assert.equal(drained.privateLeaseHeld,false);assert.equal(drained.publicPosts,0);
 assert.equal(drained.sourceRequests+drained.robotsRequests+drained.reservations,0);assert.equal(drained.selectedSources,0);
 assert.equal(drained.endingRunBytes,seventh.endingRunBytes);
 // If still open at the final drain, retain the exact lease for the
 // existing reviewed recovery path. No new acquisition, charge or proposal.
 const finalOpen=fixture({sourceCount:4,priorAcquisitions:PRODUCER_STATE_LIMITS.lifetimeAcquisitions-2});
 const lastSubmission=await record("producer-penultimate-open-submit",finalOpen,"submitted");
 const heldDrain=await record("producer-final-drain-open",finalOpen,"held-for-recovery",/Final drain requires reviewed unresolved publication recovery/);
 assert.equal(heldDrain.lifetimeAcquisitions,8);assert.equal(heldDrain.pending,1);assert.equal(heldDrain.publicationStatus,"submitted");
 assert.deepEqual(heldDrain.writesByKind,{lease:1});assert.equal(heldDrain.privateLeaseHeld,true);
 assert.equal(heldDrain.publicPosts,0);assert.equal(heldDrain.sourceRequests+heldDrain.robotsRequests+heldDrain.reservations,0);
 assert.equal(heldDrain.endingRunBytes,lastSubmission.endingRunBytes);
 const heldAgain=await record("producer-final-drain-holds-next-tick",finalOpen,"held-for-recovery",/Monitoring lease already held/);
 assert.deepEqual(heldAgain.writesByKind,{});assert.equal(heldAgain.pending,1);
 assert.equal(heldAgain.lifetimeAcquisitions,8);assert.equal(heldAgain.publicPosts+heldAgain.sourceRequests+heldAgain.robotsRequests,0);
 // Once the PR is externally merged, two existing reviewed checkpoints
 // record publication and clear only the exact canonical observations.
 // The final lease has no associated retrieval run, so release uses the
 // separately reviewed unstarted-lease recovery, not finished-run recovery.
 results.push((await finalOpen.operatorInspect("merged-publication",{error:/Exact merged submission not confirmed/,scenario:"final-drain-operator-refuses-open-pr"})).metrics);
 finalOpen.merge();
 const drainMergePlan=await finalOpen.operatorInspect("merged-publication",{scenario:"final-drain-operator-inspects-merge"});
 results.push(drainMergePlan.metrics);
 const drainMerge=await finalOpen.operatorApply("merged-publication",drainMergePlan.inspected,{scenario:"final-drain-operator-records-merge"});
 results.push(drainMerge.metrics);assert.equal(drainMerge.metrics.pending,1);assert.equal(drainMerge.metrics.privateLeaseHeld,true);
 const drainCleanPlan=await finalOpen.operatorInspect("published-cleanup",{scenario:"final-drain-operator-inspects-cleanup"});
 results.push(drainCleanPlan.metrics);
 const drainCleanup=await finalOpen.operatorApply("published-cleanup",drainCleanPlan.inspected,{scenario:"final-drain-operator-clears-pending"});
 results.push(drainCleanup.metrics);assert.equal(drainCleanup.metrics.pending,0);assert.equal(drainCleanup.metrics.privateLeaseHeld,true);
 const drainReleasePlan=await finalOpen.operatorInspect("status",{scenario:"final-drain-operator-inspects-release"});
 results.push(drainReleasePlan.metrics);assert.deepEqual(drainReleasePlan.inspected.report.reasons,["lease-held"]);
 const drainRelease=await finalOpen.operatorApply("unstarted",drainReleasePlan.inspected,{scenario:"final-drain-operator-releases-unstarted"});
 results.push(drainRelease.metrics);assert.equal(drainRelease.metrics.privateLeaseHeld,false);
 assert.equal(drainRelease.metrics.lifetimeAcquisitions,8);assert.equal(drainRelease.metrics.chargedRequests,2);
 finalOpen.renewPermit();
 const drainedLimit=await record("producer-final-drain-refuses-restart",finalOpen,"admission-refused",/Producer lifetime acquisition limit exhausted/);
 assert.deepEqual(drainedLimit.writesByKind,{});assert.equal(drainedLimit.lifetimeAcquisitions,8);assert.equal(drainedLimit.pending,0);
 assert.equal(drainedLimit.publicPosts+drainedLimit.robotsRequests+drainedLimit.sourceRequests,0);
 // Prepared or unassociated legacy pending state is not a license to
 // create a proposal after the last ordinary acquisition.
 for(const prepared of [true,false]){
  const legacy=fixture({sourceCount:1,fileCount:4,priorAcquisitions:PRODUCER_STATE_LIMITS.lifetimeAcquisitions-2});
  const label=prepared?"prepared":"unassociated";
  await record("producer-legacy-"+label+"-seed",legacy,"submitted");
  legacy.seedLegacyPublicationPrefix(prepared);
  const legacyDrain=await record("producer-final-drain-"+label,legacy,"held-for-recovery",/Final drain requires reviewed (?:unresolved publication|pending evidence) recovery/);
  assert.equal(legacyDrain.lifetimeAcquisitions,8);assert.equal(legacyDrain.pending,1);
  assert.equal(legacyDrain.publicationStatus,prepared?"prepared":null);
  assert.deepEqual(legacyDrain.writesByKind,{lease:1});assert.equal(legacyDrain.privateLeaseHeld,true);
  assert.equal(legacyDrain.publicPosts+legacyDrain.robotsRequests+legacyDrain.sourceRequests+legacyDrain.reservations,0);
 }
 const lifetimeRace=fixture({sourceCount:4,priorAcquisitions:PRODUCER_STATE_LIMITS.lifetimeAcquisitions-1,raceLease:true});
 const lostFinal=await record("producer-races-final-lifetime-acquisition",lifetimeRace,"admission-refused",/Stale monitoring state identity/);
 assert.equal(lostFinal.lifetimeAcquisitions,PRODUCER_STATE_LIMITS.lifetimeAcquisitions);
 assert.equal(lostFinal.privateCalls,17);assert.equal(lostFinal.publicPosts,0);assert.equal(lostFinal.privateLeaseHeld,false);
 assert.deepEqual(lostFinal.writesByKind,{});assert.equal(lostFinal.robotsRequests+lostFinal.sourceRequests,0);
 const duplicate=fixture({sourceCount:4,priorAcquisitions:1,reusedHolder:true});
 const repeat=await record("producer-repeated-invocation-holder",duplicate,"admission-refused",/Producer invocation already acquired a lease/);
 assert.equal(repeat.lifetimeAcquisitions,1);assert.equal(repeat.privateCalls,15);assert.equal(repeat.publicPosts,0);
 assert.deepEqual(repeat.writesByKind,{});assert.equal(repeat.privateLeaseHeld,false);assert.equal(repeat.robotsRequests+repeat.sourceRequests,0);
 const transfer=fixture({sourceCount:4,padMetadata:true});
 const transferRefused=await record("producer-aggregate-response-budget",transfer,"held-for-recovery",/transport unconfirmed|write unconfirmed/);
 assert.equal(transferRefused.privateHalted,true);assert.equal(transferRefused.privateLeaseHeld,true);
 assert.ok(transferRefused.acceptedPrivateResponseBytes>28*1024*1024&&transferRefused.acceptedPrivateResponseBytes<=30*1024*1024);
 assert.ok(transferRefused.privateCalls<953);
 const publicTransfer=fixture({sourceCount:4,padPublicMetadata:true});
 const publicRefused=await record("producer-public-aggregate-response-budget",publicTransfer,"held-for-recovery",/Producer publication capacity unavailable/);
 assert.ok(publicRefused.publicResponseBodyBytes<=PRODUCER_PUBLICATION_LIMITS.aggregateResponseBytes&&publicRefused.publicResponseBodyBytes>=56*1024*1024);
 assert.equal(publicRefused.publicPosts,0);assert.equal(publicRefused.privateLeaseHeld,true);assert.equal(publicRefused.sourceRequests+publicRefused.robotsRequests,0);
 const slow=fixture({sourceCount:4,privateLatencyMs:1500});
 const slowRefused=await record("producer-ordinary-time-budget",slow,"held-for-recovery",/transport unconfirmed|write unconfirmed|deadline unavailable/);
 assert.equal(slowRefused.privateLeaseHeld,true);assert.equal(slowRefused.privateHalted,true);
 assert.ok(slowRefused.virtualWaitMs<PRODUCER_TIME_LIMITS.ordinaryMs&&slowRefused.privateCalls<953);
 const spacing=fixture({sourceCount:4,hostSpacingSeconds:590});
 const spacingRefused=await record("producer-deadline-host-spacing-wait",spacing,"held-for-recovery",/source execution unconfirmed/);
 assert.equal(spacingRefused.robotsRequests,1);assert.equal(spacingRefused.sourceRequests,0);assert.equal(spacingRefused.virtualWaitMs,0);
 assert.equal(spacingRefused.reservations,1);assert.equal(spacingRefused.privateLeaseHeld,true);
 const expiry=fixture({sourceCount:4,expireOnReservation:true});
 const charged=await record("producer-deadline-during-charged-reservation",expiry,"held-for-recovery",/transport unconfirmed|write unconfirmed|deadline unavailable|state unconfirmed|checkpoint/i);
 assert.equal(charged.reservations,1);assert.equal(charged.robotsRequests+charged.sourceRequests,0);assert.equal(charged.privateLeaseHeld,true);assert.equal(charged.publicPosts,0);
 for(const test of ["deadline-reserved-release","deadline-hard-expired","deadline-ordinary-halted"])results.push(await fixture().privateBoundary(test));
 results.push(await fixture({historyBytes:512*1024-200}).privateBoundary("legacy-lease-margin"));
 results.push(await fixture().privateBoundary("write-attempt-limit"));
 results.push(await fixture().privateBoundary("raw-write-limit"));
 results.push(await fixture().privateBoundary("write-attempt-reserved-release"));
 return results;
}
