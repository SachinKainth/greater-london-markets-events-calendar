/** @jest-environment node */
import {calendarData} from "../js/data/2027/calendar.js";
import {buildOccurrenceIndex} from "../js/core/occurrenceIndex.js";
import {matchAdmission} from "../js/core/admissionFilter.js";
test("Listed Property Show and Film Comic Con preserve date and fee scope",()=>{
 const rows=buildOccurrenceIndex(calendarData).occurrences;
 const property=rows.filter(r=>r.eventId==="listedPropertyShow");
 expect(property).toHaveLength(2);
 for(const row of property){
  expect(matchAdmission(row.event.admission).status).toBe("paid");
  expect(row.event.admission.options[0].price).toEqual({kind:"from",minPence:2500});
  expect(row.event.admission.options[0].mandatoryFeePence).toBeNull();
 }
 const comic=rows.filter(r=>r.eventId==="londonFilmComicCon");
 expect(comic).toHaveLength(2);
 for(const row of comic){
  expect(matchAdmission(row.event.admission).status).toBe("paid");
  expect(row.event.admission.options[0].price.amountPence).toBe(row.date==="2027-08-14"?3000:2800);
  expect(row.event.admission.options[0].mandatoryFeePence).toBeNull();
 }
});
