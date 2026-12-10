/** @jest-environment node */
import {calendarData} from "../js/data/2027/calendar.js";
import {eventCatalog} from "../js/data/eventCatalog.js";
import {buildOccurrenceIndex} from "../js/core/occurrenceIndex.js";
import {matchAdmission,normaliseAdmissionFilter} from "../js/core/admissionFilter.js";
import {validateEventData} from "../scripts/validation/eventData.js";
test("dated film and travel admission excludes concessions and unknown totals from definite matches",()=>{
 const rows=buildOccurrenceIndex(calendarData).occurrences;
 for(const [id,count,minimum] of [["londonFilmFair",5,750],["adventureTravelShow",2,1100]]){
  const selected=rows.filter(r=>r.eventId===id);
  expect(selected).toHaveLength(count);
  for(const row of selected){
   const admission=row.event.admission;
   expect(matchAdmission(admission).status).toBe("paid");
   expect(matchAdmission(admission,normaliseAdmissionFilter({maxPence:minimum})).matches).toBe(false);
   expect(matchAdmission(admission,normaliseAdmissionFilter({maxPence:minimum,includeUnknown:true})).matches).toBe(true);
   expect(matchAdmission(admission,normaliseAdmissionFilter({maxPence:minimum-1,includeUnknown:true})).matches).toBe(false);
  }
 }
 expect(validateEventData(eventCatalog,[calendarData]).errors).toEqual([]);
});
