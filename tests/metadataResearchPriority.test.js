/** @jest-environment node */
import {prioritizeResearch} from "../scripts/metadata/researchPriority.js";
const coverage=[{year:2027,occurrences:{total:12,borough:12,coordinates:2,admission:5},missing:[
 {eventId:"daily",location:"A",missing:["coordinates","admission"],occurrences:5,firstDate:"2027-01-01",lastDate:"2027-01-05"},
 {eventId:"daily",location:"A",missing:["coordinates"],occurrences:3,firstDate:"2027-01-07",lastDate:"2027-01-09"},
 {eventId:"daily",location:"B",missing:["admission"],occurrences:2,firstDate:"2027-01-10",lastDate:"2027-01-11"},
 {eventId:"weekly",location:"C",missing:["coordinates"],occurrences:2,firstDate:"2027-01-02",lastDate:"2027-01-09"}]}];
const history=[{eventIds:["daily"],path:"fixture.json",pointer:"/deferred/0",section:"deferred",recordedBatchDate:"2026-12-10",sourceReferences:[{url:"https://example.invalid",pointer:"/url"}]}];
test("research queue ranks distinct field and effective venue by missing occurrences",()=>{
 const [report]=prioritizeResearch(coverage,history);
 expect(report.fields.coordinates.missingOccurrences).toBe(10);
 expect(report.fields.coordinates.items.map(x=>[x.eventId,x.location,x.occurrences])).toEqual([["daily","A",8],["weekly","C",2]]);
 expect(report.fields.coordinates.items[0].lastDate).toBe("2027-01-09");
 expect(report.fields.coordinates.items[0].history).toHaveLength(1);
 expect(report.fields.coordinates.items[1].history).toEqual([]);
 expect(report.fields.admission.items.map(x=>[x.location,x.occurrences])).toEqual([["A",5],["B",2]]);
 expect(report.fields.borough.targets).toBe(0);
});
test("reject mismatched aggregate counts",()=>{
 expect(()=>prioritizeResearch([{...coverage[0],occurrences:{...coverage[0].occurrences,coordinates:3}}],history)).toThrow("Coverage impact mismatch");
});
