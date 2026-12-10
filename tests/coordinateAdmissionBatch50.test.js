/** @jest-environment node */
import {eventCatalog} from "../js/data/eventCatalog.js";
import {calendarData} from "../js/data/2027/calendar.js";
import {buildOccurrenceIndex} from "../js/core/occurrenceIndex.js";
import {resolvedGeography,matchGeography,normaliseGeographyFilter} from "../js/core/geographyFilter.js";
import {matchAdmission,normaliseAdmissionFilter} from "../js/core/admissionFilter.js";
import {validateEventData} from "../scripts/validation/eventData.js";
test("four expanded FHRS matches use named venue points and keep outdoor candidates unknown",()=>{
 const index=buildOccurrenceIndex(calendarData);
 for(const [id,latitude,longitude] of [["vipRecordWembley",51.5605177,-0.2803927],["veganFestivalKingston",51.375532,-0.296306],["saladDaysSampleSale",51.496206,-0.0471534],["wimbledonArtFair",51.432639,-0.1882553]]){
  const event=eventCatalog[id],point={latitude,longitude},boroughId=event.geography.borough.id;
  expect(resolvedGeography(event)).toEqual({boroughId,point});
  const rows=index.occurrences.filter(o=>o.eventId===id);
  expect(rows.length).toBeGreaterThan(0);
  for(const row of rows)expect(matchGeography(row.event,normaliseGeographyFilter({boroughIds:[boroughId],radius:{origin:point,miles:0.25}})).matches).toBe(true);
  expect(resolvedGeography({...event,location:"Other venue"}).point).toBeNull();
 }
 for(const id of ["newAddingtonMarket","actonGeneralMarket","artificationXmasMarket","lowerMarshMarket","lfmIslington","foodiesFestival"])expect(resolvedGeography(eventCatalog[id]).point).toBeNull();
 expect(resolvedGeography(eventCatalog.guildhallPancakeRaces).point).toEqual({latitude:51.515611,longitude:-0.092163});
 expect(resolvedGeography(eventCatalog.queensCrescentMarket).point).toEqual({latitude:51.550085,longitude:-0.151332});
 const sale=index.occurrences.filter(o=>o.eventId==="saladDaysSampleSale");
 expect(sale).toHaveLength(2);
 for(const row of sale)expect(matchAdmission(row.event.admission,normaliseAdmissionFilter({status:"free",maxPence:0})).matches).toBe(true);
 expect(validateEventData(eventCatalog,[calendarData]).errors).toEqual([]);
});
