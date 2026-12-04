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
 expect(s.originalPrioritySlots).toBe(505);expect(s.originalPriorityEvents).toBe(67);
 expect(s.corroboratedProvenanceGapSlots+s.remainingPrioritySlots).toBe(s.originalPrioritySlots);
 expect(s.remainingByEvent.reduce((n,x)=>n+x.slots,0)).toBe(s.remainingPrioritySlots);
 expect(queue.filter(r=>r.recheckStatus==="corroborated-provenance-gap").every(r=>!r.reviewReasons.includes("event-field-conflict-lead"))).toBe(true);
 expect(queue.filter(r=>r.productionId==="hallPlaceFarmers").every(r=>r.recheckStatus!=="not-yet-corroborated")).toBe(true);
 const kew=queue.filter(r=>r.productionId==="kewOrchids");
 expect(kew).toHaveLength(32);
 expect(kew.every(r=>r.scopeReviewId==="scope-review:kew-orchids:2026-12-04:non-monday-hours"&&r.recheckStatus==="corroborated-conflict-scope-reviewed")).toBe(true);
 expect(s.scopedConflictReviewsCompleted).toBe(32);
 expect(queue.filter(r=>r.productionId==="mcmLondonComicCon"&&r.date.startsWith("2027-10")).every(r=>r.recheckStatus==="current-source-conflict-review-required")).toBe(true);
 const invalid=recheckCoverage(db,rows,readRechecks(root));
 invalid.scopeReviews[0].factIds.push("nonexistent-fact");
 expect(()=>targetedReviewQueue(rows,invalid)).toThrow("Unknown conflict fact");
 expect(s.historicalQueueChanged).toBe(false);expect(s.productionChanged).toBe(false);
 console.log("TARGETED_QUEUE_CHECKPOINT "+JSON.stringify({...s,remainingByEvent:s.remainingByEvent.map(({productionId,slots,fields})=>({productionId,slots,fields}))}));
});
