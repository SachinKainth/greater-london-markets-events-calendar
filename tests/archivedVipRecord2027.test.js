/** @jest-environment node */
import { readEvidenceDatabase, occurrenceEvidenceCoverage } from "../scripts/evidence/database.js";
const db=readEvidenceDatabase(process.cwd());
test("three VIP record histories retain seven dates and edition-specific conflicts",()=>{
 const b=db.curated.find(x=>x.batch==="archive-vip-record-fairs");expect(b.events).toHaveLength(3);expect(b.claims).toHaveLength(28);expect(b.decisions).toHaveLength(23);
 const ids=new Set(b.events.map(x=>x.productionId));expect(occurrenceEvidenceCoverage(db).filter(x=>ids.has(x.productionId)&&x.dates==="selected")).toHaveLength(7);
 const d=(id,field)=>b.decisions.filter(x=>x.productionId===id&&x.field===field);
 expect(d("vipRecordVictoria","hours").find(x=>x.status==="unknown").scope.dates).toHaveLength(3);
 expect(d("vipRecordWembley","hours")[0].status).toBe("unknown");
 expect(d("vipRecordRussellSquare","admission").find(x=>x.status==="unknown").scope.dates).toEqual(["2027-10-10"]);
 expect(b.claims.find(x=>x.id==="claim:vipRecordVictoria:archive-directory-postcode:v1").relation).toBe("contradicts");
});
