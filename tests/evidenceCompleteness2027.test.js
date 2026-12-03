/** @jest-environment node */
import { readEvidenceDatabase } from "../scripts/evidence/database.js";
import { completenessAudit, fieldCoverage, exportAudit, legacyReferenceReview } from "../scripts/evidence/completeness.js";
const db=readEvidenceDatabase(process.cwd());
test("all frozen identities and all date and rule dispositions are accounted for",()=>{
 const a=completenessAudit(db);
 expect(a.identities).toEqual({production:{total:328,accounted:328},candidate:{total:324,accounted:324}});
 expect(a.dateDispositions).toEqual({selected:600,unknown:0,held:22,"mixed-review":0,missing:0});
 expect(a.recurrenceDispositions).toEqual({selected:160,unknown:0,held:1,"mixed-review":0,missing:0});
 expect(a.fieldSlots).toBe(622*6+161*7);
 expect(Object.values(a.fieldStatuses).reduce((x,y)=>x+y,0)).toBe(a.fieldSlots);
 expect(a.heldFields.total).toBe(19*6);
 expect(a.fullClaimLevelCompletion).toBe(false);
 expect(a.freshVerificationPerformed).toBe(false);
 expect(exportAudit(db,"identity-gaps")).toEqual([]);
});
test("all thirteen original unresolved reference tokens are reviewed without retroactive observations",()=>{
 const r=legacyReferenceReview(db);
 expect(r).toHaveLength(13);
 expect(r.filter(x=>x.status==="mapped-original-observation")).toHaveLength(9);
 expect(r.filter(x=>x.status==="source-only-original-observation-missing")).toHaveLength(4);
 expect(r.filter(x=>x.status==="unresolved")).toHaveLength(0);
 for(const x of r.filter(x=>x.status==="mapped-original-observation"))expect(x.observationId).toBeTruthy();
 for(const x of r.filter(x=>x.status==="source-only-original-observation-missing")){
   expect(x.observationId).toBeNull();expect(x.sourceId).toBeTruthy();
 }
 expect(exportAudit(db,"unclassified")).toHaveLength(1103);
});
test("field audit preserves known unknowns and conflicting dispositions instead of marking them verified",()=>{
 const f=fieldCoverage(db);
 expect(f.find(x=>x.productionId==="kewOrchids"&&x.date==="2027-02-08"&&x.field==="hours").status).toBe("unknown");
 expect(f.find(x=>x.productionId==="openArtShow"&&x.date==="2027-02-04"&&x.field==="dates").status).toBe("held");
 expect(f.find(x=>x.productionId==="foodSt"&&x.kind==="normal-rule"&&x.field==="recurrence").status).toBe("held");
 expect(exportAudit(db,"field-gaps").length).toBeGreaterThan(0);
});
