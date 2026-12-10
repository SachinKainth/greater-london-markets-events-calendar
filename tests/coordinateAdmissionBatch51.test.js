/** @jest-environment node */
import {eventCatalog} from "../js/data/eventCatalog.js";
import {calendarData} from "../js/data/2027/calendar.js";
import {buildOccurrenceIndex} from "../js/core/occurrenceIndex.js";
import {matchAdmission,normaliseAdmissionFilter} from "../js/core/admissionFilter.js";
import {validateEventData} from "../scripts/validation/eventData.js";
test("VIP tariffs distinguish free afternoon entry from paid and uncertain booking totals",()=>{
 const index=buildOccurrenceIndex(calendarData);
 const wembley=index.occurrences.filter(o=>o.eventId==="vipRecordWembley");
 expect(wembley).toHaveLength(1);
 const a=wembley[0].event.admission;
 expect(matchAdmission(a,normaliseAdmissionFilter({status:"free",maxPence:0})).matches).toBe(true);
 expect(a.options[2].session).toBe("13:00–16:00");
 const victoria=index.occurrences.filter(o=>o.eventId==="vipRecordVictoria");
 expect(victoria).toHaveLength(4);
 for(const row of victoria){
  expect(matchAdmission(row.event.admission).status).toBe("paid");
  expect(matchAdmission(row.event.admission,normaliseAdmissionFilter({maxPence:600})).matches).toBe(false);
  expect(matchAdmission(row.event.admission,normaliseAdmissionFilter({status:"free"})).matches).toBe(false);
 }
 expect(validateEventData(eventCatalog,[calendarData]).errors).toEqual([]);
});
