/** @jest-environment node */
import {eventCatalog} from "../js/data/eventCatalog.js";
import {calendarData} from "../js/data/2027/calendar.js";
import {buildOccurrenceIndex} from "../js/core/occurrenceIndex.js";
import {resolvedGeography,matchGeography,normaliseGeographyFilter} from "../js/core/geographyFilter.js";
test("reviewed named FHRS premises points support recurring venue filters",()=>{
 const rows=buildOccurrenceIndex(calendarData).occurrences;
 for(const [id,latitude,longitude] of [["netilMarket",51.53757,-0.058628],["hampsteadCommunityMarket",51.555473,-0.176229],["hampsteadSaturdayIndoorMarket",51.555473,-0.176229],["ryeLaneIndoorMarket",51.471253,-0.06974]]){
  const e=eventCatalog[id],point={latitude,longitude};
  expect(resolvedGeography(e).point).toEqual(point);
  expect(resolvedGeography({...e,location:"Other venue"}).point).toBeNull();
  const events=rows.filter(r=>r.eventId===id);
  expect(events.length).toBeGreaterThan(0);
  for(const row of events)expect(matchGeography(row.event,normaliseGeographyFilter({radius:{origin:point,miles:0.25}})).matches).toBe(true);
 }
});
