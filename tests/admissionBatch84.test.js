/** @jest-environment node */
import {eventCatalog} from "../js/data/eventCatalog.js";
import {calendarData} from "../js/data/2027/calendar.js";
import {buildOccurrenceIndex} from "../js/core/occurrenceIndex.js";
import {matchAdmission,normaliseAdmissionFilter} from "../js/core/admissionFilter.js";
test("reviewed recurring markets have source-scoped free general admission",()=>{
 const ids=["surreyStreetMarket","beresfordSquareMarket","berwickStreetMarket","camdenPassageMarket","chrispStreetMarket","eastStreetMarket","nagsHeadIndoorMarket","petticoatLaneStreetFood","romanRoadSquareMarket","sevenSistersMarket","struttonGroundMarket","tachbrookStreetMarket","catfordMarket","deptfordMarket","lewishamMarket","pilgrimsWayMarket","queensSquareMarket","romfordMarket","shepherdsBushMarket","stratfordIndoorMarket","stratfordOutdoorMarket","theGroveMarket","lowerMarshMarket","whitecrossStreetMarket","rupertStreetMarket","romanRoadMarket","barkingMarket","bromleyCharterMarket","enfieldMarket","kellandRoadMarket","queensMarket","maltbyStreetMarket","hoxtonStreetMarket","beckenhamPlaceFarmers","maidaHillMarket"];
 const rows=buildOccurrenceIndex(calendarData).occurrences;
 const filter=normaliseAdmissionFilter({status:"free",maxPence:0});
 for(const id of ids){
  expect(matchAdmission(eventCatalog[id].admission,filter).matches).toBe(true);
  expect(rows.some(r=>r.eventId===id&&matchAdmission(r.event.admission,filter).matches)).toBe(true);
 }
});
