/** @jest-environment node */
import {eventCatalog} from "../js/data/eventCatalog.js";
import {calendarData} from "../js/data/2027/calendar.js";
import {buildOccurrenceIndex} from "../js/core/occurrenceIndex.js";
import {resolvedGeography,matchGeography,normaliseGeographyFilter} from "../js/core/geographyFilter.js";
test("reviewed recurring market site points resolve across matching occurrences",()=>{
 const index=buildOccurrenceIndex(calendarData);
 for(const [id,latitude,longitude] of [["chrispStreetMarket",51.512408,-0.014054],["brixtonVillageMarketRow",51.461906,-0.113233],["beresfordSquareMarket",51.491339,0.069619]]){
  const e=eventCatalog[id],point={latitude,longitude};
  expect(resolvedGeography(e).point).toEqual(point);
  expect(resolvedGeography({...e,location:"Different venue"}).point).toBeNull();
  const rows=index.occurrences.filter(o=>o.eventId===id);
  expect(rows.length).toBeGreaterThan(0);
  for(const row of rows)expect(matchGeography(row.event,normaliseGeographyFilter({radius:{origin:point,miles:0.25}})).matches).toBe(true);
 }
});
