/** @jest-environment node */
import { readEvidenceDatabase, occurrenceEvidenceCoverage } from "../scripts/evidence/database.js";
const db=readEvidenceDatabase(process.cwd());
const expected=[{"batch":"archive-february-programmes","ids":4,"claims":31,"decisions":26,"dates":47},{"batch":"archive-collect-future-icons","ids":2,"claims":18,"decisions":14,"dates":7},{"batch":"archive-imagine-installations","ids":3,"claims":22,"decisions":19,"dates":19},{"batch":"archive-book-swap","ids":1,"claims":8,"decisions":6,"dates":1}];
test.each(expected)("archived partition $batch has exact independently checkable coverage",e=>{
 const b=db.curated.find(x=>x.batch===e.batch);expect(b.events).toHaveLength(e.ids);expect(b.claims).toHaveLength(e.claims);expect(b.decisions).toHaveLength(e.decisions);
 const ids=new Set(b.events.map(x=>x.productionId));expect(ids.size).toBe(e.ids);expect(occurrenceEvidenceCoverage(db).filter(x=>ids.has(x.productionId)&&x.dates==="selected")).toHaveLength(e.dates);
});
test("programme-specific scope, Monday uncertainty, preview dates and price conflict remain explicit",()=>{
 const d=(id,field)=>db.curated.flatMap(b=>b.decisions).filter(x=>x.productionId===id&&x.field===field);
 expect(d("kewOrchids","hours").find(x=>x.status==="unknown").scope.dates).toHaveLength(5);
 expect(d("kewOrchidsAfterHours","publicEligibility")[0].selectedValue).toContain("18+");
 expect(d("imagineSouthbankChalkboard","hours").find(x=>x.selectedValue==="10:30–15:00").scope.dates).toEqual(["2027-02-20"]);
 expect(d("londonBookshopCrawlSwap","admission")[0].status).toBe("unknown");
 expect(d("futureIconsSelects","hours")[0].status).toBe("unknown");
});
