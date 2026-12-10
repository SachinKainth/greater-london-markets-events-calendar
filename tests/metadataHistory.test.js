/** @jest-environment node */
import {indexMetadataBatches,readMetadataHistory,metadataEventHistory,metadataSourceHistory,metadataHistorySummary,metadataDocumentationAudit,attachMetadataHistory} from "../scripts/evidence/metadataHistory.js";
test("indexes exact references, original record, event identity and deferrals without claiming verification",()=>{
 const source="https://example.invalid/venue?a=1";
 const record={eventId:"fixture",geography:{coordinates:{source:{url:source,reviewedOn:"2026-12-08"}}},corroboratingUrls:["https://example.invalid/secondary"]};
 const data={schemaVersion:1,reviewedOn:"2026-12-10",scope:"Synthetic fixture",records:[record],deferred:[{eventId:"fixture",reason:"No roster"}],candidates:[{eventIds:["other","third"],sources:[source]}]};
 const before=JSON.stringify(data),index=indexMetadataBatches([{path:"fixture.json",data}]);
 expect(metadataEventHistory(index,["fixture"])).toHaveLength(2);
 expect(metadataSourceHistory(index,source)).toHaveLength(2);
 expect(metadataSourceHistory(index,source+"0")).toEqual([]);
 expect(index[0].record).toEqual(record);
 expect(index[0].sourceReferences[0]).toEqual({url:source,pointer:"/geography/coordinates/source/url"});
 expect(index[0].recordedBatchDate).toBe("2026-12-10");
 expect(metadataHistorySummary(index).gaps).toEqual([expect.objectContaining({section:"deferred",missingSourceReference:true})]);
 expect(attachMetadataHistory(null,index,{eventKey:"other"}).metadataEvidence).toHaveLength(1);
 expect(attachMetadataHistory(null,index,{eventKey:"missing"})).toBeNull();
 expect(JSON.stringify(data)).toBe(before);
 expect(()=>indexMetadataBatches([{path:"fixture.json",data},{path:"fixture.json",data}])).toThrow("duplicate");
});
test("real metadata ledgers remain discoverable by event and source including review-only evidence",()=>{
 const index=readMetadataHistory(process.cwd()),summary=metadataHistorySummary(index);
 expect(summary.files).toBeGreaterThanOrEqual(86);
 expect(summary.uniqueExactUrls).toBeGreaterThan(100);
 const rows=metadataEventHistory(index,["southHarrowIndoorMarket"]);
 expect(rows.some(e=>e.path.endsWith("borough-91.json"))).toBe(true);
 expect(rows.some(e=>e.section==="candidates")).toBe(true);
 const url="https://ratings.food.gov.uk/business/1913684";
 expect(metadataSourceHistory(index,url).some(e=>e.eventIds.includes("southHarrowIndoorMarket"))).toBe(true);
});

test("audit differentiates explicit consultation records from dated and bare references",()=>{
 const url="https://example.invalid/guide";
 const record={eventId:"fixture",source:{url,reviewedOn:"2026-12-10"},observations:[
  {url,consultedOn:"2026-12-10",field:"admission",sourceRole:"secondary",outcome:"page-inaccessible-via-retrieval-tool",observedValue:null},
  {url:"https://example.invalid/other",consultedOn:"2026-12-10",field:"coordinates",outcome:"retrieved-page-text"}
 ],corroboratingUrls:["https://example.invalid/bare"]};
 const audit=metadataDocumentationAudit(indexMetadataBatches([{path:"fixture.json",data:{reviewedOn:"2026-12-10",records:[record],deferred:[{eventId:"other",reason:"unknown"}]}}]));
 expect(audit.explicitConsultationRecords).toBe(1);
 expect(audit.datedReferences).toBe(2);
 expect(audit.undatedOrUnclassifiedReferences).toBe(1);
 expect(audit.queuedEntries).toBe(2);
 expect(audit.bySection).toEqual({records:1,deferred:1});
 expect(audit.queue[1].missingSourceReference).toBe(true);
 expect(audit.queue[0].references.find(r=>r.level==="explicit-consultation-record").outcome).toBe("page-inaccessible-via-retrieval-tool");
});
