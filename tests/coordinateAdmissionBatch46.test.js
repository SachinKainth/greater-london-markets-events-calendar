/** @jest-environment node */
import {eventCatalog} from "../js/data/eventCatalog.js";
import {calendarData} from "../js/data/2027/calendar.js";
import {buildOccurrenceIndex} from "../js/core/occurrenceIndex.js";
import {matchAdmission,normaliseAdmissionFilter} from "../js/core/admissionFilter.js";
import {resolvedGeography} from "../js/core/geographyFilter.js";
import {validateEventData} from "../scripts/validation/eventData.js";
test("three explicitly free standing farmers markets match zero-price searches",()=>{
 const index=buildOccurrenceIndex(calendarData);
 for(const id of ["lfmMarylebone","lfmWimbledon","alexandraPalaceFarmersMarket"]){
  const events=index.occurrences.filter(o=>o.eventId===id);
  expect(events.length).toBeGreaterThan(0);
  for(const row of events)expect(matchAdmission(row.event.admission,normaliseAdmissionFilter({status:"free",maxPence:0})).matches).toBe(true);
 }
 expect(resolvedGeography(eventCatalog.alexandraPalaceFarmersMarket).point).toBeNull();
 expect(validateEventData(eventCatalog,[calendarData]).errors).toEqual([]);
});
