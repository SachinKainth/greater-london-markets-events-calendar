/** @jest-environment node */
import {calendarData} from "../js/data/2027/calendar.js";
import {buildOccurrenceIndex} from "../js/core/occurrenceIndex.js";
import {matchAdmission} from "../js/core/admissionFilter.js";
test("batch 21 preserves dated prices and defers unsupported or conflicting tariffs",()=>{
 const rows=buildOccurrenceIndex(calendarData).occurrences;
 for(const [id,date,price,fee] of [["welcomeToWhisky","2027-02-26",4680,null],["welcomeToWhisky","2027-02-27",6240,null],["bigSouthLondonFlea","2027-04-10",200,0],["cardMarketLondon","2027-02-21",1000,null]]){
  const row=rows.find(r=>r.eventId===id&&r.date===date);
  expect(matchAdmission(row.event.admission).status).toBe("paid");
  expect(row.event.admission.options[0].price.amountPence).toBe(price);
  expect(row.event.admission.options[0].mandatoryFeePence).toBe(fee);
 }
 for(const id of ["slcCatford","thamesSideWoolwich","vipRecordRussellSquare"]){
  const selected=rows.filter(r=>r.eventId===id);
  expect(selected).toHaveLength(2);
  for(const row of selected)expect(matchAdmission(row.event.admission).status).toBe("unknown");
 }
});
