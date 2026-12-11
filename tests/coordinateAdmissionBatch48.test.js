/** @jest-environment node */
import {eventCatalog} from "../js/data/eventCatalog.js";
import {calendarData} from "../js/data/2027/calendar.js";
import {buildOccurrenceIndex} from "../js/core/occurrenceIndex.js";
import {resolvedGeography,matchGeography,normaliseGeographyFilter} from "../js/core/geographyFilter.js";
import {matchAdmission,normaliseAdmissionFilter} from "../js/core/admissionFilter.js";
import {validateEventData} from "../scripts/validation/eventData.js";
test("eight reviewed matches use venue-scoped reference points",()=>{
 const index=buildOccurrenceIndex(calendarData);
 for(const [id,latitude,longitude] of [["londonAnimeGamingCon",51.492115,-0.219759],["londonCoinFair",51.492115,-0.219759],["antiqueDollBearToy",51.501974,-0.194685],["frockMeKensington",51.501974,-0.194685],["huggletsBearFest",51.501974,-0.194685],["kensingtonAntiques",51.501974,-0.194685],["veganFestivalWalthamstow",51.5914242,-0.0405985],["walthamstowFlea",51.5914242,-0.0405985]]){
  const event=eventCatalog[id],point={latitude,longitude},boroughId=event.geography.borough.id;
  expect(resolvedGeography(event)).toEqual({boroughId,point});
  const rows=index.occurrences.filter(o=>o.eventId===id);
  expect(rows.length).toBeGreaterThan(0);
  for(const row of rows)expect(matchGeography(row.event,normaliseGeographyFilter({boroughIds:[boroughId],radius:{origin:point,miles:0.25}})).matches).toBe(true);
  expect(resolvedGeography({...event,location:"Other venue"}).point).toBeNull();
 }
 for(const id of ["ageExchangeBookSale","brookGreenFarmers","idealHomeShow","rhsChelseaFlowerShow","treasureHouseFair","stepneyCityFarmFarmersMarket","capitalCarbootSunday"])expect(resolvedGeography(eventCatalog[id]).point).toBeNull();
 const a=eventCatalog.walthamstowFlea.admission;
 expect(matchAdmission(a).status).toBe("paid");
 expect(a.options[0].price.amountPence).toBe(200);
 expect(a.options[0].mandatoryFeePence).toBeNull();
 expect(matchAdmission(a,normaliseAdmissionFilter({maxPence:200})).matches).toBe(false);
 expect(validateEventData(eventCatalog,[calendarData]).errors).toEqual([]);
});
