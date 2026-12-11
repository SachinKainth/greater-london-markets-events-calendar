/** @jest-environment node */
import {indexMetadataBatches,metadataHistoricalReferenceDispositions,readMetadataHistory,metadataHistorySummary} from "../scripts/evidence/metadataHistory.js";
test("links recorded residual source context without promoting candidates",()=>{
 const url="https://example.invalid/source", digest="a".repeat(64);
 const data={reviewedOn:"2026-12-11",occurrences:[{eventId:"dated",sourceUrl:url,observation:"Council identifies borough."},{eventId:"noNarrative",sourceUrl:url}],
 candidates:[{eventId:"candidate",sourceObjectIds:[77],url,decision:"Name match only"},{eventId:"unknownCandidate",url},{eventId:"bulk",dataset:{url,sha256:digest}},{eventId:"badDigest",dataset:{url,sha256:"bad"}}],
 records:[{eventId:"deferred",status:"deferred",url,reason:"Venue not established"},{eventId:"extract",extractUrl:url,sha256:digest},{eventId:"badExtract",extractUrl:url},{eventId:"resolution",resolutionSource:url,resolution:"Prior borough superseded"},{eventId:"option",admission:{observation:"Buyer tariff",options:[{evidence:{url,reviewedOn:"2026-12-10"}}]}},{eventId:"legacy",sources:[{url,observation:"Archived narrative"}]},{eventId:"fhrs",fhrsId:"123",sourceRecord:"https://ratings.food.gov.uk/business/123"},{eventId:"wrongFhrs",fhrsId:"123",sourceRecord:"https://ratings.food.gov.uk/business/456"}],
 deferred:[{eventId:"deferredList",urls:[url],reason:"Conflicting evidence"}]};
 const result=metadataHistoricalReferenceDispositions(indexMetadataBatches([{path:"fixture.json",data}]));
 const find=id=>result.rows.find(r=>r.eventIds.includes(id)).references[0];
 expect(find("dated")).toMatchObject({historicalDisposition:"historical-source-observation-recorded",narrativePointer:"/observation",recordedDate:null});
 expect(find("candidate").historicalDisposition).toBe("historical-candidate-lead-retained");
 for(const id of ["bulk","extract","fhrs"])expect(find(id).historicalDisposition).toBe("historical-bulk-reference-linked");
 for(const id of ["deferred","deferredList"])expect(find(id).historicalDisposition).toBe("historical-deferral-narrative-recorded");
 expect(find("resolution").narrativePointer).toBe("/resolution");
 expect(find("option").historicalDisposition).toBe("historical-option-source-retained");
 expect(find("legacy").narrativePointer).toBe("/sources/0/observation");
 for(const id of ["noNarrative","unknownCandidate","badDigest","badExtract","wrongFhrs"])expect(find(id).historicalDisposition).toBe("manual-review-required");
 expect(result.manualReviewReferences).toBe(5);
});
test("live residual report retains every reference and reduces the prior queue",()=>{
 const s=metadataHistorySummary(readMetadataHistory(process.cwd()));
 const h=s.documentationHistoricalReferenceDispositions;
 expect(h.referenceCount).toBe(s.documentationReferenceClassification.referenceCount);
 expect(h.manualReviewReferences).toBeLessThan(238);
 expect(h.byDisposition["historical-candidate-lead-retained"]).toBeGreaterThan(0);
 expect(h.byDisposition["historical-bulk-reference-linked"]).toBeGreaterThan(0);
});
