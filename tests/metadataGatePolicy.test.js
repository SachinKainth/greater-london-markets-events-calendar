/** @jest-environment node */
import {checkNewCatalogueMetadata} from "../scripts/evidence/newMetadataGate.js";
import {checkNewAnnualMetadata} from "../scripts/evidence/annualMetadataGate.js";

const eventId="fixture", date="2027-03-01", location="Venue";
const source={url:"https://example.invalid/evidence",reviewedOn:"2026-12-10"};
const borough={id:"E09000001",verification:"verified",source};
const other={id:"E09000002",verification:"unverified",source};
const coordinates={latitude:51.5,longitude:-0.1,precision:"venue",verification:"verified",source};
const admission={status:"free",evidence:{...source,verification:"verified"}};

const recordFor=(field,value)=>field==="admission"?{location,admission:value}:{location,geography:{location,[field]:value}};
const evidenceFor=(record,annual)=>[{section:"records",eventIds:[eventId],record:{eventId,...record,...(annual?{date}:{})},path:"fixture.json",pointer:"/records/0"}];
const checkBoth=(field,value)=>{
 const record=recordFor(field,value), catalogue={[eventId]:record};
 const annual={year:2027,individualEvents:[{eventId,date,overrides:record}]};
 const globalEvidence=evidenceFor(record,false), occurrenceEvidence=evidenceFor(record,true);
 return [
   {matching:checkNewCatalogueMetadata({},catalogue,globalEvidence),wrongScope:checkNewCatalogueMetadata({},catalogue,occurrenceEvidence),unchanged:checkNewCatalogueMetadata(catalogue,catalogue,[])},
   {matching:checkNewAnnualMetadata({year:2027},annual,occurrenceEvidence),wrongScope:checkNewAnnualMetadata({year:2027},annual,globalEvidence),unchanged:checkNewAnnualMetadata(annual,annual,[])}
 ];
};
test.each([["borough",borough],["boroughs",[borough,other]],["coordinates",coordinates],["admission",admission]])("both gates classify verified %s consistently but require distinct scopes",(field,value)=>{
 for(const {matching,wrongScope,unchanged} of checkBoth(field,value)){
  expect(matching.failures).toEqual([]);
  expect(matching.checked.map(item=>item.field)).toEqual([field]);
  expect(wrongScope.checked).toEqual([]);
  expect(wrongScope.failures.map(item=>item.field)).toEqual([field]);
  expect(unchanged).toEqual({checked:[],failures:[]});
 }
});
test.each([["borough",{...borough,source:{url:source.url}}],["boroughs",[borough,{...other,verification:"verified",source:{url:source.url}}]],["coordinates",{...coordinates,source:{...source,url:"not-a-url"}}],["admission",{...admission,evidence:{...admission.evidence,reviewedOn:"December"}}]])("both gates reject missing or malformed source references for %s",(field,value)=>{
 for(const {matching} of checkBoth(field,value)){
  expect(matching.checked).toEqual([]);
  expect(matching.failures.map(item=>item.reason)).toEqual(["missing-source-url-or-review-date"]);
 }
});
test.each([["borough",{...borough,verification:"unverified"}],["boroughs",[other]],["coordinates",{...coordinates,verification:"unverified"}],["admission",{...admission,status:"unknown"}]])("both gates skip unverified or unknown %s",(field,value)=>{
 for(const {matching,wrongScope} of checkBoth(field,value)){
  expect(matching).toEqual({checked:[],failures:[]});
  expect(wrongScope).toEqual({checked:[],failures:[]});
 }
});
