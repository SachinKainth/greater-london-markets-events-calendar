/** @jest-environment node */
import {eventCatalog} from "../js/data/eventCatalog.js";
import {calendarData} from "../js/data/2027/calendar.js";
import {buildOccurrenceIndex} from "../js/core/occurrenceIndex.js";
import {resolvedGeography,matchGeography,normaliseGeographyFilter} from "../js/core/geographyFilter.js";
import {matchAdmission} from "../js/core/admissionFilter.js";
import {validateEventData} from "../scripts/validation/eventData.js";
test("Future Icons 2027 venue reference is scoped to Tab Centre, not the 2026 venue or price",()=>{
 const point={latitude:51.527376,longitude:-0.07587},boroughId="E09000030";
 const rows=buildOccurrenceIndex(calendarData).occurrences.filter(o=>o.eventId==="futureIconsSelects");
 expect(rows).toHaveLength(4);
 for(const row of rows){
  expect(resolvedGeography(row.event)).toEqual({boroughId,point});
  expect(matchGeography(row.event,normaliseGeographyFilter({boroughIds:[boroughId],radius:{origin:point,miles:0.25}})).matches).toBe(true);
  expect(matchAdmission(row.event.admission).status).toBe("unknown");
 }
 expect(resolvedGeography({...eventCatalog.futureIconsSelects,location:"83 Rivington Street"}).point).toBeNull();
 expect(validateEventData(eventCatalog,[calendarData]).errors).toEqual([]);
});
