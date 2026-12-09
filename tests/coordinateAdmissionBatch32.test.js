/** @jest-environment node */
import {eventCatalog} from "../js/data/eventCatalog.js";
import {calendarData} from "../js/data/2027/calendar.js";
import {buildOccurrenceIndex} from "../js/core/occurrenceIndex.js";
import {resolvedGeography,matchGeography,normaliseGeographyFilter} from "../js/core/geographyFilter.js";
import {matchAdmission,normaliseAdmissionFilter} from "../js/core/admissionFilter.js";
import {validateEventData} from "../scripts/validation/eventData.js";
test("Old Spitalfields building point is scoped to four named market series",()=>{
 const index=buildOccurrenceIndex(calendarData),point={latitude:51.519661,longitude:-0.075359},boroughId="E09000030";
 const filter=normaliseGeographyFilter({boroughIds:[boroughId],radius:{origin:point,miles:0.25}});
 for(const id of ["oldSpitalfieldsDailyMarket","oldSpitalfieldsAntiquesMarket","oldSpitalfieldsVinylMarket","urbanMakersSpitalfields"]){
  const e=eventCatalog[id];
  expect(resolvedGeography(e)).toEqual({boroughId,point});
  expect(resolvedGeography({...e,location:"Other venue"})).toEqual({boroughId:null,point:null});
  const rows=index.occurrences.filter(o=>o.eventId===id);
  expect(rows.length).toBeGreaterThan(0);
  for(const row of rows)expect(matchGeography(row.event,filter).matches).toBe(true);
 }
});
test("public fair tariffs preserve audience restrictions and unknown mandatory fees",()=>{
 const index=buildOccurrenceIndex(calendarData),free=normaliseAdmissionFilter({status:"free"}),paid=normaliseAdmissionFilter({status:"paid"});
 for(const id of ["freshArtFair","collectFair"]){
  const rows=index.occurrences.filter(o=>o.eventId===id);
  expect(rows.length).toBe(3);
  for(const row of rows){
   expect(matchAdmission(row.event.admission,free).matches).toBe(false);
   expect(matchAdmission(row.event.admission,paid).matches).toBe(true);
  }
 }
 const a=eventCatalog.freshArtFair.admission,b=eventCatalog.collectFair.admission;
 expect(matchAdmission(a,normaliseAdmissionFilter({maxPence:800})).matches).toBe(false);
 expect(matchAdmission(a,normaliseAdmissionFilter({maxPence:800,includeUnknown:true})).certainty).toBe("unknown");
 expect(matchAdmission(a,normaliseAdmissionFilter({maxPence:1500})).certainty).toBe("exact");
 expect(matchAdmission(b,normaliseAdmissionFilter({maxPence:2000,includeUnknown:true})).matches).toBe(false);
 expect(matchAdmission(b,normaliseAdmissionFilter({maxPence:2500,includeUnknown:true})).certainty).toBe("unknown");
 expect(validateEventData(eventCatalog,[calendarData]).errors).toEqual([]);
});
