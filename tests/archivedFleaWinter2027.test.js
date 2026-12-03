/** @jest-environment node */
import { readEvidenceDatabase, occurrenceEvidenceCoverage } from "../scripts/evidence/database.js";
const db=readEvidenceDatabase(process.cwd());
const expected=[{"batch":"archive-flea-markets","ids":6,"claims":42,"decisions":36,"dates":36},{"batch":"archive-winter-programmes","ids":10,"claims":72,"decisions":63,"dates":30}];
test.each(expected)("archived partition $batch has exact independently checkable coverage",e=>{
 const b=db.curated.find(x=>x.batch===e.batch);
 expect(b.events).toHaveLength(e.ids);expect(b.claims).toHaveLength(e.claims);expect(b.decisions).toHaveLength(e.decisions);
 const ids=new Set(b.events.map(x=>x.productionId));expect(ids.size).toBe(e.ids);
 expect(occurrenceEvidenceCoverage(db).filter(x=>ids.has(x.productionId)&&x.dates==="selected")).toHaveLength(e.dates);
});
test("winter and flea decisions retain conflicting scopes and later corrections",()=>{
 const d=(id,field)=>db.curated.flatMap(b=>b.decisions).find(x=>x.productionId===id&&x.field===field);
 expect(d("peckhamSalvageYard","admission").selectedValue.amountGBP).toBe(2);
 expect(d("kingstonChristmasMarket","dates").selectedValue).toContain("2027-01-01");
 expect(d("leicesterSquareChristmasMarket","hours").status).toBe("unknown");
 expect(d("southbankWinterLight","hours").status).toBe("unknown");
 expect(d("londonParade","hours").selectedValue).toBe("From 13:00");
 const c=db.curated.flatMap(b=>b.claims).find(x=>x.id==="claim:southbankWinterMarket:archive-bar-hours:v1");expect(c.scope.kind).toBe("bar-only");
});
