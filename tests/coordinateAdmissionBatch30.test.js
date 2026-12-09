/** @jest-environment node */
import {eventCatalog} from "../js/data/eventCatalog.js";
import {calendarData} from "../js/data/2027/calendar.js";
import {buildOccurrenceIndex} from "../js/core/occurrenceIndex.js";
import {matchAdmission,normaliseAdmissionFilter} from "../js/core/admissionFilter.js";
import {validateEventData} from "../scripts/validation/eventData.js";
test("Southbank Imagine free admission reaches published 2027 occurrences",()=>{
 const index=buildOccurrenceIndex(calendarData),free=normaliseAdmissionFilter({status:"free",maxPence:0});
 for(const id of ["imagineSouthbankStoryNook","imagineSouthbankChalkboard","imagineSouthbankFamilyTrail"]){
  const e=eventCatalog[id];
  expect(e.admission.evidence.url).toBe(e.link);
  expect(e.admission.options[0].mandatoryFeePence).toBe(0);
  const rows=index.occurrences.filter(o=>o.eventId===id);
  expect(rows.length).toBeGreaterThan(0);
  for(const row of rows)expect(matchAdmission(row.event.admission,free).matches).toBe(true);
 }
 expect(validateEventData(eventCatalog,[calendarData]).errors).toEqual([]);
});
