/** @jest-environment node */
import {calendarData} from "../js/data/2027/calendar.js";
import {buildOccurrenceIndex} from "../js/core/occurrenceIndex.js";
import {matchAdmission,normaliseAdmissionFilter} from "../js/core/admissionFilter.js";
import {eventCatalog} from "../js/data/eventCatalog.js";
import {validateEventData} from "../scripts/validation/eventData.js";
test("Judy's date-specific tariffs preserve free late entry and unknown fees",()=>{
 const rows=buildOccurrenceIndex(calendarData).occurrences;
 const entries=id=>rows.filter(row=>row.eventId===id).map(row=>row.event.admission);
 expect(entries("judysEastLondon").map(a=>matchAdmission(a).status)).toEqual(["paid"]);
 expect(entries("judysBlackheath").map(a=>matchAdmission(a).status)).toEqual(["free"]);
 expect(entries("judysChelsea").map(a=>matchAdmission(a).status)).toEqual(["paid"]);
 expect(entries("judysHydePark").map(a=>matchAdmission(a).status).sort()).toEqual(["paid","unknown","unknown","unknown"]);
 const east=entries("judysEastLondon")[0];
 expect(matchAdmission(east,normaliseAdmissionFilter({maxPence:200})).matches).toBe(true);
 expect(matchAdmission(east,normaliseAdmissionFilter({maxPence:0})).matches).toBe(false);
 const chelsea=entries("judysChelsea")[0];
 expect(matchAdmission(chelsea,normaliseAdmissionFilter({maxPence:800})).matches).toBe(false);
 expect(matchAdmission(chelsea,normaliseAdmissionFilter({maxPence:800,includeUnknown:true})).matches).toBe(true);
 expect(validateEventData(eventCatalog,[calendarData]).errors).toEqual([]);
});
