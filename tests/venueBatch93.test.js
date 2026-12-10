/** @jest-environment node */
import {eventCatalog} from "../js/data/eventCatalog.js";
import {calendarData} from "../js/data/2027/calendar.js";
import {buildOccurrenceIndex} from "../js/core/occurrenceIndex.js";
import {resolvedGeography,matchGeography,normaliseGeographyFilter} from "../js/core/geographyFilter.js";
test("South Harrow venue point is separately scoped to annual location and matches recurring dates",()=>{
 const point={latitude:51.565102,longitude:-0.353011};
 const e=eventCatalog.southHarrowIndoorMarket;
 expect(resolvedGeography(e).point).toEqual(point);
 expect(resolvedGeography({...e,location:"Other venue"}).point).toBeNull();
 const rows=buildOccurrenceIndex(calendarData).occurrences.filter(r=>r.eventId==="southHarrowIndoorMarket");
 expect(rows.length).toBeGreaterThan(0);
 for(const row of rows)expect(matchGeography(row.event,normaliseGeographyFilter({radius:{origin:point,miles:0.25}})).matches).toBe(true);
});
