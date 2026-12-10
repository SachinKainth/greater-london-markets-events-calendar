/** @jest-environment node */
import {calendarData} from "../js/data/2027/calendar.js";
import {buildOccurrenceIndex} from "../js/core/occurrenceIndex.js";
import {matchAdmission,normaliseAdmissionFilter} from "../js/core/admissionFilter.js";
test("January Crouch End includes late free entry but does not set April tariff",()=>{
 const rows=buildOccurrenceIndex(calendarData).occurrences.filter(r=>r.eventId==="judysCrouchEnd");
 expect(rows).toHaveLength(2);
 const jan=rows.find(r=>r.date==="2027-01-31").event.admission;
 expect(matchAdmission(jan).status).toBe("free");
 expect(matchAdmission(jan,normaliseAdmissionFilter({maxPence:0})).matches).toBe(true);
 expect(jan.options.find(o=>o.audience==="general"&&o.status==="free").session).toBe("From 15:00 only");
 expect(jan.options.filter(o=>o.label.includes("online")).every(o=>o.mandatoryFeePence===null)).toBe(true);
 expect(matchAdmission(rows.find(r=>r.date==="2027-04-11").event.admission).status).toBe("unknown");
});
