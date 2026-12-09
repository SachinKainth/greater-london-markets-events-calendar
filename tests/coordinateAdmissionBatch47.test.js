/** @jest-environment node */
import {eventCatalog} from "../js/data/eventCatalog.js";
import {calendarData} from "../js/data/2027/calendar.js";
import {buildOccurrenceIndex} from "../js/core/occurrenceIndex.js";
import {resolvedGeography,matchGeography,normaliseGeographyFilter} from "../js/core/geographyFilter.js";
import {validateEventData} from "../scripts/validation/eventData.js";
test("reconciled Calthorpe premises point matches actual venue, not unmatched farm retailer",()=>{
 const point={latitude:51.5268381,longitude:-0.1179199},boroughId="E09000007";
 const rows=buildOccurrenceIndex(calendarData).occurrences.filter(o=>o.eventId==="calthorpeFleaMarket");
 expect(rows.length).toBeGreaterThan(0);
 for(const row of rows){
  expect(resolvedGeography(row.event)).toEqual({boroughId,point});
  expect(matchGeography(row.event,normaliseGeographyFilter({boroughIds:[boroughId],radius:{origin:point,miles:0.25}})).matches).toBe(true);
 }
 expect(resolvedGeography({...eventCatalog.calthorpeFleaMarket,location:"Other venue"}).point).toBeNull();
 expect(resolvedGeography(eventCatalog.stepneyCityFarmFarmersMarket).point).toBeNull();
 expect(validateEventData(eventCatalog,[calendarData]).errors).toEqual([]);
});
