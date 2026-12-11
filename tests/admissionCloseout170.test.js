/** @jest-environment node */
import {calendarData} from "../js/data/2027/calendar.js";
import {buildOccurrenceIndex} from "../js/core/occurrenceIndex.js";
import {matchAdmission} from "../js/core/admissionFilter.js";
test("Grand Designs box-office and Ceramic public-day tariffs preserve date scope",()=>{
 const rows=buildOccurrenceIndex(calendarData).occurrences;
 const grand=rows.filter(r=>r.eventId==="grandDesignsLive");
 expect(grand).toHaveLength(4);
 for(const row of grand){
  expect(matchAdmission(row.event.admission).status).toBe("paid");
  expect(row.event.admission.options[0].price.amountPence).toBe(1600);
  expect(row.event.admission.options[0].mandatoryFeePence).toBe(0);
 }
 const ceramic=rows.filter(r=>r.eventId==="ceramicArtLondon");
 expect(ceramic).toHaveLength(4);
 for(const row of ceramic){
  if(row.date==="2027-05-06"){
   expect(matchAdmission(row.event.admission).status).toBe("unknown");
   continue;
  }
  expect(matchAdmission(row.event.admission).status).toBe("paid");
  expect(row.event.admission.options[0].price.amountPence).toBe(2200);
  expect(row.event.admission.options[0].mandatoryFeePence).toBeNull();
  expect(row.event.admission.options.some(o=>o.price.amountPence===1900)).toBe(row.date==="2027-05-09");
 }
});
