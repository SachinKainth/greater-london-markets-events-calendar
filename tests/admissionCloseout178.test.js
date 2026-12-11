/** @jest-environment node */
import {calendarData} from "../js/data/2027/calendar.js";
import {buildOccurrenceIndex} from "../js/core/occurrenceIndex.js";
import {matchAdmission,normaliseAdmissionFilter} from "../js/core/admissionFilter.js";
test("closeout batch 22 distinguishes free public admission from unpublished prices",()=>{
 const rows=buildOccurrenceIndex(calendarData).occurrences;
 for(const id of ["crownGreyhoundWeddingFair","guildhallPancakeRaces"]){
  const entries=rows.filter(r=>r.eventId===id);
  expect(entries).toHaveLength(1);
  expect(matchAdmission(entries[0].event.admission,normaliseAdmissionFilter({status:"free"})).matches).toBe(true);
  expect(entries[0].event.admission.options[0].mandatoryFeePence).toBe(0);
 }
 for(const id of ["danishFair","frockMeKensington","frockMeVictoria","gardenMuseumPlantFair"]){
  const entries=rows.filter(r=>r.eventId===id);
  expect(entries).toHaveLength(1);
  expect(matchAdmission(entries[0].event.admission).status).toBe("unknown");
 }
});
