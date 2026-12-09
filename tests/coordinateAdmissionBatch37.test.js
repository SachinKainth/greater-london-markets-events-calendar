/** @jest-environment node */
import {eventCatalog} from "../js/data/eventCatalog.js";
import {calendarData} from "../js/data/2027/calendar.js";
import {buildOccurrenceIndex} from "../js/core/occurrenceIndex.js";
import {resolvedGeography,matchGeography,normaliseGeographyFilter} from "../js/core/geographyFilter.js";
import {matchAdmission,normaliseAdmissionFilter} from "../js/core/admissionFilter.js";
import {validateEventData} from "../scripts/validation/eventData.js";
test("two Judy's venue points are location scoped and reach actual occurrences",()=>{
 const index=buildOccurrenceIndex(calendarData);
 for(const [id,boroughId,point] of [["judysRegentsPark","E09000007",{latitude:51.538100,longitude:-0.149363}],["judysWandsworth","E09000032",{latitude:51.453309,longitude:-0.174557}]]){
  const e=eventCatalog[id],filter=normaliseGeographyFilter({boroughIds:[boroughId],radius:{origin:point,miles:0.25}});
  expect(resolvedGeography(e)).toEqual({boroughId,point});
  expect(resolvedGeography({...e,location:"Another venue"})).toEqual({boroughId:null,point:null});
  const rows=index.occurrences.filter(o=>o.eventId===id);
  expect(rows).toHaveLength(1);
  expect(matchGeography(rows[0].event,filter).matches).toBe(true);
 }
});
test("dated admission options preserve fee and audience uncertainty",()=>{
 const index=buildOccurrenceIndex(calendarData);
 for(const [id,date,filter,status] of [["judysRegentsPark","2027-03-06",normaliseAdmissionFilter({maxPence:300,includeUnknown:true}),"paid"],["kensingtonAntiques","2027-05-30",normaliseAdmissionFilter({minPence:600,maxPence:600}),"paid"],["goEastVintage","2027-01-23",normaliseAdmissionFilter({status:"free",maxPence:0}),"free"]]){
  const rows=index.occurrences.filter(o=>o.eventId===id);
  expect(rows).toHaveLength(1);
  expect(rows[0].date).toBe(date);
  expect(matchAdmission(rows[0].event.admission,filter)).toMatchObject({matches:true,status});
 }
 expect(matchAdmission(eventCatalog.judysRegentsPark.admission,normaliseAdmissionFilter({maxPence:300})).matches).toBe(false);
 expect(matchAdmission(eventCatalog.judysRegentsPark.admission,normaliseAdmissionFilter({status:"free"})).matches).toBe(false);
 expect(matchAdmission(eventCatalog.judysWandsworth.admission).status).toBe("unknown");
 expect(validateEventData(eventCatalog,[calendarData]).errors).toEqual([]);
});
