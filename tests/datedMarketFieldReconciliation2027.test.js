/** @jest-environment node */
import {readEvidenceDatabase,occurrenceEvidenceCoverage,normalRuleEvidenceCoverage} from "../scripts/evidence/database.js";
const db=readEvidenceDatabase(process.cwd());
test("dated market review fills exactly 19 previously missing field slots without affecting normal rules",()=>{
 const batch=db.curated.find(b=>b.batch==="field-dated-market-reconciliation");
 expect(batch.decisions).toHaveLength(11);
 const baseline={...db,curated:db.curated.filter(b=>b!==batch)};
 const key=r=>r.productionId+"|"+r.date;
 const before=new Map(occurrenceEvidenceCoverage(baseline).map(r=>[key(r),r]));
 const after=new Map(occurrenceEvidenceCoverage(db).map(r=>[key(r),r]));
 const slots=new Set();let selected=0,unknown=0;
 for(const d of batch.decisions)for(const date of d.scope.dates){
  const k=key({productionId:d.productionId,date});
  const slot=k+"|"+d.field;
  expect(slots.has(slot)).toBe(false);slots.add(slot);
  expect(before.get(k)[d.field]).toBe("missing");
  expect(after.get(k)[d.field]).toBe(d.status);
  if(d.status==="selected")selected++;
  else {unknown++;expect(d.selectedValue).toBeNull();expect(d.nextReview).toBeTruthy();}
 }
 expect(slots.size).toBe(19);expect(selected).toBe(9);expect(unknown).toBe(10);
 expect(normalRuleEvidenceCoverage(db)).toEqual(normalRuleEvidenceCoverage(baseline));
 expect(batch.decisions.find(d=>d.productionId==="carBoot"&&d.field==="admission").status).toBe("unknown");
 expect(batch.decisions.find(d=>d.productionId==="surbitonFarmersMarket"&&d.field==="publicEligibility").selectedValue.visitorAdmission).toBe("free");
});
