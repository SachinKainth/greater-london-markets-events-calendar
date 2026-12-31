// Explicit operator-only recovery. Never retrieve sources, send mail, create
// proposals, or automatically retry a failed recovery operation.
import {recoverPreRetrievalMonitoringRun,recoverInterruptedMonitoringRun,recoverFinishedMonitoringLease,recoverUnstartedMonitoringLease} from "./sourceMonitoringPreRetrievalRecovery.js";
import {recoverMonitoringPendingBase} from "./sourceMonitoringPendingRebase.js";
import {recoverAbandonedMonitoringPublication,recoverLostMonitoringSubmission} from "./sourceMonitoringPublicationAbandonment.js";
import {recoverMergedMonitoringPublication,recoverPublishedMonitoringPending} from "./sourceMonitoringMergedPublicationRecovery.js";
import {reconcileConfirmedMonitoringReceipt,reconcileMissingMonitoringReceipt} from "./sourceMonitoringReceiptRecovery.js";
import {MONITORING_STATE_BRANCH} from "./sourceMonitoringSharedStore.js";
import {isMonitoringOperatorReadAllowed,OPERATOR_INSPECTION_MAX_READS,validOperatorTarget,PRIVATE_OPERATOR_TARGET} from "./sourceMonitoringOperatorInspection.js";
import {createPrivateMonitoringStorage,reviewedPrivateStorageControls} from "./sourceMonitoringPrivateStorage.js";
const root="https://api.github.com/repos/SachinKainth/greater-london-markets-events-calendar";
const need=(ok,message)=>{if(!ok)throw Error(message);};
const tokenOk=v=>typeof v==="string"&&v.length>0&&v.length<=1024&&!/\s/.test(v);
const hex=v=>typeof v==="string"&&/^[a-f0-9]{64}$/.test(v);
const sha=v=>typeof v==="string"&&/^[a-f0-9]{40}$/.test(v);
const uuid=v=>typeof v==="string"&&/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/i.test(v);
const modes=Object.freeze({
 "pre-retrieval":{execute:recoverPreRetrievalMonitoringRun,writes:["runs","lease"]},
 interrupted:{execute:recoverInterruptedMonitoringRun,writes:["runs","lease"],extra:["inspectionDigest"]},
 finished:{execute:recoverFinishedMonitoringLease,writes:["lease"],extra:["inspectionDigest"]},
 unstarted:{execute:recoverUnstartedMonitoringLease,writes:["lease"]},
 "pending-rebase":{execute:recoverMonitoringPendingBase,writes:["pending"],extra:["planDigest"],checks:true},
 abandoned:{execute:recoverAbandonedMonitoringPublication,writes:["publication"],extra:["planDigest"],checks:true},
 "lost-submission":{execute:recoverLostMonitoringSubmission,writes:["publication"],extra:["planDigest"],checks:true},
 "merged-publication":{execute:recoverMergedMonitoringPublication,writes:["publication"],extra:["planDigest"],checks:true,result:"published"},
 "published-cleanup":{execute:recoverPublishedMonitoringPending,writes:["pending"],extra:["planDigest"],checks:true,result:"cleared"},
 "confirmed-receipt":{execute:reconcileConfirmedMonitoringReceipt,writes:["reviews"],extra:["mainCommit","reviewId"],receipt:true},
 "missing-receipt":{execute:reconcileMissingMonitoringReceipt,writes:["provider","reviews"],extra:["mainCommit","providerId","reviewId"],receipt:true,lookup:true}
});
const keys=(value,expected)=>value&&Object.keys(value).sort().join(",")===[...expected].sort().join(",");
function approved(mode,target,envelope,entry,repositoryId){
 need(keys(envelope,["schemaVersion","mode","target","approval",...(repositoryId===undefined?[]:["stateRepositoryId"])])&&envelope.schemaVersion===1&&envelope.mode===mode&&envelope.target===target&&(repositoryId===undefined||envelope.stateRepositoryId===repositoryId),"Approval mode or target mismatch");
 const a=envelope.approval;
 need(keys(a,["evidenceDigest","evidenceRef","exclusiveRecoveryConfirmed","snapshotDigest",...(entry.extra??[])])&&a.exclusiveRecoveryConfirmed===true&&hex(a.evidenceDigest)&&hex(a.snapshotDigest)&&typeof a.evidenceRef==="string"&&a.evidenceRef.length>0&&a.evidenceRef.length<=2048&&a.evidenceRef.trim()===a.evidenceRef,"Reviewed recovery approval required");
 for(const key of entry.extra??[]){
  need(key==="mainCommit"?sha(a[key]):key==="reviewId"?typeof a[key]==="string"&&/^monitoring-review:[a-f0-9]{64}$/.test(a[key]):key==="providerId"?uuid(a[key]):hex(a[key]),"Invalid reviewed recovery identity");
 }
 return a;
}
export async function applyMonitoringOperatorRecovery({mode,env={},envelope,fetchImpl=globalThis.fetch,clock=Date.now}={}){
 need(Object.hasOwn(modes,mode),"Unknown operator recovery mode");
 const entry=modes[mode];
 need(env.SOURCE_MONITORING_OPERATOR_APPLY==="true"&&env.SOURCE_MONITORING_ENABLED==="false","Explicit recovery enablement and monitoring suspension required");
 const target=env.SOURCE_MONITORING_OPERATOR_TARGET;
 need(validOperatorTarget(target),"Explicit operator target required");
 const isPrivate=target===PRIVATE_OPERATOR_TARGET;
 if(isPrivate)need(env.SOURCE_MONITORING_PRIVATE_STATE_READY==="true","Reviewed private state readiness required");
 const controls=isPrivate?reviewedPrivateStorageControls(env):null;
 // These shell flags are attestations, not remote proof of exclusivity.
 // The core operations independently verify the exact stopped worker.
 const approval=approved(mode,target,envelope,entry,controls?.repositoryId);
 const readToken=env.SOURCE_MONITORING_OPERATOR_READ_TOKEN;
 const writeToken=isPrivate?env.SOURCE_MONITORING_OPERATOR_STATE_WRITE_TOKEN:env.SOURCE_MONITORING_OPERATOR_WRITE_TOKEN;
 const stateReadToken=isPrivate?env.SOURCE_MONITORING_OPERATOR_STATE_READ_TOKEN:readToken;
 need(tokenOk(readToken)&&tokenOk(writeToken)&&tokenOk(stateReadToken)&&readToken!==writeToken&&(!isPrivate||stateReadToken!==readToken&&stateReadToken!==writeToken)&&typeof fetchImpl==="function"&&typeof clock==="function","Separate operator credentials required");
 const branch=isPrivate?MONITORING_STATE_BRANCH:target;
 let reads=0,writes=0,providerReads=0,privateRequests=0,readBinding,writeBinding;
 if(isPrivate){
  // Bound the two credential-specific transports together. Each inner
  // binding retains its own guarded quota checks. No storage credential
  // enters the calendar/publication or provider reader.
  const boundedTransport=(url,options)=>{
   need(privateRequests<controls.requestLimit&&reads+privateRequests<OPERATOR_INSPECTION_MAX_READS,"Private recovery storage budget exceeded");
   privateRequests++;return fetchImpl(url,options);
  };
  readBinding=createPrivateMonitoringStorage({...controls,credential:stateReadToken,mode:"read",fetchImpl:boundedTransport,clock});
  writeBinding=createPrivateMonitoringStorage({...controls,credential:writeToken,mode:"write",fetchImpl:boundedTransport,clock});
 }
 const storeToken=isPrivate?writeBinding.storage.token:writeToken;
 const charge=()=>{need(reads+privateRequests<OPERATOR_INSPECTION_MAX_READS,"Recovery read budget exceeded");reads++;};
 const readOnly=(url,options)=>{
  need(isMonitoringOperatorReadAllowed(url,isPrivate?null:branch)&&options?.method==="GET"&&options.redirect==="error"&&options.body===undefined&&options.headers?.Authorization==="Bearer "+readToken,"Disallowed recovery evidence request");
  charge();return fetchImpl(url,options);
 };
 const writable=new Set(entry.writes.map(kind=>root+"/contents/source-monitoring-state/"+kind+".json")),attempted=new Set();
 const storageFetch=(url,options)=>{
  need(options?.redirect==="error"&&options.headers?.Authorization==="Bearer "+storeToken,"Disallowed recovery storage request");
  if(options.method==="GET"){
   need(url.startsWith(root+"/contents/source-monitoring-state/")&&isMonitoringOperatorReadAllowed(url,branch)&&options.body===undefined,"Disallowed recovery storage read");
   if(isPrivate)return readBinding.storage.fetchImpl(url,options);
   charge();
   // Read with the separate read credential; only PUT receives write authority.
   return fetchImpl(url,{...options,headers:{...options.headers,Authorization:"Bearer "+readToken}});
  }
  need(options.method==="PUT"&&writable.has(url)&&!attempted.has(url)&&writes<entry.writes.length,"Disallowed recovery journal write");
  const body=JSON.parse(options.body);
  need(keys(body,["branch","sha","message","content"])&&body.branch===branch&&sha(body.sha)&&typeof body.message==="string"&&typeof body.content==="string"&&body.content.length<=700000,"Invalid recovery journal write");
  // Guarded write identity/branch + PUT and up to five guarded readbacks,
  // including a first read-side branch check if needed. Reserve conservatively
  // within the combined storage cap; this is not an atomic quota reservation.
  if(isPrivate)need(!readBinding.counters().halted&&!writeBinding.counters().halted&&privateRequests+14<=controls.requestLimit&&reads+privateRequests+14<=OPERATOR_INSPECTION_MAX_READS,"Private recovery write headroom unavailable");
  attempted.add(url);writes++;
  return isPrivate?writeBinding.storage.fetchImpl(url,options):fetchImpl(url,options);
 };
 let requiredChecks;
 if(entry.checks){
  try{requiredChecks=JSON.parse(env.SOURCE_MONITORING_OPERATOR_REQUIRED_CHECKS_JSON);}catch{throw Error("Missing reviewed required checks");}
  need(Array.isArray(requiredChecks)&&requiredChecks.length>0&&requiredChecks.length<=100&&requiredChecks.every(c=>typeof c==="string"&&c.length>0&&c.length<=200&&c.trim()===c)&&new Set(requiredChecks).size===requiredChecks.length,"Invalid reviewed required checks");
 }
 const options={enabled:true,approval,clock,storage:{token:storeToken,drillBranch:isPrivate?null:branch,fetchImpl:storageFetch},publication:{token:readToken,fetchImpl:readOnly,requiredChecks},workerVerification:{token:readToken,fetchImpl:readOnly}};
 if(entry.receipt){
  const email={token:env.SOURCE_MONITORING_RESEND_TOKEN,sender:env.SOURCE_MONITORING_EMAIL_FROM,recipient:env.SOURCE_MONITORING_EMAIL_TO};
  need(tokenOk(email.token)&&![readToken,writeToken,stateReadToken].includes(email.token)&&typeof email.sender==="string"&&typeof email.recipient==="string","Missing original notification controls");
  options.email=email;
  if(entry.lookup){
   const token=env.SOURCE_MONITORING_OPERATOR_RESEND_LOOKUP_TOKEN;
   need(tokenOk(token)&&token!==email.token&&![readToken,writeToken,stateReadToken].includes(token),"Separate provider lookup credential required");
   options.providerLookup={token,fetchImpl:(url,request)=>{
    need(providerReads===0&&url==="https://api.resend.com/emails/"+approval.providerId&&request?.method==="GET"&&request.redirect==="error"&&request.body===undefined&&request.headers?.Authorization==="Bearer "+token,"Disallowed provider receipt lookup");
    providerReads++;return fetchImpl(url,request);
   }};
  }
 }
 const result=await entry.execute(options);
 need((entry.result?[entry.result]:["reconciled","rebased","held","submitted"]).includes(result?.status),"Unconfirmed recovery result");
 return {mode,target,...(isPrivate?{stateRepositoryId:controls.repositoryId}:{}),githubReads:reads+(readBinding?.counters().reads??0)+(writeBinding?.counters().reads??0),journalWrites:isPrivate?writeBinding.counters().writes:writes,providerReads,result};
}
