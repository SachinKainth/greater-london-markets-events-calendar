/** @jest-environment node */
import {readEvidenceDatabase} from "../scripts/evidence/database.js";
import {readAtomicReviews} from "../scripts/evidence/atomicReview.js";
import {readAttributionReviews} from "../scripts/evidence/factAttribution.js";
import {fieldProvenance} from "../scripts/evidence/fieldProvenance.js";
import {residualReviewAudit} from "../scripts/evidence/residualReviewAudit.js";
const root=process.cwd(),db=readEvidenceDatabase(root),rows=fieldProvenance(db,readAtomicReviews(root),readAttributionReviews(root));
test("residual review report accounts for every lower-priority queue field without upgrading evidence",()=>{
 const report=residualReviewAudit(rows),s=report.summary;
 expect(s.totalFields).toBe(4859);
 expect(s.reviewQueue).toBe(2450);
 expect(s.residualSlots).toBe(120);
 expect(s.byPriority).toEqual({"other-provenance-review":100,"conflict-review":20});
 expect(s.unresolvedOrHeldSlots).toBe(1825);
 expect(s.byEvent.reduce((n,e)=>n+e.slots,0)).toBe(120);
 expect(report.residual.every(r=>r.disposition==="review-required"&&!r.productionChanged&&!r.freshVerificationPerformed)).toBe(true);
 expect(report.residual.every(r=>r.decisionIds.length>0)).toBe(true);
 expect(s.fullClaimLevelCompletion).toBe(false);
 expect(()=>residualReviewAudit([...rows,rows[0]])).toThrow("Duplicate field identity");
 console.log("RESIDUAL_REVIEW_SUMMARY "+JSON.stringify(s));
 for(const r of report.residual)console.log("RESIDUAL_REVIEW_SLOT "+JSON.stringify({kind:r.kind,productionId:r.productionId,date:r.date,field:r.field,status:r.status,priority:r.priority,reviewReasons:r.reviewReasons,decisionIds:r.decisionIds,sourceIds:r.sourceIds,conflictLeads:r.conflictLeads.map(f=>({factId:f.factId,value:f.value,scope:f.scope,sourceId:f.sourceId}))}));
});
