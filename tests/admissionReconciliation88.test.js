/** @jest-environment node */
import {eventCatalog} from "../js/data/eventCatalog.js";
import {calendarData} from "../js/data/2027/calendar.js";
import {buildOccurrenceIndex} from "../js/core/occurrenceIndex.js";
import {matchAdmission,normaliseAdmissionFilter} from "../js/core/admissionFilter.js";
test("reconciled free entry is inherited without replacing venue metadata",()=>{
 const rows=buildOccurrenceIndex(calendarData).occurrences;
 const filter=normaliseAdmissionFilter({status:"free",maxPence:0});
 for(const id of ["lfmEaling","netilMarket"]){
  expect(matchAdmission(eventCatalog[id].admission,filter).matches).toBe(true);
  expect(rows.some(r=>r.eventId===id&&matchAdmission(r.event.admission,filter).matches)).toBe(true);
 }
 expect(eventCatalog.netilMarket.geography.coordinates.latitude).toBe(51.53757);
});
