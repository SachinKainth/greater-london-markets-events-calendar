/** @jest-environment node */
import {calendarData} from "../js/data/2027/calendar.js";
import {buildOccurrenceIndex} from "../js/core/occurrenceIndex.js";
import {matchAdmission,normaliseAdmissionFilter} from "../js/core/admissionFilter.js";
test("closeout batch 20 preserves dated admission prices and fee scope",()=>{
 const rows=buildOccurrenceIndex(calendarData).occurrences;
 const mega=rows.filter(r=>r.eventId==="megaConLiveLondon");
 expect(mega).toHaveLength(2);
 for(const row of mega){
  expect(matchAdmission(row.event.admission).status).toBe("paid");
  expect(row.event.admission.options[0].price.amountPence).toBe(row.date.endsWith("23")?2500:2400);
  expect(row.event.admission.options[0].mandatoryFeePence).toBe(0);
 }
 for(const [id,price,fee] of [["motorsportExpoCarCulture",3000,null],["nationalWeddingShow",2200,null]]){
  const events=rows.filter(r=>r.eventId===id);
  expect(events).toHaveLength(2);
  for(const row of events){
   expect(matchAdmission(row.event.admission,normaliseAdmissionFilter({status:"free"})).matches).toBe(false);
   expect(row.event.admission.options[0].price.amountPence).toBe(price);
   expect(row.event.admission.options[0].mandatoryFeePence).toBe(fee);
  }
 }
 const peckham=rows.filter(r=>r.eventId==="peckhamSalvageYard");
 expect(peckham).toHaveLength(3);
 for(const row of peckham)expect(row.event.admission.options[0].price.amountPence).toBe(200);
 for(const id of ["newGamePlus","secondFloorDeptford"]){
  const events=rows.filter(r=>r.eventId===id);
  expect(events).toHaveLength(2);
  for(const row of events)expect(matchAdmission(row.event.admission).status).toBe("unknown");
 }
});
