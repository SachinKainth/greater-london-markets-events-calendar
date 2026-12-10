/** @jest-environment node */
import {eventCatalog} from "../js/data/eventCatalog.js";
import {calendarData} from "../js/data/2027/calendar.js";
import {buildOccurrenceIndex} from "../js/core/occurrenceIndex.js";
import {matchAdmission,normaliseAdmissionFilter} from "../js/core/admissionFilter.js";
test("reviewed recurring markets have explicit free general admission",()=>{
 const ids=["brixtonVillageMarketRow","broadwayMarket","ridleyRoadMarket","ridleyRoadSundayCollective","chatsworthRoadMarket","stroudGreenMarket","actonGeneralMarket","lfmBalham","lfmPimlicoRoad","dealPorterSquareMarket","walthamstowMarket"];
 const index=buildOccurrenceIndex(calendarData);
 for(const id of ids){
  expect(matchAdmission(eventCatalog[id].admission,normaliseAdmissionFilter({status:"free",maxPence:0})).matches).toBe(true);
  expect(index.occurrences.some(o=>o.eventId===id)).toBe(true);
 }
});
