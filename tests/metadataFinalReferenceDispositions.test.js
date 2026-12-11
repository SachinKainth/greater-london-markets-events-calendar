/** @jest-environment node */
import {indexMetadataBatches,metadataHistoricalReferenceDispositions,readMetadataHistory,metadataHistorySummary} from "../scripts/evidence/metadataHistory.js";
test("explicit historical decisions disposition only their own recorded source",()=>{
 const url="https://example.invalid/source";
 const data={reviewedOn:"2026-12-11",records:[
  {eventId:"unknown",admission:{status:"not-established",url,reason:"Conflicting edition prices"}},
  {eventId:"noReason",admission:{status:"not-established",url}},
  {eventId:"paid",admission:{status:"paid",url,reason:"Not a historical deferral"}}
 ],reconciliation:[
  {eventId:"rejected",source:url,decision:"Not selected for retrieval"},
  {eventId:"noDecision",source:url}
 ]};
 const result=metadataHistoricalReferenceDispositions(indexMetadataBatches([{path:"fixture.json",data}]));
 const find=id=>result.rows.find(r=>r.eventIds.includes(id)).references[0];
 expect(find("unknown")).toMatchObject({historicalDisposition:"historical-deferral-narrative-recorded",narrativePointer:"/admission/reason",recordedDate:null});
 expect(find("rejected")).toMatchObject({historicalDisposition:"historical-reconciliation-lead-retained",narrativePointer:"/decision",recordedDate:null});
 for(const id of ["noReason","paid","noDecision"])expect(find(id).historicalDisposition).toBe("manual-review-required");
});
test("all baseline event-linked references have an explicit documentation disposition",()=>{
 const s=metadataHistorySummary(readMetadataHistory(process.cwd()));
 const h=s.documentationHistoricalReferenceDispositions;
 expect(h.referenceCount).toBe(s.documentationReferenceClassification.referenceCount);
 expect(h.manualReviewReferences).toBe(0);
 expect(h.byDisposition["historical-reconciliation-lead-retained"]).toBeGreaterThanOrEqual(3);
 const keys=[["wembleyAntiques","/admission/url"],["hackneyFlea","/source"],["sevenSistersMarket","/source"],["stratfordIndoorMarket","/source"]];
 for(const [id,pointer] of keys){
  const matches=h.rows.filter(r=>r.eventIds.includes(id)).flatMap(r=>r.references.filter(x=>x.pointer===pointer&&["historical-reconciliation-lead-retained","historical-deferral-narrative-recorded"].includes(x.historicalDisposition)));
  expect(matches.length).toBeGreaterThan(0);
 }
});
