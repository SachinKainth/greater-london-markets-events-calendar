/** @jest-environment node */
import {calendarData} from "../js/data/2027/calendar.js";
import {buildOccurrenceIndex} from "../js/core/occurrenceIndex.js";
import {matchAdmission,normaliseAdmissionFilter} from "../js/core/admissionFilter.js";
test("Under the Flyover Flea admission is dated and restricted child entry does not make the event free",()=>{
 const rows=buildOccurrenceIndex(calendarData).occurrences.filter(r=>r.eventId==="underFlyoverFlea");
 expect(rows.map(r=>r.date).sort()).toEqual(["2027-05-01","2027-06-19","2027-08-07","2027-09-18"]);
 for(const row of rows){
  expect(matchAdmission(row.event.admission).status).toBe("paid");
  expect(matchAdmission(row.event.admission,normaliseAdmissionFilter({status:"free"})).matches).toBe(false);
  expect(matchAdmission(row.event.admission,normaliseAdmissionFilter({maxPence:200})).certainty).toBe("exact");
  expect(row.event.admission.options[1].audience).toBe("child");
 }
});
