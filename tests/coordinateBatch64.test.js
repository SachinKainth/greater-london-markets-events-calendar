/** @jest-environment node */
import {eventCatalog} from "../js/data/eventCatalog.js";
import {calendarData} from "../js/data/2027/calendar.js";
import {buildOccurrenceIndex} from "../js/core/occurrenceIndex.js";
import {resolvedGeography,matchGeography,normaliseGeographyFilter} from "../js/core/geographyFilter.js";
test("Trafalgar Christmas market uses the established square point",()=>{
 const point={latitude:51.508006,longitude:-0.128089};
 const rows=buildOccurrenceIndex(calendarData).occurrences.filter(r=>r.eventId==="trafalgarChristmasMarket");
 expect(rows).toHaveLength(3);
 for(const {event} of rows){
  expect(resolvedGeography(event)).toEqual({boroughId:"E09000033",point});
  expect(matchGeography(event,normaliseGeographyFilter({boroughIds:["E09000033"],radius:{origin:point,miles:0.25}})).matches).toBe(true);
  expect(resolvedGeography({...event,location:"Another venue"})).toEqual({boroughId:null,point:null});
 }
 expect(resolvedGeography(eventCatalog.stPatricksFestival).point).toEqual(point);
});
