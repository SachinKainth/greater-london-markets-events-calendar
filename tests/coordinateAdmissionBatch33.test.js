/** @jest-environment node */
import {eventCatalog} from "../js/data/eventCatalog.js";
import {calendarData} from "../js/data/2027/calendar.js";
import {buildOccurrenceIndex} from "../js/core/occurrenceIndex.js";
import {resolvedGeography,matchGeography,normaliseGeographyFilter} from "../js/core/geographyFilter.js";
import {matchAdmission,normaliseAdmissionFilter} from "../js/core/admissionFilter.js";
import {validateEventData} from "../scripts/validation/eventData.js";
test("Lewisham named venue points reach the published occurrences",()=>{
 const index=buildOccurrenceIndex(calendarData),boroughId="E09000023";
 for(const [id,point] of [["slcMansion",{latitude:51.418613,longitude:-0.018813}],["slcNewCross",{latitude:51.474270,longitude:-0.035439}]]){
  const event=eventCatalog[id],filter=normaliseGeographyFilter({boroughIds:[boroughId],radius:{origin:point,miles:0.25}});
  expect(resolvedGeography(event)).toEqual({boroughId,point});
  expect(resolvedGeography({...event,location:"Another venue"})).toEqual({boroughId:null,point:null});
  const rows=index.occurrences.filter(o=>o.eventId===id);
  expect(rows.length).toBeGreaterThan(0);
  for(const row of rows)expect(matchGeography(row.event,filter).matches).toBe(true);
 }
});
test("independent free market policies and Collect concessions preserve search semantics",()=>{
 const index=buildOccurrenceIndex(calendarData),free=normaliseAdmissionFilter({status:"free",maxPence:0});
 for(const id of ["oldSpitalfieldsAntiquesMarket","urbanMakersSpitalfields"]){
  const rows=index.occurrences.filter(o=>o.eventId===id);
  expect(rows.length).toBeGreaterThan(0);
  for(const row of rows)expect(matchAdmission(row.event.admission,free).matches).toBe(true);
 }
 const admission=eventCatalog.collectFair.admission;
 expect(admission.options).toHaveLength(7);
 expect(admission.options.filter(o=>o.status==="free").every(o=>o.audience!=="general")).toBe(true);
 expect(matchAdmission(admission,free).matches).toBe(false);
 expect(matchAdmission(admission,normaliseAdmissionFilter({maxPence:2000,includeUnknown:true})).matches).toBe(false);
 expect(validateEventData(eventCatalog,[calendarData]).errors).toEqual([]);
});
