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
 const originals=new Map(rows.filter(r=>["occurrence","normal-rule"].includes(r.kind)).map(r=>[key(r),r]));
 const reviewed=new Map();
 const reviewIds=new Set();
 for(const review of result.scopeReviews??[]){
  const excluded=review.disposition==="conflict-outside-reviewed-scope";
  const supported=review.disposition==="selected-scope-supported";
  const normal=review.kind==="normal-rule";
  if((review.kind!==undefined&&!normal)||(normal&&(!supported||review.dates!==undefined||review.excludedDates!==undefined)))throw new Error("Invalid normal-rule scope review "+review.id);
  const dates=normal?[null]:review.dates;
  if(reviewIds.has(review.id)||(!excluded&&!supported)||!review.note||!dates?.length||!review.factIds?.length|| (excluded&&!review.excludedDates?.length) || (supported&&(!review.residual||!review.corroboratingClaimIds?.length||!review.observationIds?.length)))throw new Error("Invalid scope review "+review.id);
  if(supported&&!review.observationIds.every(id=>result.observations.some(o=>o.id===id&&o.outcome==="retrieved-page-text")))throw new Error("Missing scope review observation "+review.id);
  reviewIds.add(review.id);
  for(const date of review.excludedDates??[]){
   const k=key({...review,date});
   if(review.dates.includes(date)||!rechecked.get(k)?.rechecks.some(c=>c.claimId===review.excludedScopeClaimId&&c.status==="still-unknown"))throw new Error("Unpreserved excluded scope "+review.id+" "+date);
  }
  for(const date of dates){
   const k=key({...review,date}),row=originals.get(k),s=rechecked.get(k);
   if(!row||row.kind!==(normal?"normal-rule":"occurrence")||!s?.rechecks.some(c=>(review.corroboratingClaimIds??[review.corroboratingClaimId]).includes(c.claimId)&&c.status==="corroborates-selected"))throw new Error("Missing scoped corroboration "+review.id+" "+date);
   const leads=(row.atomicFieldLeads??[]).filter(f=>["source-conflict","difference"].includes(f.status));
   if(!review.factIds.every(id=>leads.some(f=>f.factId===id)))throw new Error("Unknown conflict fact in scope review "+review.id+" "+date);
   if(leads.every(f=>review.factIds.includes(f.factId)))reviewed.set(k,review.id);
  }
 }
 return closeoutQueue(rows).filter(r=>r.priority==="material-selected-review").map(r=>{
  const s=rechecked.get(key(r));
  const corroborated=s?.rechecks.some(c=>c.status==="corroborates-selected")??false;
  const newConflict=s?.rechecks.some(c=>c.status==="conflicting-selected-review")??false;
  const hasConflict=r.reviewReasons.some(x=>["event-field-conflict-lead","multiple-selected-representations","mixed-review","decision-claim-missing"].includes(x));
  const scopeReviewId=reviewed.get(key(r));
  const scoped=scopeReviewId&&!r.reviewReasons.some(x=>["mixed-review","decision-claim-missing"].includes(x)||(x==="multiple-selected-representations"&&!result.validatedRepresentationReviewIds?.includes(scopeReviewId)));
  return {...r,scopeReviewId:scopeReviewId??null,recheckStatus:newConflict?"current-source-conflict-review-required":corroborated?(scoped?"corroborated-conflict-scope-reviewed":hasConflict?"corroborated-conflict-review-still-required":"corroborated-provenance-gap"):"not-yet-corroborated",recheckClaimIds:s?.rechecks.map(c=>c.claimId)??[]};
 });
}
export function targetedQueueSummary(queue){
 const completed=r=>["corroborated-provenance-gap","corroborated-conflict-scope-reviewed"].includes(r.recheckStatus);
 const done=queue.filter(completed),pending=queue.filter(r=>!completed(r));
 return {originalPrioritySlots:queue.length,originalPriorityEvents:group(queue).length,corroboratedProvenanceGapSlots:done.length,scopedConflictReviewsCompleted:done.filter(r=>r.recheckStatus==="corroborated-conflict-scope-reviewed").length,remainingPrioritySlots:pending.length,remainingPriorityEvents:group(pending).length,corroboratedButConflictReviewRequired:pending.filter(r=>r.recheckStatus==="corroborated-conflict-review-still-required").length,currentSourceConflictReviewRequired:pending.filter(r=>r.recheckStatus==="current-source-conflict-review-required").length,remainingByEvent:group(pending),historicalQueueChanged:false,productionChanged:false};
}
