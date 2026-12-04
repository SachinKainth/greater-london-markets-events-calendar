/** @jest-environment node */
import { readEvidenceDatabase } from "../scripts/evidence/database.js";
import { readAtomicReviews } from "../scripts/evidence/atomicReview.js";
import { readAttributionReviews } from "../scripts/evidence/factAttribution.js";
import { fieldProvenance } from "../scripts/evidence/fieldProvenance.js";
import { effectiveFactValidation } from "../scripts/evidence/effectiveFactValidation.js";
import { archivedSourceRegistry,readSourceRoleReviews } from "../scripts/evidence/sourceRegistry.js";
import { closeoutProgress,closeoutQueue } from "../scripts/evidence/closeoutProgress.js";
const root=process.cwd(),db=readEvidenceDatabase(root),reviews=readAtomicReviews(root),attribution=readAttributionReviews(root);
test("closeout report measures dispositions separately from unresolved factual review",()=>{
 const rows=fieldProvenance(db,reviews,attribution),facts=effectiveFactValidation(db,reviews,attribution);
 const registry=archivedSourceRegistry(db,readSourceRoleReviews(root));
 const s=closeoutProgress(db,rows,facts,registry),q=closeoutQueue(rows);
 expect(s.fieldDisposition.total).toBe(4859);
 expect(s.fieldDisposition.accounted).toBe(4859);
 expect(s.heldFieldDisposition).toEqual({total:114,withHistoricalClaims:114,missing:0});
 expect(s.atomicComparison.remainingAttributionQueue).toBe(0);
 expect(s.historicalSourceRegistry.reviewedObservationRoles).toBe(932);
 expect(s.narrativeReview.needsNarrativeReview).toBe(0);
 expect(s.reviewQueue.slots).toBe(q.length);
 expect(s.reviewQueue.byPriority.reduce((n,r)=>n+r.slots,0)).toBe(q.length);
 expect(new Set(q.map(r=>JSON.stringify([r.productionId,r.kind,r.date,r.field]))).size).toBe(q.length);
 expect(q.filter(r=>r.priority==="material-selected-review").every(r=>r.status==="selected")).toBe(true);
 expect(s.freshVerificationPerformed).toBe(false);expect(s.fullClaimLevelCompletion).toBe(false);
 console.log("EVIDENCE_CLOSEOUT_CHECKPOINT "+JSON.stringify(s));
});
