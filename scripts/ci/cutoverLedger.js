// Durable cutover state contract. Pure transitions; persistence must provide
// compare-and-swap against the exact prior revision and a single release writer.
import {CUTOVER} from "./cutoverPlan.js";
const terminal = new Set(["succeeded","premerge-failed","rolled-back","rollback-failed","blocked"]);
const sha = v => typeof v==="string" && /^[a-f0-9]{40}$/.test(v);
const pr = v => Number.isSafeInteger(v)&&v>0;
const run = v => typeof v==="string"&&/^[1-9][0-9]*$/.test(v);
function require(condition,message){if(!condition)throw new Error(message);}
export function newLedger(){
 return {schemaVersion:1,release:"calendar-"+CUTOVER.targetYear,revision:0,state:"planned",
  baselineSha:null,baselineEvidence:null,activationPr:null,activationHead:null,activationSha:null,rollbackPr:null,rollbackHead:null,rollbackSha:null,
  lastRun:null,notification:"pending",history:[]};
}
export function isTerminal(ledger){return terminal.has(ledger.state);}
export function nextLedger(ledger,event,expectedRevision){
 require(ledger?.schemaVersion===1&&ledger.release==="calendar-"+CUTOVER.targetYear,"Wrong release ledger");
 require(Number.isSafeInteger(ledger.revision)&&ledger.revision>=0&&ledger.revision===expectedRevision,"Stale ledger revision");
 require(Array.isArray(ledger.history)&&ledger.history.length===ledger.revision,"Invalid ledger history");
 require(run(event?.runId),"Invalid workflow run identity");
 const at=new Date(event.at);
 require(typeof event.at==="string"&&Number.isFinite(at.getTime())&&at.toISOString()===event.at,"Invalid event timestamp");
 require(!ledger.history.length||at.getTime()>=Date.parse(ledger.history.at(-1).at),"Out-of-order ledger event");
 const next={...ledger,revision:ledger.revision+1,lastRun:event.runId};
 // Only notification state may change after terminal outcome. A retry cannot
 // launch another activation, including after successful rollback.
 if(event.type==="notification-sent"||event.type==="notification-failed"){
  require(isTerminal(ledger),"No terminal outcome to notify");
  require(ledger.notification!=="sent","Terminal notification already sent");
  next.notification=event.type==="notification-sent"?"sent":"failed";
 }else{
  require(!isTerminal(ledger),"Cutover is terminal; explicit operator recovery required");
  switch(event.type){
   case "baseline-verified":
    require(ledger.state==="planned"&&sha(event.sha),"Invalid baseline");
    next.baselineSha=event.sha;
    if(event.evidence!==undefined){
     require(Array.isArray(event.evidence)&&event.evidence.length===2&&["production","privacy"].every(kind=>event.evidence.filter(e=>e.kind===kind).length===1),"Invalid baseline evidence");
     next.baselineEvidence=event.evidence.map(e=>{
      require(pr(e.runId)&&pr(e.runAttempt)&&pr(e.artifactId)&&e.workflowSha===event.sha&&/^sha256:[a-f0-9]{64}$/.test(e.digest??""),"Invalid baseline artifact identity");
      return {kind:e.kind,runId:e.runId,runAttempt:e.runAttempt,artifactId:e.artifactId,workflowSha:e.workflowSha,digest:e.digest};
     });
    }
    next.state="baseline-verified";break;
   case "activation-pr-opened":
    require(ledger.state==="baseline-verified"&&pr(event.pr),"Invalid activation PR");
    next.activationPr=event.pr;if(event.headSha!==undefined){require(sha(event.headSha)&&event.headSha!==ledger.baselineSha,"Invalid activation head");next.activationHead=event.headSha;}next.state="activation-pr-open";break;
   case "activation-merged":
    require(ledger.state==="activation-pr-open"&&event.pr===ledger.activationPr&&sha(event.sha)&&event.sha!==ledger.baselineSha,"Invalid activation merge identity");
    next.activationSha=event.sha;next.state="activation-merged";break;
   case "activation-verified":
    require(ledger.state==="activation-merged"&&event.sha===ledger.activationSha,"Invalid activation evidence identity");
    next.state="succeeded";break;
   case "premerge-failed":
    require(["planned","baseline-verified","activation-pr-open"].includes(ledger.state),"Activation already merged");
    next.state="premerge-failed";break;
   case "rollback-pr-opened":
    require(ledger.state==="activation-merged"&&pr(event.pr)&&event.pr!==ledger.activationPr,"Invalid rollback PR");
    next.rollbackPr=event.pr;if(event.headSha!==undefined){require(sha(event.headSha)&&event.headSha!==ledger.activationSha,"Invalid rollback head");next.rollbackHead=event.headSha;}next.state="rollback-pr-open";break;
   case "rollback-merged":
    require(ledger.state==="rollback-pr-open"&&event.pr===ledger.rollbackPr&&sha(event.sha)&&event.sha!==ledger.activationSha&&event.sha!==ledger.baselineSha,"Invalid rollback merge identity");
    next.rollbackSha=event.sha;next.state="rollback-merged";break;
   case "rollback-verified":
    require(ledger.state==="rollback-merged"&&event.sha===ledger.rollbackSha,"Invalid rollback evidence identity");
    next.state="rolled-back";break;
   case "rollback-failed":
    require(["activation-merged","rollback-pr-open","rollback-merged"].includes(ledger.state),"No activation to recover");
    next.state="rollback-failed";break;
   case "blocked":
    next.state="blocked";break;
   default: throw new Error("Unknown cutover event");
  }
 }
 // Allowlisted fields only. Never persist arbitrary event bodies, tokens or email addresses.
 const entry={revision:next.revision,at:event.at,runId:event.runId,type:event.type,state:next.state};
 // Retain only identities needed to replay the state, not arbitrary payloads.
 switch(event.type){
  case "baseline-verified":
   entry.sha=next.baselineSha;entry.evidence=next.baselineEvidence;break;
  case "activation-pr-opened":
   entry.pr=next.activationPr;entry.headSha=next.activationHead;break;
  case "activation-merged":
   entry.pr=next.activationPr;entry.sha=next.activationSha;break;
  case "activation-verified":
   entry.sha=next.activationSha;break;
  case "rollback-pr-opened":
   entry.pr=next.rollbackPr;entry.headSha=next.rollbackHead;break;
  case "rollback-merged":
   entry.pr=next.rollbackPr;entry.sha=next.rollbackSha;break;
  case "rollback-verified":
   entry.sha=next.rollbackSha;break;
 }
 next.history=[...ledger.history,entry];
 return next;
}
