/** @jest-environment node */
import {eventCatalog} from "../js/data/eventCatalog.js";
import {calendarData} from "../js/data/2027/calendar.js";
import {buildOccurrenceIndex} from "../js/core/occurrenceIndex.js";
import {resolvedGeography,matchGeography,normaliseGeographyFilter} from "../js/core/geographyFilter.js";
import {matchAdmission,normaliseAdmissionFilter} from "../js/core/admissionFilter.js";
import {validateEventData} from "../scripts/validation/eventData.js";
test("dated organiser admission prices and Venue 28 reference point",()=>{
 const index=buildOccurrenceIndex(calendarData);
 for(const [id,dates,amount] of [["venue28WeddingFair",["2027-03-14"],0],["diyArtMarketPeckham",["2027-02-13"],200],["groundworkFlowerMarket",["2027-02-13","2027-02-14"],0],["independentCeramicsPeckham",["2027-02-14","2027-09-11","2027-09-12","2027-12-04","2027-12-05"],200]]){
  const rows=index.occurrences.filter(o=>o.eventId===id);
  expect(rows.map(o=>o.date).sort()).toEqual(dates);
  for(const row of rows){
   expect(matchAdmission(row.event.admission,normaliseAdmissionFilter({minPence:amount,maxPence:amount})).certainty).toBe("exact");
   expect(matchAdmission(row.event.admission,normaliseAdmissionFilter({status:"free"})).matches).toBe(amount===0);
  }
 }
 const event=eventCatalog.venue28WeddingFair,point={latitude:51.408693,longitude:-0.038021},boroughId="E09000006";
 expect(resolvedGeography(event)).toEqual({boroughId,point});
 expect(matchGeography(event,normaliseGeographyFilter({boroughIds:[boroughId],radius:{origin:point,miles:0.25}})).matches).toBe(true);
 expect(resolvedGeography({...event,location:"Other venue"})).toEqual({boroughId:null,point:null});
 expect(validateEventData(eventCatalog,[calendarData]).errors).toEqual([]);
});
