/** @jest-environment node */
import {eventCatalog} from "../js/data/eventCatalog.js";
import {calendarData} from "../js/data/2027/calendar.js";
import {resolvedBoroughIds,resolvedGeography,matchGeography,normaliseGeographyFilter} from "../js/core/geographyFilter.js";
import {validateGeography} from "../scripts/validation/geography.js";
import {validateEventData} from "../scripts/validation/eventData.js";
import {buildOccurrenceIndex} from "../js/core/occurrenceIndex.js";
import {initialFilterState,reduceFilters,selectOccurrenceMatches} from "../js/core/filterState.js";
const CITY="E09000001",TOWER="E09000030",EALING="E09000009";
const source={url:"https://example.com/fixture",reviewedOn:"2026-12-09",method:"Synthetic fixture"};
const b=(id,verification="verified")=>({id,verification,source});
const g=(boroughs=[b(CITY),b(TOWER)])=>({location:"Fixture",boroughs});
const event=geography=>({location:"Fixture",geography});
const filter=boroughIds=>normaliseGeographyFilter({boroughIds});
test("multiple verified authorities match either selection without inventing a single point",()=>{
 const e=event(g());
 expect(resolvedBoroughIds(e)).toEqual([CITY,TOWER]);
 expect(resolvedGeography(e)).toEqual({boroughId:null,point:null});
 for(const ids of [[CITY],[TOWER],[CITY,TOWER]])expect(matchGeography(e,filter(ids)).matches).toBe(true);
 expect(matchGeography(e,filter([EALING])).reason).toBe("borough-outside");
 expect(matchGeography(e,normaliseGeographyFilter({boroughIds:[CITY],radius:{origin:{latitude:51.5,longitude:0},miles:5}})).reason).toBe("coordinates-unknown");
 expect(resolvedBoroughIds({...e,location:"Moved"})).toEqual([]);
 expect(resolvedBoroughIds(event(g([b(CITY),b(TOWER,"unverified")])))).toEqual([CITY]);
 expect(resolvedBoroughIds(event(g([b(CITY,"unverified"),b(TOWER,"unverified")])))).toEqual([]);
 expect(resolvedBoroughIds(event(g([b(CITY),b(CITY)])))).toEqual([]);
 expect(resolvedBoroughIds(event(g([b(CITY),b("invalid")])))).toEqual([]);
 expect(resolvedBoroughIds(event({...g(),borough:b(EALING)}))).toEqual([]);
});
test("validate distinct evidenced boroughs and reject ambiguous point and singular mixtures",()=>{
 expect(validateGeography(g())).toEqual([]);
 for(const geography of [g([]),g([b(CITY)]),g([b(CITY),b(CITY)]),g([b(CITY),b("invalid")]),g([b(CITY),null]),{...g(),borough:b(EALING)},{...g(),coordinates:{latitude:51.5,longitude:0,precision:"venue",verification:"verified",source}},g([b(CITY),{id:TOWER,verification:"verified"}]),{location:"Fixture",boroughs:"invalid"}])
  expect(validateGeography(geography).length).toBeGreaterThan(0);
 expect(validateEventData(eventCatalog,[calendarData]).errors).toEqual([]);
});
test("real Petticoat Lane occurrences match both boroughs exactly once and include both names in search",()=>{
 const index=buildOccurrenceIndex(calendarData);
 const rows=index.occurrences.filter(o=>o.eventId==="petticoatLaneMarket");
 expect(rows.length).toBeGreaterThan(0);
 for(const o of rows){
  expect(resolvedBoroughIds(o.event)).toEqual([CITY,TOWER]);
  expect(o.searchText).toContain("city of london");
  expect(o.searchText).toContain("tower hamlets");
 }
 for(const ids of [[CITY],[TOWER],[CITY,TOWER]]){
  const s=reduceFilters(initialFilterState(2027),{type:"geography",value:{boroughIds:ids}});
  const results=selectOccurrenceMatches(index,s).filter(m=>m.occurrence.eventId==="petticoatLaneMarket");
  expect(results.map(m=>m.occurrence.id)).toEqual(rows.map(o=>o.id));
 }
 expect(resolvedBoroughIds(eventCatalog.petticoatLaneStreetFood)).toEqual([TOWER]);
});
