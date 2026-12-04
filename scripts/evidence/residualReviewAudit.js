// Preserve historical review queues; expose every residual field without inventing a verification.
import {closeoutQueue} from "./closeoutProgress.js";
const key=r=>JSON.stringify([r.kind,r.productionId,r.date,r.field]);
const tally=(rs,fn)=>rs.reduce((m,r)=>{const k=fn(r);m[k]=(m[k]??0)+1;return m;},{});
export function residualReviewAudit(rows){
 const originals=new Map(rows.map(r=>[key(r),r]));
 if(originals.size!==rows.length)throw Error("Duplicate field identity");
 const queue=closeoutQueue(rows);
 const residual=queue.filter(r=>["other-provenance-review","conflict-review"].includes(r.priority)).map(r=>{
  const original=originals.get(key(r));
  if(!original)throw Error("Missing residual field "+key(r));
  return {...r,claimIds:original.claimIds,missingClaimIds:original.missingClaimIds,
   references:original.references,conflictLeads:original.atomicFieldLeads.filter(f=>["source-conflict","difference"].includes(f.status)),
   disposition:"review-required",freshVerificationPerformed:false,productionChanged:false};
 });
 const unknownOrHeld=queue.filter(r=>r.priority==="unresolved-or-held");
 const grouped=Object.entries(tally(residual,r=>r.productionId)).map(([productionId,slots])=>({
  productionId,slots,fields:[...new Set(residual.filter(r=>r.productionId===productionId).map(r=>r.field))].sort()
 })).sort((a,b)=>b.slots-a.slots||a.productionId.localeCompare(b.productionId));
 return {summary:{totalFields:rows.length,reviewQueue:queue.length,residualSlots:residual.length,byPriority:tally(residual,r=>r.priority),
  byField:tally(residual,r=>r.field),byStatus:tally(residual,r=>r.status),byReason:tally(residual.flatMap(r=>r.reviewReasons),x=>x),
  byEvent:grouped,unresolvedOrHeldSlots:unknownOrHeld.length,unresolvedOrHeldByField:tally(unknownOrHeld,r=>r.field),
  unresolvedOrHeldByStatus:tally(unknownOrHeld,r=>r.status),fullClaimLevelCompletion:false,freshVerificationPerformed:false,productionChanged:false},residual,unknownOrHeld};
}
