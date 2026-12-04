/** @jest-environment node */
import {readEvidenceDatabase,normalRuleEvidenceCoverage} from "../scripts/evidence/database.js";
const db=readEvidenceDatabase(process.cwd());
test("all six independent market eligibility partitions fill exactly their prior missing slots",()=>{
 const batches=db.curated.filter(b=>b.batch?.startsWith("field-eligibility-market-"));
 const ds=batches.flatMap(b=>b.decisions);
 expect(batches).toHaveLength(6);expect(ds).toHaveLength(84);
 expect(new Set(ds.map(d=>d.productionId)).size).toBe(84);
 expect(ds.filter(d=>d.status==="selected")).toHaveLength(22);
 expect(ds.filter(d=>d.status==="unknown")).toHaveLength(62);
 const baseline={...db,curated:db.curated.filter(b=>!b.batch?.startsWith("field-eligibility-market-"))};
 const old=new Map(normalRuleEvidenceCoverage(baseline).map(r=>[r.productionId,r]));
 const now=new Map(normalRuleEvidenceCoverage(db).map(r=>[r.productionId,r]));
 for(const d of ds){
  expect(old.get(d.productionId).publicEligibility).toBe("missing");
  expect(now.get(d.productionId).publicEligibility).toBe(d.status);
  if(d.status==="unknown")expect(d.selectedValue).toBeNull();
 }
 const crystal=ds.find(d=>d.productionId==="crystalPalaceCarBoot");
 expect(crystal.selectedValue.excludedTradeOption.eligibility).toBe("dealer VIP only");
 expect(ds.filter(d=>d.productionId.startsWith("lfm")).every(d=>d.selectedValue.publicAccess===true)).toBe(true);
});
