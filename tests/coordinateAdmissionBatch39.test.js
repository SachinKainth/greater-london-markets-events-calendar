/** @jest-environment node */
import {eventCatalog} from "../js/data/eventCatalog.js";
import {calendarData} from "../js/data/2027/calendar.js";
import {buildOccurrenceIndex} from "../js/core/occurrenceIndex.js";
import {resolvedGeography,matchGeography,normaliseGeographyFilter} from "../js/core/geographyFilter.js";
import {matchAdmission,normaliseAdmissionFilter} from "../js/core/admissionFilter.js";
import {validateEventData} from "../scripts/validation/eventData.js";
test("Enfield adult cash admission, free child entry and free exhibitions",()=>{
 const index=buildOccurrenceIndex(calendarData);
 const free=normaliseAdmissionFilter({status:"free",maxPence:0});
 const enfield=index.occurrences.filter(o=>o.eventId==="littleChildrensMarketEnfield");
 expect(enfield).toHaveLength(1);
 expect(matchAdmission(enfield[0].event.admission,normaliseAdmissionFilter({minPence:250,maxPence:250})).certainty).toBe("exact");
 expect(matchAdmission(enfield[0].event.admission,free).matches).toBe(false);
 for(const [id,count] of [["southbankWinterLight",10],["asianaBridalShow",1]]){
  const rows=index.occurrences.filter(o=>o.eventId===id);
  expect(rows).toHaveLength(count);
  for(const row of rows)expect(matchAdmission(row.event.admission,free).matches).toBe(true);
 }
 const event=eventCatalog.asianaBridalShow,point={latitude:51.509895,longitude:-0.120215},boroughId="E09000033";
 expect(resolvedGeography(event)).toEqual({boroughId,point});
 expect(resolvedGeography({...event,location:"Another venue"})).toEqual({boroughId:null,point:null});
 expect(matchGeography(event,normaliseGeographyFilter({boroughIds:[boroughId],radius:{origin:point,miles:0.25}})).matches).toBe(true);
 expect(validateEventData(eventCatalog,[calendarData]).errors).toEqual([]);
});
