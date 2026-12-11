/** @jest-environment node */
import {indexMetadataBatches,readMetadataHistory,metadataHistorySummary,metadataReferenceClassification} from "../scripts/evidence/metadataHistory.js";
test("reference roles do not invent consultations or conflate claims across dates and fields",()=>{
 const url="https://example.invalid/event",date="2026-12-11";
 const observation={url,consultedOn:date,field:"admission",sourceRole:"primary organiser",outcome:"retrieved-page-text",observedValue:"free"};
 const admission={evidence:{url,reviewedOn:date},bookingUrl:"https://example.invalid/book"};
 const data={reviewedOn:date,records:[
  {eventId:"linked",admission,observations:[observation],licence:"https://example.invalid/licence",corroboratingUrls:["https://example.invalid/guide"],previousCoordinates:{source:{url}}},
  {eventId:"wrongDate",admission,observations:[{...observation,consultedOn:"2026-12-10"}]},
  {eventId:"wrongField",admission,observations:[{...observation,field:"coordinates"}]},
  {eventId:"wrongOutcome",admission,observations:[{...observation,outcome:"page-inaccessible-via-retrieval-tool",observedValue:null}]},
  {eventId:"differentRecord",admission},
  {eventId:"missing",reason:"not yet announced"}
 ]};
 const entries=indexMetadataBatches([{path:"fixture.json",data}]);
 const result=metadataReferenceClassification(entries);
 expect(result.directSourceGapEntries).toBe(1);
 expect(result.byRole["licence-reference"]).toBe(1);
 expect(result.byRole["booking-reference"]).toBe(5);
 expect(result.byRole["historical-claim-reference"]).toBe(1);
 expect(result.byRole["corroborating-reference"]).toBe(1);
 expect(result.byDisposition["same-record-dated-admission-observation-linked"]).toBe(1);
 const claim=result.rows[0].references.find(r=>r.pointer==="/admission/evidence/url");
 expect(claim.observationPointers).toEqual(["/observations/0/url"]);
 for(const row of result.rows.slice(1,5)){
  const reference=row.references.find(r=>r.pointer==="/admission/evidence/url");
  expect(reference.disposition).toBe("dated-reference-needs-documentation-review");
  expect(reference.observationPointers).toBeUndefined();
 }
 expect(result.rows[0].references.find(r=>r.role==="licence-reference").recordedDate).toBeNull();
 expect(result.rows[5].references).toEqual([]);
});
test("classification accounts for every existing triage reference without changing raw evidence totals",()=>{
 const summary=metadataHistorySummary(readMetadataHistory(process.cwd()));
 const triage=summary.documentationTriage,classification=summary.documentationReferenceClassification;
 expect(classification.queuedEntries).toBe(triage.queuedEntries);
 expect(classification.referenceCount).toBe(triage.queue.reduce((n,r)=>n+r.remainingReferences.length,0));
 expect(Object.values(classification.byRole).reduce((a,b)=>a+b,0)).toBe(classification.referenceCount);
 expect(Object.values(classification.byDisposition).reduce((a,b)=>a+b,0)).toBe(classification.referenceCount);
 expect(classification.directSourceGapEntries).toBe(triage.queue.filter(r=>r.missingSourceReference).length);
 expect(classification.rows.map(r=>[r.path,r.pointer,r.references.map(x=>[x.pointer,x.url])])).toEqual(triage.queue.map(r=>[r.path,r.pointer,r.remainingReferences.map(x=>[x.pointer,x.url])]));
});
