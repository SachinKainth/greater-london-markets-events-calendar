/** @jest-environment node */
import {checkNewCatalogueMetadata} from "../scripts/evidence/newMetadataGate.js";
import {indexMetadataBatches} from "../scripts/evidence/metadataHistory.js";
const source={url:"https://example.invalid/source",reviewedOn:"2026-12-10",method:"Synthetic fixture"};
const coordinates={latitude:51.5,longitude:-0.1,precision:"venue",verification:"verified",source};
const admission={status:"free",evidence:{url:source.url,reviewedOn:source.reviewedOn,verification:"verified"}};
const event={location:"Fixture",geography:{location:"Fixture",coordinates},admission};
const index=records=>indexMetadataBatches([{path:"fixture.json",data:{reviewedOn:"2026-12-10",records}}]);
test("new metadata requires exact field, identity, venue scope and source reference",()=>{
 const after={fixture:event};
 expect(checkNewCatalogueMetadata({},after,index([])).failures).toHaveLength(2);
 const ledger=index([{eventId:"fixture",geography:event.geography,admission}]);
 expect(checkNewCatalogueMetadata({},after,ledger).failures).toEqual([]);
 expect(checkNewCatalogueMetadata({},after,ledger).checked).toHaveLength(2);
 expect(checkNewCatalogueMetadata({},after,index([{eventId:"other",geography:event.geography,admission}])).failures).toHaveLength(2);
 expect(checkNewCatalogueMetadata({},after,index([{eventId:"fixture",date:"2027-01-01",geography:event.geography,admission}])).failures).toHaveLength(2);
 expect(checkNewCatalogueMetadata({},after,index([{eventId:"fixture",geography:{...event.geography,location:"Wrong venue"},admission}])).failures).toEqual([{eventId:"fixture",field:"coordinates",reason:"no-exact-catalogue-evidence-record"}]);
 expect(checkNewCatalogueMetadata(after,after,index([])).failures).toEqual([]);
 expect(checkNewCatalogueMetadata({}, {fixture:{...event,admission:{...admission,evidence:{verification:"verified"}}}},ledger).failures).toEqual([{eventId:"fixture",field:"admission",reason:"missing-source-url-or-review-date"}]);
});

test("multi-borough claims require the complete recorded list and provenance for each verified authority",()=>{
 const boroughs=[{id:"E09000001",verification:"verified",source},{id:"E09000002",verification:"verified",source:{...source,url:"https://example.invalid/second"}}];
 const geography={location:"Fixture",boroughs};
 const after={fixture:{location:"Fixture",geography}};
 const ledger=index([{eventId:"fixture",geography}]);
 expect(checkNewCatalogueMetadata({},after,ledger).checked).toHaveLength(1);
 expect(checkNewCatalogueMetadata({},after,index([{eventId:"fixture",geography:{...geography,boroughs:[boroughs[0]]}}])).failures).toHaveLength(1);
 expect(checkNewCatalogueMetadata({},after,index([{eventId:"fixture",date:"2027-01-01",geography}])).failures).toHaveLength(1);
 const invalid={...geography,boroughs:[boroughs[0],{...boroughs[1],source:{url:"https://example.invalid/second"}}]};
 expect(checkNewCatalogueMetadata({}, {fixture:{location:"Fixture",geography:invalid}},index([{eventId:"fixture",geography:invalid}])).failures).toEqual([{eventId:"fixture",field:"boroughs",reason:"missing-source-url-or-review-date"}]);
 expect(checkNewCatalogueMetadata(after,after,[]).failures).toEqual([]);
});
