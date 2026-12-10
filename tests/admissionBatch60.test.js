/** @jest-environment node */
import {calendarData} from "../js/data/2027/calendar.js";
import {buildOccurrenceIndex} from "../js/core/occurrenceIndex.js";
import {matchAdmission,normaliseAdmissionFilter} from "../js/core/admissionFilter.js";
test("Frock Me February face value does not propagate to later dates",()=>{
 const rows=buildOccurrenceIndex(calendarData).occurrences.filter(r=>r.eventId==="frockMeChelsea");
 expect(rows).toHaveLength(3);
 for(const row of rows){
  const admission=row.event.admission;
  if(row.date==="2027-02-07"){
   expect(matchAdmission(admission).status).toBe("paid");
   expect(matchAdmission(admission,normaliseAdmissionFilter({maxPence:800})).matches).toBe(false);
   expect(matchAdmission(admission,normaliseAdmissionFilter({maxPence:800,includeUnknown:true})).matches).toBe(true);
   expect(matchAdmission(admission,normaliseAdmissionFilter({maxPence:799,includeUnknown:true})).matches).toBe(false);
  }else expect(matchAdmission(admission).status).toBe("unknown");
 }
});
