// Fixed UTC slot admission. GitHub exposes the actual run creation time,
// not a guaranteed intended cron instant. Durable CAS admission below is
// independent of eventual consistency in the provider's listing.
import {CALENDAR_REPOSITORY} from "./sourceMonitoringStorageTarget.js";
import {MONITORING_HEALTH_LIMITS} from "./sourceMonitoringHealthPolicy.js";
import {producerSlotAt,pilotWindowSlot,requirePilotWindowBudget,samePilotWindow} from "./sourceMonitoringPilotWindow.js";
export {producerSlotAt} from "./sourceMonitoringPilotWindow.js";
const repoId=1187438579,workflow=".github/workflows/source-monitoring.yml";
const root="https://api.github.com/repos/"+CALENDAR_REPOSITORY;
const need=(ok,message)=>{if(!ok)throw Error(message);};
const time=t=>Number.isSafeInteger(t)&&t>=0&&t<=8640000000000000;
const positive=v=>typeof v==="string"&&/^[1-9][0-9]*$/.test(v)&&Number.isSafeInteger(Number(v));
const sha=v=>typeof v==="string"&&/^[a-f0-9]{40}$/.test(v);
function utc(value){
 if(typeof value!=="string"||!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d{3})?Z$/.test(value))return null;
 const t=Date.parse(value);
 return time(t)&&new Date(t).toISOString()===value.replace(/Z$/,value.includes(".")?"Z":".000Z")?t:null;
}
export function admitProducerSlot({env,budget,now,pilotWindow,privateRequestLimit}){
 const slot=producerSlotAt(now);
 need(slot!==null&&time(budget?.armedAt)&&time(budget?.stopAt)&&slot>=budget.armedAt&&now<budget.stopAt&&budget.commitSha===env.GITHUB_SHA&&
  env.GITHUB_ACTIONS==="true"&&env.GITHUB_REPOSITORY===CALENDAR_REPOSITORY&&env.GITHUB_REPOSITORY_ID===String(repoId)&&env.GITHUB_REF==="refs/heads/main"&&
  env.GITHUB_WORKFLOW_REF===CALENDAR_REPOSITORY+"/"+workflow+"@refs/heads/main"&&env.GITHUB_WORKFLOW_SHA===env.GITHUB_SHA&&sha(env.GITHUB_SHA)&&
  env.GITHUB_EVENT_NAME==="schedule"&&env.GITHUB_RUN_ATTEMPT==="1"&&positive(env.GITHUB_RUN_ID),"Producer scheduled slot unavailable");
 const window=requirePilotWindowBudget(pilotWindow,budget,privateRequestLimit);
 const eligible=pilotWindowSlot(window,now);
 return Object.freeze({slot,runId:Number(env.GITHUB_RUN_ID),sha:env.GITHUB_SHA,admittedAt:now,expiresAt:Math.min(slot+MONITORING_HEALTH_LIMITS.scheduleGraceMs,budget.stopAt,eligible.stopAt),pilotWindow:window});
}
export function producerSlotFresh(permit,now){
 try{if(pilotWindowSlot(permit?.pilotWindow,now).slot!==permit.slot)return false;}catch{return false;}
 return !!permit&&time(permit.slot)&&time(permit.admittedAt)&&time(permit.expiresAt)&&Number.isSafeInteger(permit.runId)&&permit.runId>0&&sha(permit.sha)&&
  producerSlotAt(permit.slot)===permit.slot&&producerSlotAt(permit.admittedAt)===permit.slot&&permit.expiresAt<=permit.slot+MONITORING_HEALTH_LIMITS.scheduleGraceMs&&
  time(now)&&now>=permit.admittedAt&&now<permit.expiresAt&&producerSlotAt(now)===permit.slot;
}
export function producerSlotHistoryPath(permit){
 return "/actions/workflows/source-monitoring.yml/runs?branch=main&event=schedule&per_page=20&created="+encodeURIComponent(">="+new Date(permit.slot).toISOString());
}
export async function confirmProducerSlot({permit,token,fetchImpl,clock}){
 need(producerSlotFresh(permit,clock()),"Producer scheduled slot unavailable");
 const response=await fetchImpl(root+producerSlotHistoryPath(permit),{method:"GET",redirect:"error",headers:{Authorization:"Bearer "+token,Accept:"application/vnd.github+json","X-GitHub-Api-Version":"2022-11-28"}});
 try{
  need(response.status===200&&!response.headers.get("link")?.includes('rel="next"'),"Producer scheduled history incomplete");
  // The caller's publication guard has already consumed and bounded the
  // response under its serialized request, byte, quota and time ceilings.
  const history=await response.json();
  need(history?.total_count===1&&Array.isArray(history.workflow_runs)&&history.workflow_runs.length===1,"Producer scheduled history ambiguous or unavailable");
  const r=history.workflow_runs[0],created=utc(r?.created_at),started=utc(r?.run_started_at);
  need(producerSlotFresh(permit,clock())&&r?.id===permit.runId&&r.run_attempt===1&&r.event==="schedule"&&r.status==="in_progress"&&r.conclusion===null&&
   r.head_branch==="main"&&r.head_sha===permit.sha&&r.repository?.id===repoId&&r.repository.full_name===CALENDAR_REPOSITORY&&r.head_repository?.id===repoId&&r.head_repository.full_name===CALENDAR_REPOSITORY&&
   [workflow,workflow+"@refs/heads/main"].includes(r.path)&&created!==null&&started!==null&&created>=permit.slot&&started>=created&&started<=permit.admittedAt,"Producer scheduled run identity unconfirmed");
 }finally{if(response.body&&!response.body.locked)await response.body.cancel().catch(()=>{});}
}
// The acquire timestamp is already part of the immutable append-only lease
// journal. No schema migration, new journal or reset is necessary. A prior
// acquisition at OR after this slot (including legacy/reconciled work)
// conservatively consumes it. The caller must CAS the exact same journal.
export function requireProducerSlotAvailable({permit,holder,events,now}){
 need(producerSlotFresh(permit,now)&&holder==="github:"+permit.runId+":1","Producer scheduled slot unavailable");
 need(Array.isArray(events)&&!events.some(e=>e.type==="acquire"&&e.at>=permit.slot),"Producer scheduled slot already acquired");
 for(const e of events)if(e.type==="acquire"&&e.pilotWindow!==undefined)need(samePilotWindow(e.pilotWindow,permit.pilotWindow),"Producer pilot window differs from durable acquisition history");
}
