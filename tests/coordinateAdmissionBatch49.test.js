/** @jest-environment node */
import {eventCatalog} from "../js/data/eventCatalog.js";
import {calendarData} from "../js/data/2027/calendar.js";
import {buildOccurrenceIndex} from "../js/core/occurrenceIndex.js";
import {matchAdmission,normaliseAdmissionFilter} from "../js/core/admissionFilter.js";
import {validateEventData} from "../scripts/validation/eventData.js";
test("adult admission, restricted free tickets and advertised starting price remain distinct",()=>{
 const index=buildOccurrenceIndex(calendarData);
 const h=index.occurrences.find(o=>o.eventId==="huggletsBearFest").event.admission;
 const d=index.occurrences.find(o=>o.eventId==="antiqueDollBearToy").event.admission;
 for(const a of [h,d]){
  expect(matchAdmission(a).status).toBe("paid");
  expect(matchAdmission(a,normaliseAdmissionFilter({status:"free"})).matches).toBe(false);
 }
 expect(matchAdmission(h,normaliseAdmissionFilter({minPence:800,maxPence:800})).matches).toBe(true);
 expect(matchAdmission(h,normaliseAdmissionFilter({maxPence:799})).matches).toBe(false);
 expect(d.options[0].price).toEqual({kind:"from",minPence:800});
 expect(d.options[0].mandatoryFeePence).toBeNull();
 expect(matchAdmission(d,normaliseAdmissionFilter({maxPence:800})).matches).toBe(false);
 expect(validateEventData(eventCatalog,[calendarData]).errors).toEqual([]);
});
