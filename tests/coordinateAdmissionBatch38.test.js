/** @jest-environment node */
import {eventCatalog} from "../js/data/eventCatalog.js";
import {calendarData} from "../js/data/2027/calendar.js";
import {buildOccurrenceIndex} from "../js/core/occurrenceIndex.js";
import {resolvedGeography,matchGeography,normaliseGeographyFilter} from "../js/core/geographyFilter.js";
import {matchAdmission,normaliseAdmissionFilter} from "../js/core/admissionFilter.js";
import {validateEventData} from "../scripts/validation/eventData.js";
test("Goldsmiths building point reaches all twelve fair dates",()=>{
 const index=buildOccurrenceIndex(calendarData),point={latitude:51.515671,longitude:-0.095893},boroughId="E09000001";
 const e=eventCatalog.goldsmithsFair;
 expect(resolvedGeography(e)).toEqual({boroughId,point});
 expect(resolvedGeography({...e,location:"Another venue"})).toEqual({boroughId:null,point:null});
 const rows=index.occurrences.filter(o=>o.eventId==="goldsmithsFair");
 expect(rows).toHaveLength(12);
 for(const row of rows)expect(matchGeography(row.event,normaliseGeographyFilter({boroughIds:[boroughId],radius:{origin:point,miles:0.25}})).matches).toBe(true);
});
test("Travel Show single ticket basket and winter-only Decorative Fair tariffs",()=>{
 const index=buildOccurrenceIndex(calendarData),free=normaliseAdmissionFilter({status:"free",maxPence:0});
 const travel=index.occurrences.filter(o=>o.eventId==="destinationsTravelShow");
 expect(travel).toHaveLength(4);
 for(const row of travel){
  expect(matchAdmission(row.event.admission,normaliseAdmissionFilter({minPence:1350,maxPence:1350})).certainty).toBe("exact");
  expect(matchAdmission(row.event.admission,normaliseAdmissionFilter({maxPence:1200})).matches).toBe(false);
  expect(matchAdmission(row.event.admission,free).matches).toBe(false);
 }
 const deco=index.occurrences.filter(o=>o.eventId==="decorativeFair");
 expect(deco).toHaveLength(18);
 expect(eventCatalog.decorativeFair.admission).toBeUndefined();
 for(const row of deco){
  if(row.date.startsWith("2027-01-")){
   expect(matchAdmission(row.event.admission,free).options.map(o=>o.session)).toEqual(["From 16:00"]);
   expect(row.event.admission.options[0].price.amountPence).toBe(row.date==="2027-01-19"?2000:1000);
  }else expect(matchAdmission(row.event.admission).status).toBe("unknown");
 }
 expect(validateEventData(eventCatalog,[calendarData]).errors).toEqual([]);
});
