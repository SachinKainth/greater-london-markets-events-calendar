/** @jest-environment node */
import {eventCatalog} from "../js/data/eventCatalog.js";
import {calendarData} from "../js/data/2027/calendar.js";
import {buildOccurrenceIndex} from "../js/core/occurrenceIndex.js";
import {resolvedGeography,matchGeography,normaliseGeographyFilter} from "../js/core/geographyFilter.js";
import {matchAdmission,normaliseAdmissionFilter} from "../js/core/admissionFilter.js";
import {validateEventData} from "../scripts/validation/eventData.js";
test("four dated civic festivals and two markets have explicit free admission",()=>{
 const index=buildOccurrenceIndex(calendarData);
 const free=normaliseAdmissionFilter({status:"free",maxPence:0});
 for(const id of ["stPatricksFestival","vaisakhiSquare","eidSquare","blackOnSquare","coventGardenAppleMarket","coventGardenEastColonnadeMarket"]){
  const rows=index.occurrences.filter(o=>o.eventId===id);
  expect(rows.length).toBeGreaterThan(0);
  for(const row of rows)expect(matchAdmission(row.event.admission,free).matches).toBe(true);
 }
 for(const id of ["stPatricksFestival","vaisakhiSquare","eidSquare","blackOnSquare","crownGreyhoundWeddingFair"]){
  const e=eventCatalog[id];
  const pub=id==="crownGreyhoundWeddingFair";
  const point=pub?{latitude:51.449357,longitude:-0.084679}:{latitude:51.508006,longitude:-0.128089};
  const boroughId=pub?"E09000028":"E09000033";
  expect(resolvedGeography(e)).toEqual({boroughId,point});
  expect(matchGeography(e,normaliseGeographyFilter({boroughIds:[boroughId],radius:{origin:point,miles:0.25}})).matches).toBe(true);
  expect(resolvedGeography({...e,location:"Another venue"})).toEqual({boroughId:null,point:null});
 }
 expect(matchAdmission(eventCatalog.crownGreyhoundWeddingFair.admission).status).toBe("unknown");
 expect(matchAdmission(eventCatalog.gardenMuseumPlantFair.admission).status).toBe("unknown");
 expect(validateEventData(eventCatalog,[calendarData]).errors).toEqual([]);
});
