/** @jest-environment node */
import {eventCatalog} from "../js/data/eventCatalog.js";
import {calendarData} from "../js/data/2027/calendar.js";
import {buildOccurrenceIndex} from "../js/core/occurrenceIndex.js";
import {matchAdmission,normaliseAdmissionFilter} from "../js/core/admissionFilter.js";
import {validateEventData} from "../scripts/validation/eventData.js";
test("Stepney free public entry is distinct from voluntary donations and uncertain market tariffs",()=>{
 const rows=buildOccurrenceIndex(calendarData).occurrences.filter(o=>o.eventId==="stepneyCityFarmFarmersMarket");
 expect(rows.length).toBeGreaterThan(0);
 for(const row of rows)expect(matchAdmission(row.event.admission,normaliseAdmissionFilter({status:"free",maxPence:0})).matches).toBe(true);
 expect(matchAdmission(eventCatalog.maltbyStreetMarket.admission).status).toBe("unknown");
 expect(matchAdmission(eventCatalog.myddletonRoadMarket.admission).status).toBe("unknown");
 expect(validateEventData(eventCatalog,[calendarData]).errors).toEqual([]);
});
