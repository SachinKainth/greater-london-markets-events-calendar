// Exercises actual slot admission and the guarded read with only literal
// fixture identity/credentials; no real Actions, journals, or endpoints.
import assert from "node:assert/strict";
import {admitProducerSlot,confirmProducerSlot,producerSlotAt,producerSlotFresh,producerSlotHistoryPath,requireProducerSlotAvailable} from "./sourceMonitoringProducerSchedule.js";
import {createProducerPublicationBudget} from "./sourceMonitoringProducerBudget.js";
const repo="SachinKainth/greater-london-markets-events-calendar",root="https://api.github.com/repos/"+repo,sha="a".repeat(40);
const slot=Date.parse("2026-12-30T06:17:00Z"),now=slot+60000,grace=45*60000;
const budget={commitSha:sha,armedAt:slot-1000,stopAt:slot+3600000,gets:20,posts:4};
const env={GITHUB_ACTIONS:"true",GITHUB_REPOSITORY:repo,GITHUB_REPOSITORY_ID:"1187438579",GITHUB_REF:"refs/heads/main",GITHUB_WORKFLOW_REF:repo+"/.github/workflows/source-monitoring.yml@refs/heads/main",GITHUB_WORKFLOW_SHA:sha,GITHUB_EVENT_NAME:"schedule",GITHUB_RUN_ATTEMPT:"1",GITHUB_RUN_ID:"123",GITHUB_SHA:sha};
const iso=t=>new Date(t).toISOString();
const run={id:123,run_attempt:1,event:"schedule",status:"in_progress",conclusion:null,head_branch:"main",head_sha:sha,repository:{id:1187438579,full_name:repo},head_repository:{id:1187438579,full_name:repo},path:".github/workflows/source-monitoring.yml",created_at:iso(slot),run_started_at:iso(now)};
const pilotWindow={firstSlot:slot,slotCount:8,publicationGets:20,publicationPosts:4,privateRequests:100};
const admit=input=>admitProducerSlot({env,budget,now,pilotWindow,privateRequestLimit:100,...input});
const permit=admit({}),path=producerSlotHistoryPath(permit),token="fixture-publication";
const headers={"x-ratelimit-resource":"core","x-ratelimit-limit":"5000","x-ratelimit-remaining":"4900","x-ratelimit-reset":String(now/1000+3600)};
const options={method:"GET",redirect:"error",headers:{Authorization:"Bearer "+token}};
function fixture({history={total_count:1,workflow_runs:[run]},extraHeaders={},advance=0}={}){
 let time=now;const calls=[];
 const guard=createProducerPublicationBudget({budget,privateRequestLimit:100,token,clock:()=>time,scheduleHistoryPath:path,fetchImpl:async(url,init)=>{
  calls.push({url,method:init.method});time+=advance;
  return new Response(JSON.stringify(history),{status:200,headers:{...headers,...extraHeaders}});
 }});
 return {calls,guard,confirm:()=>confirmProducerSlot({permit,token,fetchImpl:guard.fetchImpl,clock:()=>time})};
}
export async function runSyntheticProducerSchedule(){
 const results=[];
 const check=async(scenario,fn)=>{await fn();results.push({scenario,status:"passed",externalRequests:0});};
 await check("producer-utc-slots-half-open",()=>{
  assert.equal(producerSlotAt(slot),slot);assert.equal(producerSlotAt(slot+grace-1),slot);assert.equal(producerSlotAt(slot+12*3600000),slot+12*3600000);
  for(const t of [NaN,slot-1,slot+grace,slot+12*3600000-1])assert.equal(producerSlotAt(t),null);
  assert.equal(producerSlotAt(Date.parse("2027-01-01T06:17:00Z")),Date.parse("2027-01-01T06:17:00Z"));
 });
 for(const [name,changes] of [["repo-id",{GITHUB_REPOSITORY_ID:"1"}],["workflow",{GITHUB_WORKFLOW_REF:repo+"/other@refs/heads/main"}],["workflow-sha",{GITHUB_WORKFLOW_SHA:"b".repeat(40)}],["rerun",{GITHUB_RUN_ATTEMPT:"2"}],["manual",{GITHUB_EVENT_NAME:"workflow_dispatch"}],["unsafe-id",{GITHUB_RUN_ID:"99999999999999999999"}]]){
  await check("producer-reject-"+name,()=>assert.throws(()=>admit({env:{...env,...changes}}),/scheduled slot unavailable/));
 }
 await check("producer-armed-after-slot",()=>assert.throws(()=>admit({budget:{...budget,armedAt:slot+1}}),/scheduled slot unavailable/));
 await check("producer-late-invocation",()=>assert.throws(()=>admit({now:slot+grace}),/scheduled slot unavailable/));
 await check("producer-clock-regression-expiry",()=>{assert.equal(producerSlotFresh(permit,now-1),false);assert.equal(producerSlotFresh(permit,slot+grace),false);});
 await check("producer-exact-provider-history",async()=>{
  const f=fixture();await f.confirm();
  assert.deepEqual(f.calls,[{url:root+path,method:"GET"}]);assert.equal(f.guard.counters().gets,1);assert.equal(f.guard.counters().posts,0);
  // One exact admitted path, one read per guarded capability.
  await assert.rejects(()=>f.guard.fetchImpl(root+path,options),/capacity unavailable/);assert.equal(f.calls.length,1);
 });
 await check("producer-unrelated-history-route",async()=>{
  const f=fixture();await assert.rejects(()=>f.guard.fetchImpl(root+path.replace("06%3A17","18%3A17"),options),/capacity unavailable/);assert.equal(f.calls.length,0);
 });
 for(const [name,changed] of [["id",{id:124}],["attempt",{run_attempt:2}],["sha",{head_sha:"b".repeat(40)}],["event",{event:"workflow_dispatch"}],["conclusion",{status:"completed",conclusion:"success"}],["repository",{repository:{id:1,full_name:repo}}],["path",{path:".github/workflows/other.yml"}],["old-created",{created_at:iso(slot-1)}],["future-start",{run_started_at:iso(now+1)}],["malformed-date",{created_at:"2026-12-30T06:17:00"}]]){
  await check("producer-provider-reject-"+name,async()=>{const f=fixture({history:{total_count:1,workflow_runs:[{...run,...changed}]}});await assert.rejects(f.confirm,/identity unconfirmed/);assert.equal(f.calls.length,1);});
 }
 for(const [name,history] of [["missing",{total_count:0,workflow_runs:[]}],["duplicate",{total_count:2,workflow_runs:[run,{...run,id:124}]}],["partial",{total_count:2,workflow_runs:[run]}]]){
  await check("producer-provider-"+name,async()=>{const f=fixture({history});await assert.rejects(f.confirm,/history ambiguous or unavailable/);assert.equal(f.calls.length,1);});
 }
 await check("producer-provider-pagination",async()=>{const f=fixture({extraHeaders:{link:'<https://api.github.com/next>; rel="next"'}});await assert.rejects(f.confirm,/history incomplete/);});
 await check("producer-provider-late-response",async()=>{const f=fixture({advance:grace});await assert.rejects(f.confirm,/identity unconfirmed/);});
 await check("producer-durable-slot-legacy-or-reconciled-acquisition",()=>{
  const holder="github:123:1";
  requireProducerSlotAvailable({permit,holder,now,events:[{type:"acquire",at:slot-1}]});
  for(const at of [slot,now,now+1])assert.throws(()=>requireProducerSlotAvailable({permit,holder,now,events:[{type:"acquire",holder:"github:124:1",at},{type:"reconcile",at}]}),/slot already acquired/);
  assert.throws(()=>requireProducerSlotAvailable({permit,holder:"github:124:1",now,events:[]}),/slot unavailable/);
  assert.throws(()=>requireProducerSlotAvailable({permit,holder,now:slot+grace,events:[]}),/slot unavailable/);
 });
 return results;
}
