/** @jest-environment node */
import {calendarData} from "../js/data/2027/calendar.js";
import {buildOccurrenceIndex} from "../js/core/occurrenceIndex.js";
import {matchAdmission,normaliseAdmissionFilter} from "../js/core/admissionFilter.js";
test("2027 admission prices retain edition scope, fees and eligibility",()=>{
 const rows=buildOccurrenceIndex(calendarData).occurrences;
 const baby=rows.filter(r=>r.eventId==="babyShowLondon");
 expect(baby).toHaveLength(6);
 for(const row of baby){
  const march=row.date.includes("-03-");
  expect(matchAdmission(row.event.admission).status).toBe(march?"paid":"unknown");
  if(march){
   expect(row.event.admission.options[0].price.amountPence).toBe(1500);
   expect(row.event.admission.options[0].mandatoryFeePence).toBeNull();
   expect(row.event.admission.options[1].price.amountPence).toBe(2800);
  }
 }
 const dulwich=rows.filter(r=>r.eventId==="dulwichBeerCiderFestival");
 expect(dulwich).toHaveLength(3);
 for(const row of dulwich){
  expect(matchAdmission(row.event.admission).status).toBe("paid");
  expect(matchAdmission(row.event.admission,normaliseAdmissionFilter({status:"free"})).matches).toBe(false);
  expect(row.event.admission.options[0].price.amountPence).toBe(500);
  expect(row.event.admission.options[1].audience).toBe("member");
 }
 const foodies=rows.filter(r=>r.eventId==="foodiesFestival");
 expect(foodies).toHaveLength(3);
 for(const row of foodies){
  expect(matchAdmission(row.event.admission).status).toBe("paid");
  expect(row.event.admission.options[0].price).toEqual({kind:"from",minPence:2700});
  expect(row.event.admission.options[0].mandatoryFeePence).toBeNull();
 }
});
