// Reviewed, one-shot hosted composition. No scheduler, credential creation,
// fallback credentials, workflow settings changes or activation.
import process from "node:process";
import {CALENDAR_REPOSITORY} from "./sourceMonitoringStorageTarget.js";
import {initializePrivateMonitoring,privateInitializationPlan} from "./sourceMonitoringPrivateInitialization.js";
const WORKFLOW=".github/workflows/source-monitoring-private-initialization.yml";
const OWNER_ID="7195285";
const need=(ok,message)=>{if(!ok)throw Error(message);};
const sha=v=>typeof v==="string"&&/^[a-f0-9]{40}$/.test(v);
const hash=v=>typeof v==="string"&&/^[a-f0-9]{64}$/.test(v);
const positive=v=>typeof v==="string"&&/^[1-9][0-9]{0,15}$/.test(v)&&Number.isSafeInteger(Number(v));
const empty=v=>v===undefined||v==="";

export async function runHostedPrivateInitialization({env=process.env,checkoutSha,initialize=initializePrivateMonitoring,fetchImpl=globalThis.fetch,clock=Date.now}={}){
 need(env.MONITORING_INIT_ENABLED==="true"&&env.MONITORING_PILOT_ENABLED!=="true"&&env.MONITORING_STATE_READY!=="true","Initialization disabled or pilot not inert");
 need(env.GITHUB_ACTIONS==="true"&&env.GITHUB_REPOSITORY===CALENDAR_REPOSITORY&&env.GITHUB_REPOSITORY_ID==="1187438579"&&env.GITHUB_REF==="refs/heads/main"&&env.GITHUB_EVENT_NAME==="workflow_dispatch"&&env.GITHUB_WORKFLOW_REF===CALENDAR_REPOSITORY+"/"+WORKFLOW+"@refs/heads/main"&&env.GITHUB_ACTOR_ID===OWNER_ID&&env.GITHUB_TRIGGERING_ACTOR==="SachinKainth"&&env.GITHUB_RUN_ATTEMPT==="1"&&positive(env.GITHUB_RUN_ID)&&sha(env.GITHUB_SHA)&&env.GITHUB_WORKFLOW_SHA===env.GITHUB_SHA&&checkoutSha===env.GITHUB_SHA&&env.MONITORING_INIT_CALENDAR_MAIN===env.GITHUB_SHA,"Untrusted initialization invocation");
 const mode=env.MONITORING_INIT_MODE;
 need(["plan","apply"].includes(mode)&&positive(env.MONITORING_INIT_STATE_ID),"Invalid initialization inputs");
 const controls={repositoryId:Number(env.MONITORING_INIT_STATE_ID),calendarMain:env.GITHUB_SHA,stateMain:env.MONITORING_INIT_STATE_MAIN,evidenceDigest:env.MONITORING_INIT_EVIDENCE_DIGEST};
 const plan=privateInitializationPlan(controls);
 const common={enabled:true,mode,controls,calendarRead:env.MONITORING_INIT_CALENDAR_READ,stateRead:env.MONITORING_INIT_STATE_READ,fetchImpl,clock};
 let args=common;
 if(mode==="plan"){
  need(empty(env.MONITORING_INIT_STATE_WRITE)&&empty(env.MONITORING_INIT_PLAN_DIGEST)&&empty(env.MONITORING_INIT_APPROVED_AT)&&env.MONITORING_INIT_ATTESTED==="false","Plan cannot receive write capability or approval");
 }else{
  need(env.MONITORING_INIT_APPLY_ENABLED==="true"&&env.MONITORING_INIT_ATTESTED==="true"&&hash(env.MONITORING_INIT_PLAN_DIGEST)&&env.MONITORING_INIT_PLAN_DIGEST===plan.planDigest&&positive(env.MONITORING_INIT_APPROVED_AT),"Apply requires exact reviewed plan and explicit attestation");
  args={...common,stateWrite:env.MONITORING_INIT_STATE_WRITE,approval:{planDigest:env.MONITORING_INIT_PLAN_DIGEST,approvedAt:Number(env.MONITORING_INIT_APPROVED_AT),exclusiveInitializationConfirmed:true,producerAndAuditorSuspended:true,legacyWriterStopped:true,noPriorOperationalStateConfirmed:true}};
 }
 const result=await initialize(args);
 const requests=result?.requests,posts=result?.posts;
 need(Number.isSafeInteger(requests)&&requests>0&&requests<=100&&posts===(mode==="plan"?0:3),"Unconfirmed initialization counters");
 if(mode==="plan"){
  need(result?.status==="review-required"&&result.plan?.planDigest===plan.planDigest,"Unconfirmed initialization plan");
  return {status:"review-required",planDigest:plan.planDigest,requests,posts};
 }
 need(result?.status==="initialized-not-ready"&&result.planDigest===plan.planDigest&&result.branch===plan.branch&&sha(result.commitSha)&&typeof result.acknowledgementUncertain==="boolean","Unconfirmed initialization result");
 // The operational revision, private repo metadata, and provider responses
 // are deliberately omitted from public Actions logs; independently verify.
 return {status:"initialized-not-ready",planDigest:plan.planDigest,requests,posts,acknowledgementUncertain:result.acknowledgementUncertain};
}
