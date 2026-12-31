// Deterministic transport-boundary fixtures. No actual provider, state or
// source requests, and no credentials other than literal fixture labels.
import assert from "node:assert/strict";
import {Buffer} from "node:buffer";
import {createProducerDeadline,PRODUCER_TIME_LIMITS} from "./sourceMonitoringProducerDeadline.js";
import {createProducerPublicationBudget,reviewedProducerBudget,PRODUCER_PUBLICATION_LIMITS} from "./sourceMonitoringProducerBudget.js";
import {createMonitoringPublicationReader} from "./sourceMonitoringPublicationReader.js";

const root="https://api.github.com/repos/SachinKainth/greater-london-markets-events-calendar";
const commit="a".repeat(40),tree="b".repeat(40),branch="ops/source-monitoring-evidence-"+commit;
const now=Date.parse("2026-12-30T06:17:00Z");
const permit={commitSha:commit,armedAt:now-1000,stopAt:now+60000,gets:3,posts:1};
const env={SOURCE_MONITORING_PRODUCER_CAPACITY_REVIEWED:"true",SOURCE_MONITORING_PRODUCER_BUDGET_JSON:JSON.stringify(permit),GITHUB_SHA:commit,GITHUB_EVENT_NAME:"schedule",GITHUB_RUN_ATTEMPT:"1"};
const token="fixture-publication";
const head="/git/ref/heads/main";
const options=(method="GET",body,auth=token)=>({method,redirect:"error",headers:{Authorization:"Bearer "+auth},...(body===undefined?{}:{body:JSON.stringify(body)})});
const headers={"x-ratelimit-resource":"core","x-ratelimit-limit":"5000","x-ratelimit-remaining":"4900","x-ratelimit-reset":String(now/1000+3600)};
const result=(status=200,overrides={},data={})=>new Response(JSON.stringify(data),{status,headers:{...headers,...overrides}});
const rejected=async fn=>assert.rejects(fn,/Producer publication capacity unavailable/);
function fixture({budget=permit,withDeadline=false,respond=(_url,init)=>result(init.method==="POST"?201:200)}={}){
 let time=now;const calls=[];
 const deadline=withDeadline?createProducerDeadline({startedAt:now,stopAt:budget.stopAt,clock:()=>time}):undefined;
 const guard=createProducerPublicationBudget({budget,privateRequestLimit:200,token,clock:()=>time,deadline,fetchImpl:async(url,init)=>{calls.push({url,method:init.method});return respond(url,init);}});
 return {guard,calls,setTime:value=>{time=value;},get:(path=head,init=options())=>guard.fetchImpl(root+path,init),post:(path="/git/refs",body={ref:"refs/heads/"+branch,sha:commit})=>guard.fetchImpl(root+path,options("POST",body))};
}
export async function runSyntheticProducerBudget(){
 const passed=[];
 const check=async(name,fn)=>{await fn();passed.push(name);};
 await check("reviewed-commit-first-scheduled-attempt",async()=>{
  assert.deepEqual(reviewedProducerBudget(env,now),permit);
  for(const changed of [{SOURCE_MONITORING_PRODUCER_CAPACITY_REVIEWED:""},{GITHUB_SHA:tree},{GITHUB_RUN_ATTEMPT:"2"},{GITHUB_EVENT_NAME:"workflow_dispatch"},{SOURCE_MONITORING_PRODUCER_BUDGET_JSON:"{}"},{SOURCE_MONITORING_PRODUCER_BUDGET_JSON:JSON.stringify({...permit,gets:1001})},{SOURCE_MONITORING_PRODUCER_BUDGET_JSON:JSON.stringify({...permit,stopAt:now+86400000})}]){
   assert.throws(()=>reviewedProducerBudget({...env,...changed},now),/Missing reviewed producer capacity controls/);
  }
  for(const time of [permit.armedAt-1,permit.stopAt])assert.throws(()=>reviewedProducerBudget(env,time),/Missing reviewed producer capacity controls/);
 });
 await check("serialized-get-ceiling",async()=>{
  const f=fixture();const settled=await Promise.allSettled(Array.from({length:5},()=>f.get()));
  assert.deepEqual(settled.map(x=>x.status),["fulfilled","fulfilled","fulfilled","rejected","rejected"]);
  assert.equal(f.calls.length,3);assert.deepEqual(f.guard.counters(),{gets:3,posts:0,halted:true,requestBodyBytes:0,responseBytes:6});
 });
 await check("separate-post-ceiling",async()=>{
  const f=fixture();await f.get();await f.post();await rejected(()=>f.post());
  assert.equal(f.guard.counters().gets,1);assert.equal(f.guard.counters().posts,1);assert.equal(f.guard.counters().halted,true);assert.equal(f.calls.length,2);
 });
 await check("post-before-quota",async()=>{const f=fixture();await rejected(()=>f.post());assert.equal(f.calls.length,0);});
 await check("zero-write-budget",async()=>{const f=fixture({budget:{...permit,posts:0}});await f.get();await rejected(()=>f.post());assert.equal(f.calls.length,1);});
 for(const [name,status,override] of [["primary-quota",200,{"x-ratelimit-remaining":"232"}],["missing-quota",200,{"x-ratelimit-resource":""}],["expired-reset",200,{"x-ratelimit-reset":String(now/1000)}],["secondary-quota",200,{"retry-after":"1"}],["forbidden",403,{}],["rate-limited",429,{}],["redirect",302,{}],["unexpected-not-found",404,{}]]){
  await check(name,async()=>{const f=fixture({respond:()=>result(status,override)});await rejected(()=>f.get());await rejected(()=>f.get());assert.equal(f.calls.length,1);});
 }
 await check("expected-missing-deterministic-branch",async()=>{const f=fixture({respond:()=>result(404)});assert.equal((await f.get("/git/ref/heads/"+branch)).status,404);assert.equal(f.guard.counters().halted,false);});
 await check("expired-during-run",async()=>{const f=fixture();await f.get();f.setTime(permit.stopAt);await rejected(()=>f.get());assert.equal(f.calls.length,1);});
 await check("clock-regressed",async()=>{const f=fixture();await f.get();f.setTime(now-1);await rejected(()=>f.get());assert.equal(f.calls.length,1);});
 await check("ambiguous-post",async()=>{
  const f=fixture({respond:(_url,init)=>{if(init.method==="POST")throw Error("lost acknowledgement");return result();}});
  await f.get();await rejected(()=>f.post());await rejected(()=>f.post());await rejected(()=>f.get());
  assert.equal(f.guard.counters().gets,1);assert.equal(f.guard.counters().posts,1);assert.equal(f.guard.counters().halted,true);assert.equal(f.calls.length,2);
 });
 await check("quota-lost-after-post",async()=>{
  const f=fixture({respond:(_url,init)=>init.method==="POST"?result(201,{"x-ratelimit-remaining":"0"}):result()});
  await f.get();await rejected(()=>f.post());await rejected(()=>f.post());assert.equal(f.calls.length,2);assert.equal(f.guard.counters().posts,1);
 });
 for(const [name,path,init] of [["wrong-origin","https://example.invalid"+head,options()],["wrong-repository",root+"-other"+head,options()],["wrong-token",root+head,options("GET",undefined,"fixture-private")],["wrong-method",root+head,options("PATCH",{})],["redirect-follow",root+head,{...options(),redirect:"follow"}],["wrong-route",root+"/git/ref/heads/private",options()],["main-ref-write",root+"/git/refs",options("POST",{ref:"refs/heads/main",sha:commit})],["wrong-pr-target",root+"/pulls",options("POST",{head:branch,base:"other"})],["unencoded-pr-query",root+"/pulls?state=all&head=SachinKainth%3A"+branch+"&base=main&per_page=100",options()],["wrong-encoded-pr-query",root+"/pulls?state=all&head="+encodeURIComponent("SachinKainth:ops/other-"+commit)+"&base=main&per_page=100",options()]]){
  await check(name,async()=>{const f=fixture();await rejected(()=>f.guard.fetchImpl(path,init));assert.equal(f.calls.length,0);});
 }
 await check("all-adapter-get-routes",async()=>{
  const f=fixture({budget:{...permit,gets:10}});
  for(const path of [head,"/git/ref/heads/"+branch,"/git/commits/"+commit,"/git/trees/"+tree+"?recursive=1","/git/blobs/"+tree,"/pulls/123","/pulls?state=all&head="+encodeURIComponent("SachinKainth:"+branch)+"&base=main&per_page=100","/pulls?state=all&head="+encodeURIComponent("SachinKainth:"+branch)+"&per_page=100","/commits/"+commit+"/check-runs?filter=latest&per_page=100","/compare/"+commit+"..."+tree+"?per_page=1"])await f.get(path);
  assert.equal(f.guard.counters().gets,10);
 });
 await check("all-adapter-post-routes",async()=>{
  const f=fixture({budget:{...permit,posts:4}});await f.get();
  for(const [path,body] of [["/git/trees",{base_tree:tree,tree:[]}],["/git/commits",{tree,parents:[commit]}],["/git/refs",{ref:"refs/heads/"+branch,sha:commit}],["/pulls",{head:branch,base:"main"}]])await f.post(path,body);
  assert.equal(f.guard.counters().posts,4);
 });
 await check("snapshot-over-file-count-rejected-before-blobs",async()=>{
  const f=fixture({respond:url=>url.endsWith("/git/commits/"+commit)?result(200,{}, {sha:commit,tree:{sha:tree}}):result(200,{}, {sha:tree,truncated:false,tree:Array.from({length:1001},(_,i)=>({path:"docs/research/evidence/2027/published-verification/"+i+".json",sha:commit,type:"blob",mode:"100644",size:2}))})});
  const reader=createMonitoringPublicationReader({token,fetchImpl:f.guard.fetchImpl});
  await assert.rejects(()=>reader.snapshot(commit),/Canonical snapshot exceeds file limit/);assert.equal(f.calls.length,2);
 });
 const limits=PRODUCER_PUBLICATION_LIMITS;
 const binary=(size,status=200)=>new Response(new Uint8Array(size),{status,headers});
 await check("public-individual-response-limit",async()=>{
  const f=fixture({respond:()=>binary(limits.readResponseBytes+1)});
  await rejected(()=>f.get());await rejected(()=>f.get());
  assert.equal(f.calls.length,1);assert.equal(f.guard.counters().responseBytes,0);
 });
 await check("public-aggregate-response-limit",async()=>{
  const f=fixture({budget:{...permit,gets:20},respond:()=>binary(limits.readResponseBytes)});
  for(let i=0;i<limits.aggregateResponseBytes/limits.readResponseBytes;i++)await f.get();
  assert.equal(f.guard.counters().responseBytes,limits.aggregateResponseBytes);
  await rejected(()=>f.get());assert.equal(f.calls.length,16);
 });
 await check("public-acknowledgement-headroom-before-post",async()=>{
  let count=0;
  const f=fixture({budget:{...permit,gets:20},respond:()=>binary(++count===16?limits.readResponseBytes-limits.writeResponseBytes/2:limits.readResponseBytes)});
  for(let i=0;i<16;i++)await f.get();
  await rejected(()=>f.post());assert.equal(f.calls.length,16);assert.equal(f.guard.counters().posts,0);
 });
 await check("public-aggregate-attempted-request-bodies",async()=>{
  const f=fixture({budget:{...permit,posts:4}}),body={padding:"x".repeat(limits.bodyBytes-14)};
  assert.equal(Buffer.byteLength(JSON.stringify(body)),limits.bodyBytes);
  await f.get();await f.post("/git/trees",body);await f.post("/git/trees",body);
  await rejected(()=>f.post("/git/trees",body));assert.equal(f.calls.length,3);
  assert.equal(f.guard.counters().requestBodyBytes,limits.aggregateRequestBytes);
 });
 await check("public-oversized-write-acknowledgement-never-retried",async()=>{
  const f=fixture({respond:(_url,init)=>init.method==="POST"?binary(limits.writeResponseBytes+1,201):result()});
  await f.get();await rejected(()=>f.post());await rejected(()=>f.post());await rejected(()=>f.get());
  assert.equal(f.calls.length,2);assert.equal(f.guard.counters().posts,1);assert.ok(f.guard.counters().requestBodyBytes>0);
 });
 await check("public-expiry-during-stream",async()=>{
  let pulls=0;
  const f=fixture({respond:()=>new Response(new ReadableStream({pull(controller){
   if(++pulls===1)controller.enqueue(new Uint8Array([123]));
   else {f.setTime(permit.stopAt);controller.enqueue(new Uint8Array([125]));controller.close();}
  }},{highWaterMark:0}),{status:200,headers})});
  await rejected(()=>f.get());assert.equal(pulls,2);assert.equal(f.guard.counters().responseBytes,0);assert.equal(f.guard.counters().halted,true);
 });
 await check("execution-deadline-reserve-clock-and-permit",async()=>{
  const {ordinaryMs,settlementMs,providerMs}=PRODUCER_TIME_LIMITS;
  let time=now;
  const deadline=createProducerDeadline({startedAt:now,stopAt:now+3600000,clock:()=>time});
  time=now+ordinaryMs-providerMs;assert.equal(deadline.time(false,providerMs),time);
  time=now+ordinaryMs;assert.throws(()=>deadline.time(false),/deadline unavailable/);
  assert.equal(deadline.time(true),time);
  time=now+ordinaryMs+settlementMs;assert.throws(()=>deadline.time(true),/deadline unavailable/);
  time--;assert.throws(()=>deadline.time(true),/deadline unavailable/);
  assert.throws(()=>createProducerDeadline({startedAt:now,stopAt:now+settlementMs,clock:()=>now}),/deadline unavailable/);
  time=now;
  const shortened=createProducerDeadline({startedAt:now,stopAt:now+settlementMs+60000,clock:()=>time});
  time=now+60000;assert.throws(()=>shortened.time(false),/deadline unavailable/);
  assert.equal(shortened.time(true),time);time=now+settlementMs+60000;
  assert.throws(()=>shortened.time(true),/deadline unavailable/);
 });
 await check("public-no-request-without-ordinary-time-headroom",async()=>{
  const f=fixture({budget:{...permit,stopAt:now+3600000},withDeadline:true});
  f.setTime(now+PRODUCER_TIME_LIMITS.ordinaryMs-PRODUCER_TIME_LIMITS.providerMs+1);
  await rejected(()=>f.get());assert.equal(f.calls.length,0);assert.equal(f.guard.counters().gets,0);
 });
 return passed;
}
