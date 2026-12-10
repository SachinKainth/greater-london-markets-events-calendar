/** @jest-environment node */
import {calendarData} from "../js/data/2027/calendar.js";
import {eventCatalog} from "../js/data/eventCatalog.js";
import {buildOccurrenceIndex} from "../js/core/occurrenceIndex.js";
import {matchAdmission,normaliseAdmissionFilter} from "../js/core/admissionFilter.js";
test("winter market free admission is restricted to fifteen published January dates",()=>{
 const expected={kingsCrossWinterMarket:2,kingstonChristmasMarket:3,leicesterSquareChristmasMarket:3,trafalgarChristmasMarket:3,winterByRiver:3,southbankWinterMarket:1};
 const rows=buildOccurrenceIndex(calendarData).occurrences;
 for(const [id,count] of Object.entries(expected)){
  const selected=rows.filter(r=>r.eventId===id&&r.date<="2027-01-03");
  expect(selected).toHaveLength(count);
  for(const row of selected){
   expect(matchAdmission(row.event.admission).status).toBe("free");
   expect(matchAdmission(row.event.admission,normaliseAdmissionFilter({maxPence:0})).matches).toBe(true);
  }
  expect(matchAdmission(eventCatalog[id].admission).status).toBe("unknown");
 }
});
