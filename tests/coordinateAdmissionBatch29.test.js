/** @jest-environment node */
import {eventCatalog} from "../js/data/eventCatalog.js";
import {calendarData} from "../js/data/2027/calendar.js";
import {buildOccurrenceIndex} from "../js/core/occurrenceIndex.js";
import {resolvedGeography,matchGeography,normaliseGeographyFilter} from "../js/core/geographyFilter.js";
import {matchAdmission,normaliseAdmissionFilter} from "../js/core/admissionFilter.js";
import {validateEventData} from "../scripts/validation/eventData.js";
test("Marylebone building reference point is location scoped",()=>{
 const e=eventCatalog.oldMaryleboneWeddingShowcase;
 const point={latitude:51.521326,longitude:-0.160004};
 expect(resolvedGeography(e)).toEqual({boroughId:"E09000033",point});
 expect(matchGeography(e,normaliseGeographyFilter({boroughIds:["E09000033"],radius:{origin:point,miles:0.25}})).matches).toBe(true);
 expect(resolvedGeography({...e,location:"Different venue"})).toEqual({boroughId:null,point:null});
});
test("Horniman and Docklands free admission matches resolved 2027 occurrences without inferred coordinates",()=>{
 const index=buildOccurrenceIndex(calendarData),free=normaliseAdmissionFilter({status:"free",maxPence:0});
 for(const id of ["hornimanMarket","docklandsLunarNewYear"]){
  const rows=index.occurrences.filter(o=>o.eventId===id);
  expect(rows.length).toBeGreaterThan(0);
  if(id==="docklandsLunarNewYear")expect(rows.map(o=>o.date)).toEqual(["2027-02-06","2027-02-07"]);
  for(const row of rows){
   expect(matchAdmission(row.event.admission,free).matches).toBe(true);
   expect(resolvedGeography(row.event).point).toBeNull();
  }
 }
 expect(validateEventData(eventCatalog,[calendarData]).errors).toEqual([]);
});
