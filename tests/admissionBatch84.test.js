/** @jest-environment node */
import {eventCatalog} from "../js/data/eventCatalog.js";
import {calendarData} from "../js/data/2027/calendar.js";
import {buildOccurrenceIndex} from "../js/core/occurrenceIndex.js";
import {matchAdmission,normaliseAdmissionFilter} from "../js/core/admissionFilter.js";
test("batch 84 standing free visitor admission applies to reviewed markets",()=>{
 const ids=["chrispStreetMarket","eastStreetMarket","romanRoadSquareMarket","sevenSistersMarket","struttonGroundMarket","tachbrookStreetMarket","catfordMarket","deptfordMarket","pilgrimsWayMarket","romanRoadMarket","barkingMarket","bromleyCharterMarket","enfieldMarket","kellandRoadMarket","berwickStreetMarket","lowerMarshMarket","whitecrossStreetMarket","lfmEaling","surreyStreetMarket","maltbyStreetMarket","netilMarket"];
 const rows=buildOccurrenceIndex(calendarData).occurrences;
 for(const id of ids){
  expect(matchAdmission(eventCatalog[id].admission,normaliseAdmissionFilter({status:"free",maxPence:0})).matches).toBe(true);
  expect(rows.some(o=>o.eventId===id)).toBe(true);
 }
 for(const id of ["hampsteadCommunityMarket","beresfordSquareMarket","romfordMarket"])expect(matchAdmission(eventCatalog[id].admission).status).toBe("unknown");
});
