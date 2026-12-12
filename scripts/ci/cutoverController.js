// One persisted transition per invocation. Trusted adapters must authenticate
// evidence, reconcile uncertain writes, and serialize the single release writer.
// No schedule or live adapter is enabled by this module.
import {CUTOVER,planCutover} from "./cutoverPlan.js";
import {nextLedger,isTerminal} from "./cutoverLedger.js";
import {planRecovery,assessRollback} from "./cutoverRecovery.js";
const oldGate={enabled:false,snapshotSha256:null},newGate={enabled:true,snapshotSha256:CUTOVER.snapshot};
const hosts=["github-pages","cloudflare-production"];
const sha=v=>typeof v==="string"&&/^[a-f0-9]{40}$/.test(v);
const gate=(a,b)=>a?.enabled===b.enabled&&a?.snapshotSha256===b.snapshotSha256;
const need=(ok,msg)=>{if(!ok)throw new Error(msg);};
const verified=(v,commit,year,postcode)=>hosts.every(h=>v?.hosts?.[h]?.status==="passed"&&v.hosts[h].sha===commit&&v.hosts[h].year===year&&gate(v.hosts[h].postcode,postcode))&&v?.privacy?.status==="passed"&&v.privacy.sha===commit;
const matches=(current,commit,year,postcode)=>current?.sha===commit&&current.year===year&&gate(current.postcode,postcode);
function baseline(l){
 need(sha(l.baselineSha)&&Array.isArray(l.baselineEvidence)&&l.baselineEvidence.length===2&&["production","privacy"].every(kind=>l.baselineEvidence.filter(e=>e.kind===kind&&e.workflowSha===l.baselineSha&&/^sha256:[a-f0-9]{64}$/.test(e.digest??"")).length===1),"Missing durable verified baseline");
 return {sha:l.baselineSha,year:CUTOVER.previousYear,postcode:oldGate,hosts:Object.fromEntries(hosts.map(h=>[h,{status:"passed",sha:l.baselineSha,year:CUTOVER.previousYear,postcode:oldGate}])),privacy:{status:"passed",sha:l.baselineSha}};
}
export async function runCutoverStep({store,ops,runId,clock=Date.now,armed=false,graceMs=30*60*1000,rollbackGraceMs=45*60*1000}){
 need(armed===true,"Cutover is not armed");
 need(typeof runId==="string"&&/^[1-9][0-9]*$/.test(runId),"Missing run identity");
 need(Number.isSafeInteger(graceMs)&&graceMs>0&&Number.isSafeInteger(rollbackGraceMs)&&rollbackGraceMs>0,"Invalid recovery window");
 const {ledger:l,blobSha}=await store.read();
 const now=()=>new Date(clock());
 const advance=async(type,fields={})=>{
  const next=await store.advance({expectedBlobSha:blobSha,expectedRevision:l.revision,event:{type,at:now().toISOString(),runId,...fields},transition:nextLedger});
  return {status:"advanced",state:next.ledger.state,revision:next.ledger.revision};
 };
 const wait=reason=>({status:"waiting",state:l.state,reason});
 const expired=()=>clock()>=Date.parse(CUTOVER.end);
 const elapsed=(type,ms)=>{const e=l.history.findLast(x=>x.type===type);need(e&&Number.isFinite(Date.parse(e.at)),"Missing transition timestamp");return clock()>=Date.parse(e.at)+ms;};
 if(isTerminal(l))return {status:"terminal",state:l.state,notification:l.notification};
 if(l.state==="planned"){
  if(clock()<Date.parse(CUTOVER.start))return wait("before-approved-window");
  if(expired())return advance("premerge-failed");
  const c=await ops.current();
  const p=planCutover({now:now(),baseSha:c.sha,year:c.year,postcode:c.postcode,lock:c.lock,data:c.data});
  if(p.status!=="ready")return advance("blocked");
  const proof=await ops.verifyProduction({sha:c.sha,year:c.year,enabled:false});
  if(!verified(proof,c.sha,c.year,oldGate))return advance("premerge-failed");
  if(expired())return advance("premerge-failed");
  return advance("baseline-verified",{sha:c.sha,evidence:proof.evidence});
 }
 if(l.state==="baseline-verified"){
  baseline(l);
  if(expired()){
   // A crash may have left a branch or PR before ledger persistence.
   need(await ops.expireActivation(l)===true,"Uncertain activation expiry; reconcile before terminal outcome");
   return advance("premerge-failed");
  }
  const c=await ops.current();
  if(!matches(c,l.baselineSha,CUTOVER.previousYear,oldGate))return advance("blocked");
  const p=await ops.open({mode:"activate",baseSha:l.baselineSha,ledger:l});
  return advance("activation-pr-opened",{pr:p.prNumber,headSha:p.headSha});
 }
 if(l.state==="activation-pr-open"||l.state==="rollback-pr-open"){
  baseline(l);
  const activate=l.state==="activation-pr-open",mode=activate?"activate":"rollback";
  const prNumber=activate?l.activationPr:l.rollbackPr,headSha=activate?l.activationHead:l.rollbackHead,baseSha=activate?l.baselineSha:l.activationSha;
  need(sha(headSha)&&sha(baseSha)&&Number.isSafeInteger(prNumber),"Missing recorded PR identity");
  const intent={mode,baseSha,headSha,prNumber,ledger:l};
  // Inspect before deciding whether to retry or expire. A lost merge response
  // must never be interpreted as a pre-merge failure.
  const p=await ops.inspect(intent);
  need(p?.headSha===headSha,"Unexpected recorded PR head");
  if(p.status==="merged"){
   need(sha(p.sha)&&p.parentSha===baseSha,"Uncertain merged commit identity");
   return advance(activate?"activation-merged":"rollback-merged",{pr:prNumber,sha:p.sha});
  }
  if(p.status==="closed")return advance(activate?"premerge-failed":"rollback-failed");
  need(p.status==="open","Uncertain recorded PR status");
  const deadline=()=>activate?expired():elapsed("rollback-pr-opened",rollbackGraceMs);
  const fail=async()=>{need(await ops.closeUnmerged(intent)===true,"Uncertain PR closure; reconcile before terminal outcome");return advance(activate?"premerge-failed":"rollback-failed");};
  if(deadline())return fail();
  const candidate=await ops.verifyCandidate(intent);
  if(candidate?.status==="failed"||deadline())return fail();
  if(candidate?.status==="pending")return wait("candidate-verification-pending");
  need(candidate?.status==="ready","Uncertain candidate verification");
  const merged=await ops.merge({...intent,preview:candidate.preview});
  need(merged.prNumber===prNumber&&sha(merged.sha),"Uncertain merge response");
  return advance(activate?"activation-merged":"rollback-merged",{pr:prNumber,sha:merged.sha});
 }
 if(l.state==="activation-merged"){
  const b=baseline(l),c=await ops.current();
  if(!matches(c,l.activationSha,CUTOVER.targetYear,newGate))return advance("blocked");
  const v=await ops.verifyProduction({sha:l.activationSha,year:CUTOVER.targetYear,enabled:true});
  const decision=planRecovery({baseline:b,activation:{sha:l.activationSha,baselineSha:l.baselineSha,year:CUTOVER.targetYear,postcode:newGate},current:await ops.current(),verification:v?.hosts,privacy:v?.privacy,deadlineReached:elapsed("activation-merged",graceMs)});
  if(decision.status==="retain")return advance("activation-verified",{sha:l.activationSha});
  if(decision.status==="wait")return wait(decision.reason);
  if(decision.status==="blocked")return advance("blocked");
  need(decision.status==="rollback","Unexpected recovery decision");
  const p=await ops.open({mode:"rollback",baseSha:l.activationSha,ledger:l});
  return advance("rollback-pr-opened",{pr:p.prNumber,headSha:p.headSha});
 }
 if(l.state==="rollback-merged"){
  const c=await ops.current();
  if(!matches(c,l.rollbackSha,CUTOVER.previousYear,oldGate))return advance("rollback-failed");
  const v=await ops.verifyProduction({sha:l.rollbackSha,year:CUTOVER.previousYear,enabled:false});
  const result=assessRollback({rollback:{sha:l.rollbackSha},current:await ops.current(),verification:v?.hosts,privacy:v?.privacy});
  if(result.status==="restored")return advance("rollback-verified",{sha:l.rollbackSha});
  if(elapsed("rollback-merged",rollbackGraceMs))return advance("rollback-failed");
  return wait(result.reason);
 }
 throw new Error("Unknown release state; operator reconciliation required");
}
