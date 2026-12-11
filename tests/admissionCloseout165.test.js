/** @jest-environment node */
import {calendarData} from "../js/data/2027/calendar.js";
import {buildOccurrenceIndex} from "../js/core/occurrenceIndex.js";
import {matchAdmission} from "../js/core/admissionFilter.js";
test("dated admission evidence does not leak across events or dates",()=>{
 const rows=buildOccurrenceIndex(calendarData).occurrences;
 const evenings=rows.filter(r=>r.eventId==="kewOrchidsAfterHours");
 expect(evenings).toHaveLength(6);
 for(const row of evenings){
  expect(matchAdmission(row.event.admission).status).toBe("paid");
  expect(row.event.admission.options.map(o=>o.price.amountPence)).toEqual([2000,1600]);
 }
 const daytime=rows.filter(r=>r.eventId==="kewOrchids");
 expect(daytime.length).toBeGreaterThan(0);
 for(const row of daytime)expect(matchAdmission(row.event.admission).status).toBe("unknown");
 const surbiton=rows.filter(r=>r.eventId==="surbitonFarmersMarket");
 expect(surbiton.some(r=>r.date==="2027-01-16")).toBe(true);
 for(const row of surbiton)expect(matchAdmission(row.event.admission).status).toBe(row.date==="2027-01-16"?"free":"unknown");
});
