/** @jest-environment node */
import {eventCatalog} from "../js/data/eventCatalog.js";
import {calendarData} from "../js/data/2027/calendar.js";
import {buildOccurrenceIndex} from "../js/core/occurrenceIndex.js";
import {matchAdmission,normaliseAdmissionFilter} from "../js/core/admissionFilter.js";
import {validateEventData} from "../scripts/validation/eventData.js";
test("Boston Manor free market policy applies to its dated occurrences only",()=>{
 const rows=buildOccurrenceIndex(calendarData).occurrences.filter(r=>r.eventId==="bostonManorFarmers");
 expect(rows).toHaveLength(5);
 for(const row of rows){
  expect(matchAdmission(row.event.admission).status).toBe("free");
  expect(matchAdmission(row.event.admission,normaliseAdmissionFilter({maxPence:0})).matches).toBe(true);
 }
 expect(matchAdmission(eventCatalog.brentfordProjectMarket.admission).status).toBe("unknown");
 expect(validateEventData(eventCatalog,[calendarData]).errors).toEqual([]);
});
