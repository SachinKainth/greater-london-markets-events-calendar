/** @jest-environment node */
import {calendarData} from "../js/data/2027/calendar.js";
import {buildOccurrenceIndex} from "../js/core/occurrenceIndex.js";
import {matchAdmission,normaliseAdmissionFilter} from "../js/core/admissionFilter.js";
test("batch 24 preserves admission scope and dated carnival distinction",()=>{
 const rows=buildOccurrenceIndex(calendarData).occurrences;
 const get=(id,date)=>rows.find(r=>r.eventId===id&&r.date===date).event.admission;
 for(const [id,date] of [["lordMayorsShow","2027-11-13"],["oldMaryleboneWeddingShowcase","2027-01-16"],["samiNationalDay","2027-02-06"]]){
  expect(matchAdmission(get(id,date),normaliseAdmissionFilter({maxPence:0}))).toMatchObject({matches:true,status:"free"});
 }
 expect(get("samiNationalDay","2027-02-06").options[0].session).toBe("12:00–16:30");
 const parched=get("parched","2027-09-29");
 expect(matchAdmission(parched,normaliseAdmissionFilter({maxPence:1999})).matches).toBe(false);
 expect(matchAdmission(parched,normaliseAdmissionFilter({maxPence:2000}))).toMatchObject({matches:true,status:"paid",certainty:"possible"});
 expect(matchAdmission(get("londonAntiqueTextile","2027-10-17")).status).toBe("unknown");
 expect(matchAdmission(get("nottingHillCarnival","2027-08-28")).status).toBe("unknown");
 for(const date of ["2027-08-29","2027-08-30"])expect(matchAdmission(get("nottingHillCarnival",date)).status).toBe("free");
});
