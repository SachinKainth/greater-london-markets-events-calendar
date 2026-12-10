/** @jest-environment node */
import {calendarData} from "../js/data/2027/calendar.js";
import {calendarData as previousYear} from "../js/data/2026/calendar.js";
import {eventCatalog} from "../js/data/eventCatalog.js";
import {buildOccurrenceIndex} from "../js/core/occurrenceIndex.js";
import {matchAdmission,normaliseAdmissionFilter} from "../js/core/admissionFilter.js";
import {validateEventData} from "../scripts/validation/eventData.js";
test("CADA ticket covers four published dates, with a confirmed £10 reception option",()=>{
 const rows=buildOccurrenceIndex(calendarData).occurrences.filter(r=>r.eventId==="cadaFair");
 expect(rows.map(r=>r.date).sort()).toEqual(["2027-03-18","2027-03-19","2027-03-20","2027-03-21"]);
 for(const row of rows){
  expect(matchAdmission(row.event.admission).status).toBe("paid");
  expect(matchAdmission(row.event.admission,normaliseAdmissionFilter({minPence:1000,maxPence:1000})).matches).toBe(true);
  expect(matchAdmission(row.event.admission,normaliseAdmissionFilter({maxPence:999,includeUnknown:true})).matches).toBe(false);
 }
 expect(buildOccurrenceIndex(previousYear).occurrences.some(r=>r.eventId==="cadaFair")).toBe(false);
 expect(validateEventData(eventCatalog,[calendarData,previousYear]).errors).toEqual([]);
});
