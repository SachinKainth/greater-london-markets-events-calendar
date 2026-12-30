// Actual private adapter + lease CAS, entirely synthetic provider responses.
// No real GitHub state, credentials, source retrieval or email.
import assert from "node:assert/strict";
import {Buffer} from "node:buffer";
import {createHash} from "node:crypto";
import {createPrivateMonitoringStorage,PRIVATE_STORAGE_LIMITS} from "./sourceMonitoringPrivateStorage.js";
import {CALENDAR_REPOSITORY,MONITORING_PRIVATE_STATE_REPOSITORY} from "./sourceMonitoringStorageTarget.js";
import {MONITORING_STATE_BRANCH,initialSharedMonitoringFiles,createSharedMonitoringLease,createSharedMonitoringStore} from "./sourceMonitoringSharedStore.js";
import {replayMonitoringLeaseState,advanceMonitoringLeaseState} from "./sourceMonitoringLeaseState.js";
const base="https://api.github.com/repos/",root=base+MONITORING_PRIVATE_STATE_REPOSITORY,calendar=base+CALENDAR_REPOSITORY;
const leasePath="/contents/source-monitoring-state/lease.json",branch="/branches/"+encodeURIComponent(MONITORING_STATE_BRANCH),query="?ref="+encodeURIComponent(MONITORING_STATE_BRANCH);
const id=987654321,token="fixture-settlement",now=Date.parse("2026-12-30T18:17:00Z"),holder="fixture:producer";
const sha=bytes=>createHash("sha1").update("blob "+bytes.length+"\0").update(bytes).digest("hex");
function fixture(problem,requestLimit=35){
 const files=new Map(initialSharedMonitoringFiles().map(f=>["/contents/"+f.path,Buffer.from(f.content)]));
 let calls=0,puts=0,releasePuts=0,releaseStart=null,releaseReads=0,pending=null,delayCalls=0,work=0,violations=0,ownershipMoved=false;
 const transport=async(url,init)=>{
  calls++;const path=url.slice(root.length);
  if(!url.startsWith(root)||init.redirect!=="error"||init.headers.Authorization!=="Bearer "+token||!["GET","PUT"].includes(init.method)){violations++;throw Error("Unexpected mock route");}
  const isSettlement=releaseStart!==null;
  const headers={"x-ratelimit-limit":"5000","x-ratelimit-remaining":"4500","x-ratelimit-reset":String(now/1000+3600),"x-ratelimit-resource":"core"};
  if(problem==="quota-before-acquisition")headers["x-ratelimit-remaining"]="47"; // first GET needs 30+2+16
  if(problem==="quota-during-work"&&calls===12)headers["x-ratelimit-remaining"]="46";
  if(problem==="quota-before-release"&&isSettlement)headers["x-ratelimit-remaining"]="44";
  if(problem==="quota-after-release"&&isSettlement&&releasePuts)headers["x-ratelimit-remaining"]="30";
  let value,status=200;
  if(path===""&&init.method==="GET")value={id:problem==="identity-during-settlement"&&isSettlement?id+1:id,full_name:MONITORING_PRIVATE_STATE_REPOSITORY,private:true,visibility:"private",disabled:false,archived:false,fork:false,has_pages:false};
  else if(path===branch&&init.method==="GET")value={name:MONITORING_STATE_BRANCH,commit:{sha:"a".repeat(40)}};
  else if(path.endsWith(query)&&init.method==="GET"&&files.has(path.slice(0,-query.length))){
   const p=path.slice(0,-query.length);
   if(problem==="ownership-during-settlement"&&isSettlement&&p===leasePath&&!ownershipMoved){
    ownershipMoved=true;
    const current=JSON.parse(files.get(p)),active=replayMonitoringLeaseState(current.journal);
    current.journal=advanceMonitoringLeaseState(current.journal,{type:"release",holder:active.holder,leaseId:active.leaseId,at:now});
    current.journal=advanceMonitoringLeaseState(current.journal,{type:"acquire",holder:"fixture:other",leaseId:"bbbbbbbb-bbbb-4bbb-8bbb-bbbbbbbbbbbb",at:now});
    current.mutationId="cccccccc-cccc-4ccc-8ccc-cccccccccccc";files.set(p,Buffer.from(JSON.stringify(current)+"\n"));
   }
   if(p===leasePath&&releasePuts){releaseReads++;if(pending&&releaseReads===5){files.set(p,pending);pending=null;}}
   const bytes=files.get(p);value={type:"file",path:p.slice("/contents/".length),encoding:"base64",content:bytes.toString("base64"),size:bytes.length,sha:sha(bytes)};
  }else if(path===leasePath&&init.method==="PUT"){
   const input=JSON.parse(init.body),next=Buffer.from(input.content,"base64"),event=JSON.parse(next).journal.events.at(-1);
   assert.equal(input.branch,MONITORING_STATE_BRANCH);assert.equal(input.sha,sha(files.get(path)));puts++;
   if(event.type==="release"){
    releasePuts++;assert.equal(isSettlement,true);
    if(problem==="unapplied")status=409;
    else if(["last-readback","lost-ack-last-readback"].includes(problem))pending=next;
    else files.set(path,next);
    if(problem==="lost-ack-last-readback")throw Error("Synthetic uncertain release response");
   }else{assert.equal(event.type,"acquire");assert.equal(isSettlement,false);files.set(path,next);}
   value={};
  }else{violations++;throw Error("Unexpected mock endpoint");}
  return new Response(JSON.stringify(value),{status,headers});
 };
 const binding=createPrivateMonitoringStorage({repositoryId:id,credential:token,mode:"write",requestLimit,fetchImpl:transport,clock:()=>now,reserveLeaseSettlement:true});
 const storage={...binding.storage,delay:async()=>{delayCalls++;}};
 const beginLeaseSettlement=async info=>{
  assert.equal(releaseStart,null);releaseStart=calls;
  return binding.beginLeaseSettlement(info);
 };
 const lease=createSharedMonitoringLease({...storage,holder,clock:()=>now,beginLeaseSettlement});
 const snapshot=()=>{
  const journal=JSON.parse(files.get(leasePath)).journal,active=replayMonitoringLeaseState(journal);
  assert.equal(violations,0);assert.equal(calls,binding.counters().requests);assert.equal(puts,binding.counters().writes);
  return {calls,puts,releasePuts,releaseCalls:releaseStart===null?0:calls-releaseStart,releaseReads,delayCalls,work,leaseHeld:active!==null,revision:journal.revision,halted:binding.counters().halted,externalRequests:0};
 };
 return {binding,storage,lease,beginLeaseSettlement,snapshot,work:()=>work++};
}
export async function runSyntheticLeaseSettlement(){
 const results=[];
 for(const problem of ["healthy","last-readback","lost-ack-last-readback","unapplied","work-limit","work-failure","quota-before-acquisition","quota-during-work","quota-before-release","quota-after-release","identity-during-settlement","ownership-during-settlement"]){
  const f=fixture(problem);
  const success=["healthy","last-readback","lost-ack-last-readback"].includes(problem);
  let result;
  const run=()=>f.lease.withLease(async({assertOwned})=>{
   f.work();
   for(let i=0;i<4;i++)await assertOwned(); // consumes all 19 ordinary requests at cap 35
   if(problem==="work-limit")await assertOwned();
   if(problem==="work-failure")throw Error("Synthetic uncertain callback");
   return "finished";
  });
  if(success){result=await run();assert.equal(result,"finished");}
  else await assert.rejects(run);
  const r=f.snapshot();
  assert.ok(r.calls<=35&&r.releaseCalls<=PRIVATE_STORAGE_LIMITS.leaseSettlement&&r.releasePuts<=1);
  if(["healthy","last-readback","lost-ack-last-readback"].includes(problem)){
   assert.equal(r.revision,2);assert.equal(r.leaseHeld,false);assert.equal(r.puts,2);
   assert.equal(r.calls,problem==="healthy"?27:35);assert.equal(r.releaseCalls,problem==="healthy"?8:16);
   assert.equal(r.releaseReads,problem==="healthy"?1:5);assert.equal(r.delayCalls,problem==="healthy"?0:4);
  }
  if(problem==="unapplied"){assert.equal(r.calls,35);assert.equal(r.releaseCalls,16);assert.equal(r.releaseReads,5);assert.equal(r.leaseHeld,true);assert.equal(r.puts,2);}
  if(["work-limit","work-failure","quota-during-work","quota-before-release","identity-during-settlement","ownership-during-settlement"].includes(problem)){
   assert.equal(r.leaseHeld,true);assert.equal(r.puts,1);assert.equal(r.releasePuts,0);
   if(problem==="work-limit"||problem==="work-failure"){assert.equal(r.calls,19);assert.equal(r.releaseCalls,0);}
   if(problem==="quota-during-work")assert.equal(r.calls,12);
   if(problem==="quota-before-release"||problem==="identity-during-settlement")assert.equal(r.releaseCalls,1);
   if(problem==="ownership-during-settlement"){assert.equal(r.releaseCalls,2);assert.equal(r.revision,3);}
  }
  if(problem==="quota-before-acquisition"){assert.equal(r.calls,1);assert.equal(r.puts,0);assert.equal(r.leaseHeld,false);assert.equal(r.work,0);}
  if(problem==="quota-after-release"){assert.equal(r.releasePuts,1);assert.equal(r.leaseHeld,false);assert.equal(r.halted,true);}
  results.push({scenario:problem,status:success?"finished":"rejected",...r});
 }
 // The dedicated transport cannot access other journals, be reopened, or
 // perform a release for a mismatched acquisition. No request may escape.
 for(const problem of ["other-journal","ordinary-after-transition","reopen","wrong-release-identity","rewritten-history","second-release-put"]){
  const f=fixture(problem,80),store=createSharedMonitoringStore({...f.storage,kind:"lease"});
  const before=await store.read();
  const event={type:"acquire",holder,leaseId:"aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa",at:now};
  const acquired=await store.advance({expectedBlobSha:before.blobSha,expectedRevision:before.state.journal.revision,event});
  const info={holder,leaseId:event.leaseId,blobSha:acquired.blobSha,revision:acquired.state.journal.revision,journalChecksum:acquired.state.journal.checksum};
  const settlement=await f.beginLeaseSettlement(info);
  const scoped=createSharedMonitoringStore({...settlement,kind:"lease",delay:async()=>{}});
  const baseline=f.snapshot();
  if(problem==="other-journal"){
   await assert.rejects(()=>settlement.fetchImpl(calendar+"/contents/source-monitoring-state/runs.json"+query,{method:"GET",redirect:"error",headers:{Authorization:"Bearer "+settlement.token}}));
  }else if(problem==="ordinary-after-transition")await assert.rejects(()=>store.read());
  else if(problem==="reopen")await assert.rejects(()=>f.binding.beginLeaseSettlement(info));
  else if(problem==="wrong-release-identity"||problem==="rewritten-history"){
   const next=structuredClone(acquired.state);
   if(problem==="rewritten-history"){
    next.journal.events[0].at=now-1;
    next.journal.checksum=createHash("sha256").update(JSON.stringify(next.journal.events)).digest("hex");
    next.journal=advanceMonitoringLeaseState(next.journal,{...event,type:"release"});
   }else next.journal=advanceMonitoringLeaseState(next.journal,{...event,type:"reconcile",evidenceDigest:"b".repeat(64)});
   next.mutationId="bbbbbbbb-bbbb-4bbb-8bbb-bbbbbbbbbbbb";
   await assert.rejects(()=>settlement.fetchImpl(calendar+leasePath,{method:"PUT",redirect:"error",headers:{Authorization:"Bearer "+settlement.token},body:JSON.stringify({branch:MONITORING_STATE_BRANCH,sha:acquired.blobSha,message:"fixture",content:Buffer.from(JSON.stringify(next)).toString("base64")})}));
  }else{
   await scoped.advance({expectedBlobSha:acquired.blobSha,expectedRevision:acquired.state.journal.revision,event:{...event,type:"release"}});
   const after=f.snapshot();
   // A raw repeat is rejected before any transport activity.
   const next=structuredClone(acquired.state);next.journal.revision++;next.journal.events.push({...event,type:"release"});next.mutationId="bbbbbbbb-bbbb-4bbb-8bbb-bbbbbbbbbbbb";
   await assert.rejects(()=>settlement.fetchImpl(calendar+leasePath,{method:"PUT",redirect:"error",headers:{Authorization:"Bearer "+settlement.token},body:JSON.stringify({branch:MONITORING_STATE_BRANCH,sha:acquired.blobSha,message:"fixture",content:Buffer.from(JSON.stringify(next)).toString("base64")})}));
   assert.equal(f.snapshot().calls,after.calls);assert.equal(after.releasePuts,1);
  }
  const r=f.snapshot();assert.equal(r.halted,true);
  if(problem!=="second-release-put"){assert.equal(r.calls,baseline.calls);assert.equal(r.releasePuts,0);assert.equal(r.leaseHeld,true);}
  results.push({scenario:problem,status:"rejected",...r});
 }
 assert.throws(()=>createPrivateMonitoringStorage({repositoryId:id,credential:token,mode:"write",requestLimit:34,fetchImpl:()=>{},reserveLeaseSettlement:true}),/Invalid private storage controls/);
 assert.throws(()=>createPrivateMonitoringStorage({repositoryId:id,credential:token,mode:"read",requestLimit:35,fetchImpl:()=>{},reserveLeaseSettlement:true}),/Invalid private storage controls/);
 results.push({scenario:"invalid-reservation-controls",status:"rejected",calls:0,puts:0,externalRequests:0});
 return results;
}
