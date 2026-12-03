/** @jest-environment node */
import { readEvidenceDatabase, occurrenceEvidenceCoverage } from "../scripts/evidence/database.js";
const db=readEvidenceDatabase(process.cwd());
const expected=[{"batch":"archive-january-markets","ids":7,"claims":47,"decisions":42,"dates":12},{"batch":"archive-vintage-collectors","ids":6,"claims":42,"decisions":37,"dates":13},{"batch":"archive-spring-arts","ids":9,"claims":73,"decisions":68,"dates":30},{"batch":"archive-spitalfields-arts","ids":1,"claims":9,"decisions":6,"dates":30}];
test.each(expected)("archived partition $batch has exact independently checkable coverage",e=>{
 const b=db.curated.find(x=>x.batch===e.batch);
 expect(b.events).toHaveLength(e.ids);expect(b.claims).toHaveLength(e.claims);expect(b.decisions).toHaveLength(e.decisions);
 const ids=new Set(b.events.map(x=>x.productionId));expect(ids.size).toBe(e.ids);
 expect(occurrenceEvidenceCoverage(db).filter(x=>ids.has(x.productionId)&&x.dates==="selected")).toHaveLength(e.dates);
});
test("archive claims keep access scope, conflicting hours, stale fees and source failures",()=>{
 const d=(id,field)=>db.curated.flatMap(b=>b.decisions).find(x=>x.productionId===id&&x.field===field);
 expect(d("ultimateSnowdropSale","hours").selectedValue).toBe("From 10:30");
 expect(d("spitalfieldsArtsMarket","admission").status).toBe("unknown");
 expect(d("independentCeramicsPeckham","admission").status).toBe("unknown");
 expect(d("firstsLondon","admission").selectedValue.amountGBP).toBe(60);
 const c=db.curated.flatMap(b=>b.claims).find(x=>x.id==="claim:ceramicArtLondon:archive-private-view-conflict:v1");expect(c.normalizedValue).toBe("06:00–21:00");expect(c.relation).toBe("contradicts");
});
