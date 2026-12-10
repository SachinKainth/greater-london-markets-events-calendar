/** @jest-environment node */
import {eventCatalog} from "../js/data/eventCatalog.js";
import {calendarData} from "../js/data/2027/calendar.js";
import {buildOccurrenceIndex} from "../js/core/occurrenceIndex.js";
import {resolvedGeography,matchGeography,normaliseGeographyFilter} from "../js/core/geographyFilter.js";
test("FHRS shared market reference points match the recorded venue and recurring dates",()=>{
 const rows=buildOccurrenceIndex(calendarData).occurrences;
 for(const [id,latitude,longitude] of [["nagsHeadIndoorMarket",51.558318,-0.11825],["blueMarket",51.492729,-0.063935]]){
  const e=eventCatalog[id],point={latitude,longitude};
  expect(resolvedGeography(e).point).toEqual(point);
  expect(resolvedGeography({...e,location:"Other venue"}).point).toBeNull();
  const matches=rows.filter(r=>r.eventId===id);
  expect(matches.length).toBeGreaterThan(0);
  for(const row of matches)expect(matchGeography(row.event,normaliseGeographyFilter({radius:{origin:point,miles:0.25}})).matches).toBe(true);
 }
});
