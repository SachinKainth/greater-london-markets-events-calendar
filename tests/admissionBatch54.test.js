/** @jest-environment node */
import {calendarData} from "../js/data/2027/calendar.js";
import {buildOccurrenceIndex} from "../js/core/occurrenceIndex.js";
import {matchAdmission} from "../js/core/admissionFilter.js";
test("Feminist Library 2027 book swap has a paid minimum, not free entry",()=>{
 const rows=buildOccurrenceIndex(calendarData).occurrences.filter(o=>o.eventId==="londonBookshopCrawlSwap");
 expect(rows.length).toBeGreaterThan(0);
 for(const row of rows){
  expect(matchAdmission(row.event.admission).status).toBe("paid");
  expect(row.event.admission.options[0].price).toEqual({kind:"from",minPence:100});
  expect(row.event.admission.options[0].mandatoryFeePence).toBeNull();
 }
});
