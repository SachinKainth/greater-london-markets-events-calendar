// Prospective scheduled-audit admission. No environment/credential reads or
// network calls. GitHub does not expose the intended UTC instant of a cron
// event: a matching cron expression and creation window are evidence, not an
// exactly-once scheduler. External deadlines remain mandatory.
import {CALENDAR_REPOSITORY} from "./sourceMonitoringStorageTarget.js";

const minute=60000,hour=60*minute;
export const AUDIT_SCHEDULE=Object.freeze({
 workflow:".github/workflows/source-monitoring-audit.yml",
 minutes:Object.freeze([7,22,37,52]),
 startWindowMs:5*minute,signalWindowMs:10*minute
});
const repoId=1187438579;
const positive=v=>Number.isSafeInteger(v)&&v>0;
const time=v=>Number.isSafeInteger(v)&&v>=0&&v<=8640000000000000;
const sha=v=>typeof v==="string"&&/^[a-f0-9]{40}$/.test(v);
function utc(v){
 if(typeof v!=="string"||!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d{3})?Z$/.test(v))return null;
 const t=Date.parse(v);
 return time(t)&&new Date(t).toISOString()===v.replace(/Z$/,v.includes(".")?"Z":".000Z")?t:null;
}
const workflowRef=CALENDAR_REPOSITORY+"/"+AUDIT_SCHEDULE.workflow+"@refs/heads/main";
export function admitScheduledAudit({context,armedAt,stopAt,now}={}){
 if(!time(now)||!time(armedAt)||!time(stopAt)||stopAt<=armedAt||!context||
  context.repository!==CALENDAR_REPOSITORY||context.repositoryId!==repoId||context.ref!=="refs/heads/main"||
  context.workflowRef!==workflowRef||context.event!=="schedule"||context.attempt!==1||
  !positive(context.runId)||!sha(context.sha)||context.workflowSha!==context.sha||context.checkoutSha!==context.sha)return null;
 const slotMinute=AUDIT_SCHEDULE.minutes.find(m=>context.schedule===m+" * * * *");
 if(slotMinute===undefined)return null;
 const slot=Math.floor(now/hour)*hour+slotMinute*minute;
 if(slot<armedAt||now<slot||now>=slot+AUDIT_SCHEDULE.startWindowMs||now>=stopAt)return null;
 return Object.freeze({runId:context.runId,sha:context.sha,slot,admittedAt:now,expiresAt:Math.min(slot+AUDIT_SCHEDULE.signalWindowMs,stopAt)});
}
export function scheduledAuditFresh(permit,now){
 return !!permit&&time(now)&&now>=permit.admittedAt&&now<permit.expiresAt;
}
export function scheduledAuditHistoryEndpoint(permit){
 return "actions/workflows/source-monitoring-audit.yml/runs?branch=main&event=schedule&per_page=20&created="+encodeURIComponent(">="+new Date(permit.slot).toISOString());
}
// Require exactly one visible scheduled invocation in the window and match
// the immutable run, attempt, revision and repository to trusted runner
// context. Never accept a rerun, a manually dispatched run, an unexpected
// repo, a running competitor, or a partial history as a health signal.
export function confirmScheduledAuditHistory({permit,history,now}={}){
 if(!scheduledAuditFresh(permit,now)||history?.total_count!==1||!Array.isArray(history.workflow_runs)||history.workflow_runs.length!==1)return false;
 const r=history.workflow_runs[0],created=utc(r?.created_at),started=utc(r?.run_started_at);
 return !!r&&r.id===permit.runId&&r.run_attempt===1&&r.event==="schedule"&&r.status==="in_progress"&&r.conclusion===null&&
  r.head_branch==="main"&&r.head_sha===permit.sha&&r.repository?.id===repoId&&r.repository.full_name===CALENDAR_REPOSITORY&&
  r.head_repository?.id===repoId&&r.head_repository.full_name===CALENDAR_REPOSITORY&&
  [AUDIT_SCHEDULE.workflow,AUDIT_SCHEDULE.workflow+"@refs/heads/main"].includes(r.path)&&
  created!==null&&started!==null&&created>=permit.slot&&started>=created&&started<=permit.admittedAt&&started<permit.slot+AUDIT_SCHEDULE.startWindowMs;
}
