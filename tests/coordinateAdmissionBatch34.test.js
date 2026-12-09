/** @jest-environment node */
import {eventCatalog} from "../js/data/eventCatalog.js";
import {calendarData} from "../js/data/2027/calendar.js";
import {buildOccurrenceIndex} from "../js/core/occurrenceIndex.js";
import {resolvedGeography,matchGeography,normaliseGeographyFilter} from "../js/core/geographyFilter.js";
import {matchAdmission,normaliseAdmissionFilter} from "../js/core/admissionFilter.js";
import {validateEventData} from "../scripts/validation/eventData.js";
test("Westminster venue reference points remain location scoped",()=>{
 const index=buildOccurrenceIndex(calendarData),boroughId="E09000033";
 for(const [id,point] of [["graysAntiqueMarket",{latitude:51.513601,longitude:-0.148541}],["frockMeVictoria",{latitude:51.494497,longitude:-0.134736}],["independentSchoolsShowSpring",{latitude:51.494497,longitude:-0.134736}]]){
  const e=eventCatalog[id],filter=normaliseGeographyFilter({boroughIds:[boroughId],radius:{origin:point,miles:0.25}});
  expect(resolvedGeography(e)).toEqual({boroughId,point});
  expect(resolvedGeography({...e,location:"Another venue"})).toEqual({boroughId:null,point:null});
  const rows=index.occurrences.filter(o=>o.eventId===id);
  expect(rows.length).toBeGreaterThan(0);
  for(const row of rows)expect(matchGeography(row.event,filter).matches).toBe(true);
 }
});
test("free registered Spring Show admission does not imply free vintage fair admission",()=>{
 const rows=buildOccurrenceIndex(calendarData).occurrences.filter(o=>o.eventId==="independentSchoolsShowSpring");
 expect(rows.map(o=>o.date)).toEqual(["2027-03-04"]);
 const free=normaliseAdmissionFilter({status:"free",maxPence:0});
 expect(matchAdmission(rows[0].event.admission,free).matches).toBe(true);
 expect(matchAdmission(eventCatalog.frockMeVictoria.admission,free).matches).toBe(false);
 expect(validateEventData(eventCatalog,[calendarData]).errors).toEqual([]);
});
