/** @jest-environment node */
import {boroughs,isBoroughId,boroughName} from "../js/core/boroughs.js";
import {distanceMiles,matchGeography,normaliseGeographyFilter} from "../js/core/geographyFilter.js";
import {validateGeography} from "../scripts/validation/geography.js";
import {validateEventData} from "../scripts/validation/eventData.js";
import {buildOccurrenceIndex} from "../js/core/occurrenceIndex.js";
import {initialFilterState,reduceFilters,selectOccurrenceMatches,readFilterUrl,writeFilterUrl} from "../js/core/filterState.js";
const EALING="E09000009",CAMDEN="E09000007",CITY="E09000001";
const origin={latitude:51.5,longitude:0};
const source={url:"https://example.com/venue",reviewedOn:"2026-12-07",method:"Synthetic fixture"};
const geo=(id=EALING,point={latitude:51.5,longitude:0.01},changes={})=>({location:"Fixture Hall",borough:{id,verification:"verified",source},coordinates:{...point,precision:"venue",verification:"verified",source},...changes});
const event=(geography=geo(),location="Fixture Hall")=>({location,geography});
const filter=normaliseGeographyFilter;
test("canonical register has all 33 distinct identifiers including City",()=>{
 expect(boroughs).toHaveLength(33);
 expect(new Set(boroughs.map(b=>b.id)).size).toBe(33);
 expect(boroughName(CITY)).toBe("City of London");
 expect(boroughName(EALING)).toBe("Ealing");
 expect(boroughName("E09000033")).toBe("Westminster");
 expect(isBoroughId("London")).toBe(false);
});
test("great circle distances are symmetric, zero at same location and expressed in miles",()=>{
 const a={latitude:0,longitude:0},b={latitude:1,longitude:0};
 expect(distanceMiles(a,b)).toBeCloseTo(69.09,1);
 expect(distanceMiles(a,b)).toBe(distanceMiles(b,a));
 expect(distanceMiles(a,a)).toBe(0);
 expect(()=>distanceMiles(a,{latitude:91,longitude:0})).toThrow();
});
test("inclusive radius and OR borough / AND radius",()=>{
 const e=event(),miles=distanceMiles(origin,e.geography.coordinates);
 expect(matchGeography(e,filter({boroughIds:[EALING,CAMDEN],radius:{origin,miles}}))).toMatchObject({matches:true,distance:miles});
 expect(matchGeography(e,filter({boroughIds:[CAMDEN],radius:{origin,miles}})).reason).toBe("borough-outside");
 expect(matchGeography(e,filter({boroughIds:[EALING],radius:{origin,miles:0.25}})).reason).toBe("radius-outside");
});
test("missing, approximate and stale inherited coordinates are not strict radius matches",()=>{
 const radius=filter({radius:{origin,miles:5}});
 for(const e of [event(null),event(geo(EALING,undefined,{coordinates:null})),event(geo(),"Moved Hall"),event(geo(EALING,undefined,{coordinates:{...origin,precision:"postcode-centroid",verification:"verified",source}}))]){
  expect(matchGeography(e,radius)).toMatchObject({matches:false,distance:null,reason:"coordinates-unknown"});
  expect(matchGeography(e).matches).toBe(true);
 }
 expect(matchGeography(event(geo(),"Moved Hall"),filter({boroughIds:[EALING]})).reason).toBe("borough-unknown");
});
test("borough attribution independent from coordinate verification",()=>{
 const e=event(geo(EALING,undefined,{coordinates:null}));
 expect(matchGeography(e,filter({boroughIds:[EALING]})).matches).toBe(true);
 expect(matchGeography(e,filter({radius:{origin,miles:5}})).matches).toBe(false);
});
test("reject malformed geography filters and avoid postcode/origin URL serialization",()=>{
 for(const value of [{boroughIds:["bad"]},{radius:{origin,miles:0}},{radius:{origin,miles:51}},{radius:{origin:{latitude:NaN,longitude:0},miles:5}}])
  expect(()=>filter(value)).toThrow();
 let s=readFilterUrl(2027,"borough=E09000009&borough=bad&borough=E09000007&borough=E09000009");
 expect(s.geography.boroughIds).toEqual([CAMDEN,EALING]);
 s=reduceFilters(s,{type:"geography",value:{...s.geography,radius:{origin,miles:5}}});
 const p=writeFilterUrl(s,"tracking=keep");
 expect(p).not.toContain("51.5");
 expect(readFilterUrl(2027,p).geography.radius).toBeNull();
 expect(readFilterUrl(2027,p).geography.boroughIds).toEqual([CAMDEN,EALING]);
});
test("optional metadata validation checks sources and bounds",()=>{
 expect(validateGeography(null)).toEqual([]);
 expect(validateGeography(geo())).toEqual([]);
 const invalid=geo("bad",{latitude:100,longitude:0},{borough:{id:"bad",verification:"verified",source:{url:"bad",reviewedOn:"2026-02-30",method:""}}});
 expect(validateGeography(invalid).map(e=>e.field)).toEqual(expect.arrayContaining([".borough.id",".borough.source.url",".borough.source.reviewedOn",".coordinates"]));
 const catalog={foodMarket:{name:"Test",location:"Fixture Hall",class:"market",category:"markets",geography:invalid}};
 expect(validateEventData(catalog,[]).errors.some(e=>e.field==="catalog.geography.borough.id")).toBe(true);
});
test("real resolver date overrides and all filter groups intersect",()=>{
 const admission={status:"free",currency:"GBP",evidence:{verification:"verified"},options:[{audience:"general",purpose:"admission",status:"free",price:{kind:"fixed",amountPence:0},mandatoryFeePence:0}]};
 const annual={year:2027,monthlyEvents:[],weeklyEvents:[],individualEvents:[
  {date:"2027-01-02",eventId:"foodMarket",overrides:{name:"Fixture Market",category:"markets",location:"Fixture Hall",geography:geo(),admission}},
  {date:"2027-01-03",eventId:"foodMarket",overrides:{name:"Fixture Market",category:"markets",location:"Moved Hall",geography:geo(),admission}},
  {date:"2027-01-04",eventId:"foodMarket",overrides:{name:"Fixture Market",category:"markets",location:"Fixture Hall",geography:geo(CAMDEN),admission:null}}
 ]};
 const index=buildOccurrenceIndex(annual);
 let s=initialFilterState(2027);
 for(const action of [{type:"query",value:"fixture ealing"},{type:"categories",value:["markets"]},{type:"admission",value:{maxPence:0}},{type:"geography",value:{boroughIds:[EALING,CAMDEN],radius:{origin,miles:5}}}])s=reduceFilters(s,action);
 expect(selectOccurrenceMatches(index,s).map(m=>m.occurrence.date)).toEqual(["2027-01-02"]);
 expect(selectOccurrenceMatches(index,reduceFilters(s,{type:"clear"}))).toHaveLength(3);
});
