/** @jest-environment node */
import {calendarData} from "../js/data/2027/calendar.js";
import {buildOccurrenceIndex} from "../js/core/occurrenceIndex.js";
import {matchAdmission,normaliseAdmissionFilter} from "../js/core/admissionFilter.js";
test("batch 23 verifies date-specific admission and preserves unknown swap tariffs",()=>{
 const rows=buildOccurrenceIndex(calendarData).occurrences;
 for(const [id,date,session] of [["hamFair","2027-06-12",undefined],["judysCrouchEnd","2027-04-11","From 15:00 only"],["judysHampstead","2027-01-23","From 15:00 only"],["judysWandsworth","2027-02-28","From 15:30 only"]]){
  const selected=rows.filter(r=>r.eventId===id&&r.date===date);
  expect(selected).toHaveLength(1);
  const admission=selected[0].event.admission;
  const zero=matchAdmission(admission,normaliseAdmissionFilter({maxPence:0}));
  expect(zero).toMatchObject({matches:true,status:"free"});
  expect(zero.options.map(o=>o.session)).toEqual([session]);
  if(session){
   expect(matchAdmission(admission,normaliseAdmissionFilter({minPence:200,maxPence:200})).matches).toBe(true);
   expect(admission.options.filter(o=>o.label.includes("online")).every(o=>o.mandatoryFeePence===null)).toBe(true);
  }
 }
 for(const id of ["loanhoodBarkingClothesSwap","loanhoodNewhamClothesSwap"]){
  const selected=rows.filter(r=>r.eventId===id);
  expect(selected).toHaveLength(1);
  expect(matchAdmission(selected[0].event.admission).status).toBe("unknown");
 }
});
