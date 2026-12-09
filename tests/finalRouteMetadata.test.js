/** @jest-environment node */
import {eventCatalog} from "../js/data/eventCatalog.js";
import {calendarData} from "../js/data/2027/calendar.js";
import {resolvedBoroughIds,resolvedGeography} from "../js/core/geographyFilter.js";
import {matchAdmission,normaliseAdmissionFilter} from "../js/core/admissionFilter.js";
import {validateEventData} from "../scripts/validation/eventData.js";
import {buildOccurrenceIndex} from "../js/core/occurrenceIndex.js";
test("route area evidence and admission remain independent",()=>{
 const expected={crouchEndOpenStudios:["E09000014"],londonChineseNewYear:["E09000033"],prideLondonParade:["E09000033"],nottingHillCarnival:["E09000020","E09000033"],londonOpenGardens:[]};
 for(const [id,ids] of Object.entries(expected)){
  expect(resolvedBoroughIds(eventCatalog[id])).toEqual(ids);
  expect(resolvedGeography(eventCatalog[id]).point).toBeNull();
 }
 expect(matchAdmission(eventCatalog.londonChineseNewYear.admission).status).toBe("free");
 expect(matchAdmission(eventCatalog.prideLondonParade.admission).status).toBe("free");
 expect(matchAdmission(eventCatalog.londonOpenGardens.admission).status).toBe("paid");
 expect(matchAdmission(eventCatalog.londonOpenGardens.admission,normaliseAdmissionFilter({maxPence:2500})).matches).toBe(false);
 expect(matchAdmission(eventCatalog.londonOpenGardens.admission,normaliseAdmissionFilter({maxPence:2500,includeUnknown:true})).matches).toBe(true);
 expect(validateEventData(eventCatalog,[calendarData]).errors).toEqual([]);
});
test("2027 carnival Saturday ticketed event does not inherit street-day free admission or multi-borough footprint",()=>{
 const rows=buildOccurrenceIndex(calendarData).occurrences.filter(o=>o.eventId==="nottingHillCarnival");
 expect(rows).toHaveLength(3);
 for(const row of rows){
  const saturday=row.date==="2027-08-28";
  expect(resolvedBoroughIds(row.event)).toEqual(saturday?["E09000020"]:["E09000020","E09000033"]);
  expect(matchAdmission(row.event.admission,normaliseAdmissionFilter({status:"free"})).matches).toBe(!saturday);
 }
});
