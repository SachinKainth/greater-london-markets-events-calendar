/** @jest-environment node */
import {eventCatalog} from "../js/data/eventCatalog.js";
import {calendarData} from "../js/data/2027/calendar.js";
import {buildOccurrenceIndex} from "../js/core/occurrenceIndex.js";
import {resolvedGeography,matchGeography,normaliseGeographyFilter} from "../js/core/geographyFilter.js";
import {matchAdmission,normaliseAdmissionFilter} from "../js/core/admissionFilter.js";
import {validateEventData} from "../scripts/validation/eventData.js";
test("catalogue admission prices and Firsts date-specific prices retain scope",()=>{
 const index=buildOccurrenceIndex(calendarData),free=normaliseAdmissionFilter({status:"free"});
 for(const [id,amount] of [["richmondMayCraftFair",0],["canopyMarket",0],["veganFestivalKingston",550],["veganFestivalWalthamstow",650],["mindBodySoulExperience",2000]]){
  const rows=index.occurrences.filter(o=>o.eventId===id);
  expect(rows.length).toBeGreaterThan(0);
  for(const row of rows){
   expect(row.event.admission.options[0].price.amountPence).toBe(amount);
   expect(matchAdmission(row.event.admission,free).matches).toBe(amount===0);
  }
 }
 const firsts=index.occurrences.filter(o=>o.eventId==="firstsLondon");
 expect(firsts).toHaveLength(4);
 const amounts={"2027-05-20":6000,"2027-05-21":1000,"2027-05-22":500,"2027-05-23":0};
 expect(eventCatalog.firstsLondon.admission).toBeUndefined();
 for(const row of firsts){
  expect(row.event.admission.options[0].price.amountPence).toBe(amounts[row.date]);
  expect(matchAdmission(row.event.admission,free).matches).toBe(row.date==="2027-05-23");
 }
 for(const [id,latitude,longitude] of [["danishFair",51.533777,-0.146641],["tudorBarnWeddingShowcase",51.457024,0.049022],["firstsLondon",51.490642,-0.158776],["britishArtFair",51.490642,-0.158776]]){
  const event=eventCatalog[id],point={latitude,longitude},boroughId=event.geography.borough.id;
  expect(resolvedGeography(event)).toEqual({boroughId,point});
  expect(matchGeography(event,normaliseGeographyFilter({boroughIds:[boroughId],radius:{origin:point,miles:0.25}})).matches).toBe(true);
  expect(resolvedGeography({...event,location:"Another venue"})).toEqual({boroughId:null,point:null});
 }
 expect(validateEventData(eventCatalog,[calendarData]).errors).toEqual([]);
});
