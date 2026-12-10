/** @jest-environment node */
import {calendarData} from "../js/data/2027/calendar.js";
import {buildOccurrenceIndex} from "../js/core/occurrenceIndex.js";
import {matchAdmission,normaliseAdmissionFilter} from "../js/core/admissionFilter.js";
test("seven dated flea tariffs are source-scoped",()=>{
 const rows=buildOccurrenceIndex(calendarData).occurrences;
 for(const [id,date,price] of [["hackneyFlea","2027-10-16",0],["hackneyFlea","2027-10-17",0],["hackneyFlea","2027-11-27",0],["hackneyFlea","2027-11-28",0],["drumshedsFlea","2027-06-06",200],["drumshedsFlea","2027-09-26",200],["bigSouthLondonFlea","2027-10-23",200]]){
  const row=rows.find(r=>r.eventId===id&&r.date===date);
  expect(matchAdmission(row.event.admission).status).toBe(price?"paid":"free");
  expect(matchAdmission(row.event.admission,normaliseAdmissionFilter({maxPence:price})).matches).toBe(true);
 }
 for(const date of ["2027-03-13","2027-03-14"])expect(matchAdmission(rows.find(r=>r.eventId==="hackneyFlea"&&r.date===date).event.admission).status).toBe("unknown");
});
