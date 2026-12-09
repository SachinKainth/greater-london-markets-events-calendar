/** @jest-environment node */
import {eventCatalog} from "../js/data/eventCatalog.js";
import {calendarData} from "../js/data/2027/calendar.js";
import {buildOccurrenceIndex} from "../js/core/occurrenceIndex.js";
import {resolvedGeography,matchGeography,normaliseGeographyFilter} from "../js/core/geographyFilter.js";
import {matchAdmission,normaliseAdmissionFilter} from "../js/core/admissionFilter.js";
import {validateEventData} from "../scripts/validation/eventData.js";
test("Spitalfields building coordinate is shared only by matching market locations",()=>{
 const point={latitude:51.519661,longitude:-0.075359},index=buildOccurrenceIndex(calendarData);
 for(const id of ["oldSpitalfieldsDailyMarket","oldSpitalfieldsAntiquesMarket","oldSpitalfieldsVinylMarket"]){
  const e=eventCatalog[id];
  expect(resolvedGeography(e)).toEqual({boroughId:"E09000030",point});
  expect(resolvedGeography({...e,location:"Another venue"}).point).toBeNull();
  const rows=index.occurrences.filter(o=>o.eventId===id);
  expect(rows.length).toBeGreaterThan(0);
  for(const row of rows)expect(matchGeography(row.event,normaliseGeographyFilter({radius:{origin:point,miles:0.25}})).matches).toBe(true);
 }
});
test("Fresh adult admission is paid; unconfirmed advance fees remain uncertain",()=>{
 const a=eventCatalog.freshArtFair.admission;
 expect(matchAdmission(a).status).toBe("paid");
 expect(matchAdmission(a,normaliseAdmissionFilter({status:"free"})).matches).toBe(false);
 expect(matchAdmission(a,normaliseAdmissionFilter({maxPence:800})).matches).toBe(false);
 expect(matchAdmission(a,normaliseAdmissionFilter({maxPence:800,includeUnknown:true})).certainty).toBe("unknown");
 expect(matchAdmission(a,normaliseAdmissionFilter({maxPence:1500})).certainty).toBe("exact");
 expect(validateEventData(eventCatalog,[calendarData]).errors).toEqual([]);
});
