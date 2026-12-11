/** @jest-environment node */
import {indexMetadataBatches,readMetadataHistory,metadataHistorySummary,metadataHistoricalReferenceDispositions} from "../scripts/evidence/metadataHistory.js";
test("preserves historical claim narratives without fabricating observation dates",()=>{
 const url="https://example.invalid/event",date="2026-12-11";
 const data={reviewedOn:date,records:[
  {eventId:"borough",borough:{url,observation:"Council identifies borough.",additionalUrls:["https://example.invalid/other"]}},
  {eventId:"coordinate",coordinates:{source:{url,reviewedOn:"2026-12-09",method:"Venue point from recorded source."}}},
  {eventId:"admission",url,admission:{evidence:{url,reviewedOn:"2026-12-10"},notes:"Published tariff recorded."}},
  {eventId:"differentDate",url,reviewedOn:"2026-12-09",admission:{evidence:{url,reviewedOn:"2026-12-10"},notes:"Published tariff recorded."}},
  {eventId:"bare",url},
  {eventId:"differentSource",url,admission:{evidence:{url:"https://example.invalid/another",reviewedOn:date},notes:"Different source."}}
 ],deferred:[{eventId:"deferred",url,reason:"Scope not confirmed."}]};
 const result=metadataHistoricalReferenceDispositions(indexMetadataBatches([{path:"fixture.json",data}]));
 const find=(id,pointer)=>result.rows.find(r=>r.eventIds.includes(id)).references.find(r=>r.pointer===pointer);
 expect(find("borough","/borough/url")).toMatchObject({historicalDisposition:"historical-claim-narrative-recorded",recordedDate:null,recordedBatchDate:date,narrativePointer:"/borough/observation"});
 expect(find("borough","/borough/additionalUrls/0").historicalDisposition).toBe("supporting-reference-retained");
 expect(find("coordinate","/coordinates/source/url")).toMatchObject({historicalDisposition:"historical-claim-narrative-recorded",recordedDate:"2026-12-09",narrativePointer:"/coordinates/source/method"});
 expect(find("admission","/url")).toMatchObject({historicalDisposition:"historical-admission-alias-linked",linkedClaimPointer:"/admission/evidence/url"});
 expect(find("admission","/admission/evidence/url").historicalDisposition).toBe("historical-claim-narrative-recorded");
 for(const id of ["differentDate","bare","differentSource"])expect(find(id,"/url").historicalDisposition).toBe("manual-review-required");
 expect(find("deferred","/url")).toMatchObject({historicalDisposition:"historical-deferral-narrative-recorded",narrativePointer:"/reason"});
 expect(result.manualReviewReferences).toBe(3);
});
test("historical disposition audit preserves all original classification identities and totals",()=>{
 const s=metadataHistorySummary(readMetadataHistory(process.cwd()));
 const a=s.documentationReferenceClassification,b=s.documentationHistoricalReferenceDispositions;
 expect(b.referenceCount).toBe(a.referenceCount);
 expect(Object.values(b.byDisposition).reduce((x,y)=>x+y,0)).toBe(a.referenceCount);
 expect(b.manualReviewReferences).toBe(b.byDisposition["manual-review-required"]??0);
 expect(b.rows.map(r=>[r.path,r.pointer,r.references.map(x=>[x.pointer,x.url,x.disposition])])).toEqual(a.rows.map(r=>[r.path,r.pointer,r.references.map(x=>[x.pointer,x.url,x.disposition])]));
 expect(b.byDisposition["historical-claim-narrative-recorded"]).toBeGreaterThan(0);
});
