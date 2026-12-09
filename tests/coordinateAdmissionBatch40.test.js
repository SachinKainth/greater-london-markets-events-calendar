/** @jest-environment node */
import {eventCatalog} from "../js/data/eventCatalog.js";
import {calendarData} from "../js/data/2027/calendar.js";
import {buildOccurrenceIndex} from "../js/core/occurrenceIndex.js";
import {resolvedGeography,matchGeography,normaliseGeographyFilter} from "../js/core/geographyFilter.js";
import {matchAdmission,normaliseAdmissionFilter} from "../js/core/admissionFilter.js";
import {validateEventData} from "../scripts/validation/eventData.js";
test("Gaming Market door price and Treasure House preview remain session scoped",()=>{
 const index=buildOccurrenceIndex(calendarData);
 const gaming=index.occurrences.filter(o=>o.eventId==="londonGamingMarket");
 expect(gaming).toHaveLength(1);
 expect(matchAdmission(gaming[0].event.admission,normaliseAdmissionFilter({minPence:500,maxPence:500})).certainty).toBe("exact");
 expect(matchAdmission(gaming[0].event.admission,normaliseAdmissionFilter({status:"free"})).matches).toBe(false);
 const rows=index.occurrences.filter(o=>o.eventId==="treasureHouseFair");
 expect(rows).toHaveLength(7);
 for(const row of rows){
  expect(row.event.admission.options[0].price.amountPence).toBe(row.date==="2027-06-23"?10000:2500);
  expect(matchAdmission(row.event.admission,normaliseAdmissionFilter({status:"free"})).matches).toBe(false);
 }
 const event=eventCatalog.ruislipDuckPondMarket,point={latitude:51.578134,longitude:-0.428720},boroughId="E09000017";
 expect(resolvedGeography(event)).toEqual({boroughId,point});
 expect(resolvedGeography({...event,location:"Another venue"})).toEqual({boroughId:null,point:null});
 expect(matchGeography(event,normaliseGeographyFilter({boroughIds:[boroughId],radius:{origin:point,miles:0.25}})).matches).toBe(true);
 expect(validateEventData(eventCatalog,[calendarData]).errors).toEqual([]);
});
