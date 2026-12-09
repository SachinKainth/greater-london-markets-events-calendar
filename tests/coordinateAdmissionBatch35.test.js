/** @jest-environment node */
import {eventCatalog} from "../js/data/eventCatalog.js";
import {calendarData} from "../js/data/2027/calendar.js";
import {buildOccurrenceIndex} from "../js/core/occurrenceIndex.js";
import {resolvedGeography,matchGeography,normaliseGeographyFilter} from "../js/core/geographyFilter.js";
import {matchAdmission,normaliseAdmissionFilter} from "../js/core/admissionFilter.js";
import {validateEventData} from "../scripts/validation/eventData.js";
test("Judy's venue points are location-scoped and reach actual occurrences",()=>{
 const index=buildOccurrenceIndex(calendarData),boroughId="E09000033";
 for(const [id,point] of [["judysMarylebone",{latitude:51.524355,longitude:-0.159954}],["judysHydePark",{latitude:51.515431,longitude:-0.168327}]]){
  const event=eventCatalog[id],filter=normaliseGeographyFilter({boroughIds:[boroughId],radius:{origin:point,miles:0.25}});
  expect(resolvedGeography(event)).toEqual({boroughId,point});
  expect(resolvedGeography({...event,location:"Another venue"})).toEqual({boroughId:null,point:null});
  const rows=index.occurrences.filter(o=>o.eventId===id);
  expect(rows.length).toBeGreaterThan(0);
  for(const row of rows)expect(matchGeography(row.event,filter).matches).toBe(true);
 }
});
test("standing free entry and Marylebone time-limited free option",()=>{
 const index=buildOccurrenceIndex(calendarData),free=normaliseAdmissionFilter({status:"free",maxPence:0});
 for(const id of ["ealingRecordFair","alfiesAntiques","hallPlaceFarmers","judysMarylebone"]){
  const rows=index.occurrences.filter(o=>o.eventId===id);
  expect(rows.length).toBeGreaterThan(0);
  for(const row of rows)expect(matchAdmission(row.event.admission,free).matches).toBe(true);
 }
 const mary=eventCatalog.judysMarylebone.admission;
 expect(matchAdmission(mary,free).options.map(o=>o.session)).toEqual(["From 15:00 only"]);
 expect(matchAdmission(mary,normaliseAdmissionFilter({minPence:400,maxPence:400})).certainty).toBe("exact");
 expect(matchAdmission(eventCatalog.judysHydePark.admission).status).toBe("unknown");
 expect(resolvedGeography(eventCatalog.ealingRecordFair).point).toBeNull();
 expect(validateEventData(eventCatalog,[calendarData]).errors).toEqual([]);
});
