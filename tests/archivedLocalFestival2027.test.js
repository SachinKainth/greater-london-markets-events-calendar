/** @jest-environment node */
import { readEvidenceDatabase, occurrenceEvidenceCoverage } from "../scripts/evidence/database.js";
const db=readEvidenceDatabase(process.cwd());
const expected=[{"batch":"archive-local-market-corrections","ids":4,"claims":30,"decisions":25,"dates":29},{"batch":"archive-civic-and-late-recoveries","ids":3,"claims":25,"decisions":18,"dates":4},{"batch":"archive-public-festivals","ids":3,"claims":19,"decisions":18,"dates":12}];
test.each(expected)("archived partition $batch has exact independently checkable coverage",e=>{
 const b=db.curated.find(x=>x.batch===e.batch);expect(b.events).toHaveLength(e.ids);expect(b.claims).toHaveLength(e.claims);expect(b.decisions).toHaveLength(e.decisions);
 const ids=new Set(b.events.map(x=>x.productionId));expect(ids.size).toBe(e.ids);expect(occurrenceEvidenceCoverage(db).filter(x=>ids.has(x.productionId)&&x.dates==="selected")).toHaveLength(e.dates);
});
test("local and festival corrections retain original scope and uncertain fields",()=>{
 const d=(id,field)=>db.curated.flatMap(b=>b.decisions).filter(x=>x.productionId===id&&x.field===field);
 expect(d("flowers","hours").find(x=>x.selectedValue==="09:00–15:30").scope.dates).toHaveLength(6);
 expect(d("hallPlaceFarmers","dates")[0].selectedValue).toHaveLength(2);
 expect(d("guildhallPancakeRaces","hours")[0].selectedValue).toBe("From 12:00");
 expect(d("newGamePlus","hours")[0].selectedValue).toBe("10:00–18:00");
 expect(d("loanhoodBarkingClothesSwap","admission")[0].status).toBe("unknown");
 expect(d("southbankUnlimited","hours")[0].status).toBe("unknown");
});
