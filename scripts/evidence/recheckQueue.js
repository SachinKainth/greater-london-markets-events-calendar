// Keep archival provenance gaps visible; a new corroboration is not a conflict resolution.
import {closeoutQueue} from "./closeoutProgress.js";
const key=r=>JSON.stringify([r.productionId,r.date,r.field]);
const group=rows=>{
 const m=new Map();
 for(const row of rows){
  if(!m.has(row.productionId))m.set(row.productionId,[]);
  m.get(row.productionId).push(row);
 }
 return [...m.entries()].map(([productionId,rs])=>({productionId,slots:rs.length,fields:[...new Set(rs.map(r=>r.field))].sort(),sourceIds:[...new Set(rs.flatMap(r=>r.sourceIds))].sort()})).sort((a,b)=>b.slots-a.slots||a.productionId.localeCompare(b.productionId));
};
export function targetedReviewQueue(rows,result){
 const rechecked=new Map(result.slots.map(s=>[key(s),s]));
 return closeoutQueue(rows).filter(r=>r.priority==="material-selected-review").map(r=>{
  const s=r.kind==="occurrence"?rechecked.get(key(r)):undefined;
  const corroborated=s?.rechecks.some(c=>c.status==="corroborates-selected")??false;
  const newConflict=s?.rechecks.some(c=>c.status==="conflicting-selected-review")??false;
  const hasConflict=r.reviewReasons.some(x=>["event-field-conflict-lead","multiple-selected-representations","mixed-review","decision-claim-missing"].includes(x));
  return {...r,recheckStatus:newConflict?"current-source-conflict-review-required":corroborated?(hasConflict?"corroborated-conflict-review-still-required":"corroborated-provenance-gap"):"not-yet-corroborated",recheckClaimIds:s?.rechecks.map(c=>c.claimId)??[]};
 });
}
export function targetedQueueSummary(queue){
 const done=queue.filter(r=>r.recheckStatus==="corroborated-provenance-gap"),pending=queue.filter(r=>r.recheckStatus!=="corroborated-provenance-gap");
 return {originalPrioritySlots:queue.length,originalPriorityEvents:group(queue).length,corroboratedProvenanceGapSlots:done.length,remainingPrioritySlots:pending.length,remainingPriorityEvents:group(pending).length,corroboratedButConflictReviewRequired:pending.filter(r=>r.recheckStatus==="corroborated-conflict-review-still-required").length,currentSourceConflictReviewRequired:pending.filter(r=>r.recheckStatus==="current-source-conflict-review-required").length,remainingByEvent:group(pending),historicalQueueChanged:false,productionChanged:false};
}
