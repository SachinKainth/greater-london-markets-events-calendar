/** @jest-environment node */
import {readEvidenceDatabase} from "../scripts/evidence/database.js";
import {readAtomicReviews} from "../scripts/evidence/atomicReview.js";
import {readAttributionReviews} from "../scripts/evidence/factAttribution.js";
import {fieldProvenance} from "../scripts/evidence/fieldProvenance.js";
import {readRechecks,recheckCoverage} from "../scripts/evidence/rechecks.js";
import {targetedReviewQueue,targetedQueueSummary} from "../scripts/evidence/recheckQueue.js";
const root=process.cwd(),db=readEvidenceDatabase(root);
test("event-level priority queue recognises corroboration without discarding conflict leads",()=>{
 const rows=fieldProvenance(db,readAtomicReviews(root),readAttributionReviews(root)),queue=targetedReviewQueue(rows,recheckCoverage(db,rows,readRechecks(root))),s=targetedQueueSummary(queue);
 console.log("NORMAL_SCOPE_DIAGNOSTIC "+JSON.stringify(queue.filter(r=>r.kind==="normal-rule").map(r=>({productionId:r.productionId,field:r.field,status:r.recheckStatus,scopeReviewId:r.scopeReviewId,reviewReasons:r.reviewReasons,decisionIds:r.decisionIds}))));
 expect(s.originalPrioritySlots).toBe(505);expect(s.originalPriorityEvents).toBe(67);
 expect(s.corroboratedProvenanceGapSlots+s.remainingPrioritySlots).toBe(s.originalPrioritySlots);
 expect(s.remainingByEvent.reduce((n,x)=>n+x.slots,0)).toBe(s.remainingPrioritySlots);
 expect(queue.filter(r=>r.recheckStatus==="corroborated-provenance-gap").every(r=>!r.reviewReasons.includes("event-field-conflict-lead"))).toBe(true);
 expect(queue.filter(r=>r.productionId==="hallPlaceFarmers").every(r=>r.recheckStatus!=="not-yet-corroborated")).toBe(true);
 const kew=queue.filter(r=>r.productionId==="kewOrchids");
 expect(kew).toHaveLength(32);
 expect(kew.every(r=>r.scopeReviewId==="scope-review:kew-orchids:2026-12-04:non-monday-hours"&&r.recheckStatus==="corroborated-conflict-scope-reviewed")).toBe(true);
 expect(s.scopedConflictReviewsCompleted).toBe(144);
 expect(s.corroboratedProvenanceGapSlots).toBe(490);
 expect(s.remainingPrioritySlots).toBe(15);
 expect(s.corroboratedButConflictReviewRequired).toBe(0);
 const checked=queue.filter(r=>["collectFair","dulwichBeerCiderFestival","hydeParkWinterWonderland","peckhamSalvageYard","vipRecordRussellSquare","motorsportExpoCarCulture"].includes(r.productionId));
 expect(checked).toHaveLength(16);
 expect(checked.every(r=>["corroborated-provenance-gap","corroborated-conflict-scope-reviewed"].includes(r.recheckStatus))).toBe(true);
 expect(s.currentSourceConflictReviewRequired).toBe(15);
 expect(queue.filter(r=>r.recheckStatus==="not-yet-corroborated")).toHaveLength(0);
 const normal=queue.filter(r=>r.kind==="normal-rule");
 expect(normal).toHaveLength(20);
 expect(normal.every(r=>r.recheckStatus!=="not-yet-corroborated")).toBe(true);
 expect(normal.filter(r=>r.recheckStatus==="corroborated-conflict-scope-reviewed")).toHaveLength(13);
 expect(normal.filter(r=>r.recheckStatus==="current-source-conflict-review-required")).toHaveLength(7);
 const badNormal=recheckCoverage(db,rows,readRechecks(root));
 badNormal.scopeReviews.find(r=>r.kind==="normal-rule").dates=["2027-01-02"];
 expect(()=>targetedReviewQueue(rows,badNormal)).toThrow("Invalid normal-rule scope review");
 const badNormalFact=recheckCoverage(db,rows,readRechecks(root));
 badNormalFact.scopeReviews.find(r=>r.kind==="normal-rule").factIds.push("unknown-normal-fact");
 expect(()=>targetedReviewQueue(rows,badNormalFact)).toThrow("Unknown conflict fact");
 const newlyReviewed=queue.filter(r=>r.recheckStatus==="corroborated-conflict-scope-reviewed"&&!["kewOrchids","treasureHouseFair","goldsmithsFair","southbankWinterLight"].includes(r.productionId));
 expect(newlyReviewed).toHaveLength(76);
 expect(queue.filter(r=>r.recheckStatus==="current-source-conflict-review-required").every(r=>r.scopeReviewId===null)).toBe(true);
 const adjudicated=queue.filter(r=>["treasureHouseFair","goldsmithsFair","southbankWinterLight"].includes(r.productionId));
 expect(adjudicated).toHaveLength(36);
 expect(adjudicated.every(r=>r.recheckStatus==="corroborated-conflict-scope-reviewed")).toBe(true);
 const invalidObservation=recheckCoverage(db,rows,readRechecks(root));
 invalidObservation.scopeReviews.find(r=>r.disposition==="selected-scope-supported").observationIds.push("missing-observation");
 expect(()=>targetedReviewQueue(rows,invalidObservation)).toThrow("Missing scope review observation");
 expect(queue.filter(r=>r.productionId==="mcmLondonComicCon"&&r.date.startsWith("2027-10")).every(r=>r.recheckStatus==="current-source-conflict-review-required")).toBe(true);
 const invalid=recheckCoverage(db,rows,readRechecks(root));
 invalid.scopeReviews[0].factIds.push("nonexistent-fact");
 expect(()=>targetedReviewQueue(rows,invalid)).toThrow("Unknown conflict fact");
 expect(s.historicalQueueChanged).toBe(false);expect(s.productionChanged).toBe(false);
 const conflictSlots=queue.filter(r=>["corroborated-conflict-review-still-required","current-source-conflict-review-required"].includes(r.recheckStatus));
 const byId=new Map();
 for(const row of conflictSlots){
  const original=rows.find(r=>r.kind===row.kind&&r.productionId===row.productionId&&r.date===row.date&&r.field===row.field);
  for(const f of original.atomicFieldLeads.filter(f=>["source-conflict","difference"].includes(f.status))){
   const k=JSON.stringify([row.productionId,row.field,f.factId]);
   if(!byId.has(k))byId.set(k,{productionId:row.productionId,field:row.field,...f,affectedDates:[]});
   byId.get(k).affectedDates.push(row.date);
  }
 }
 const pending=queue.filter(r=>!["corroborated-provenance-gap","corroborated-conflict-scope-reviewed"].includes(r.recheckStatus));
 console.log("TARGETED_PENDING_FIELDS_CHECKPOINT "+JSON.stringify(pending.map(r=>({kind:r.kind,productionId:r.productionId,date:r.date,field:r.field,decisionIds:r.decisionIds,sourceIds:r.sourceIds,recheckStatus:r.recheckStatus}))));
 console.log("TARGETED_CONFLICT_FACT_CHECKPOINT "+JSON.stringify([...byId.values()]));
 console.log("TARGETED_QUEUE_CHECKPOINT "+JSON.stringify({...s,remainingByEvent:s.remainingByEvent.map(({productionId,slots,fields})=>({productionId,slots,fields}))}));
});
