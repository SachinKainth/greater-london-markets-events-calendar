import {eventCatalog} from "../js/data/eventCatalog.js";
import {resolvedGeography,matchGeography,normaliseGeographyFilter} from "../js/core/geographyFilter.js";
import {matchAdmission,normaliseAdmissionFilter} from "../js/core/admissionFilter.js";
import {validateEventData} from "../scripts/validation/eventData.js";
const expected = {
  "loanhoodBarkingClothesSwap": "E09000002",
  "londonBookshopCrawlSwap": "E09000028",
  "futureIconsSelects": "E09000030",
  "decorativeFair": "E09000032",
  "foodiesFestival": "E09000018",
  "ealingRecordFair": "E09000009",
  "vipRecordWembley": "E09000005",
  "thamesmeadModelRailway": "E09000004",
  "ultimateSnowdropSale": "E09000010",
  "littleChildrensMarketEnfield": "E09000010",
  "slcDulwich": "E09000028"
};
test("specialist fair geography is scoped to the recorded venue",()=>{
 for(const [eventId,boroughId] of Object.entries(expected)){
  const event=eventCatalog[eventId];
  expect(resolvedGeography(event).boroughId).toBe(boroughId);
  expect(matchGeography(event,normaliseGeographyFilter({boroughIds:[boroughId]})).matches).toBe(true);
  expect(resolvedGeography({...event,location:"Another venue"})).toEqual({boroughId:null,point:null});
  expect(matchAdmission(event.admission).status).toBe(["thamesmeadModelRailway","ultimateSnowdropSale","littleChildrensMarketEnfield","londonBookshopCrawlSwap"].includes(eventId)?"paid":["ealingRecordFair","vipRecordWembley"].includes(eventId)?"free":"unknown");
 }
 expect(validateEventData(eventCatalog,[]).errors).toEqual([]);
});
test("specialist fair price filters preserve unknown booking fees and child restrictions",()=>{
 const railway=eventCatalog.thamesmeadModelRailway.admission;
 expect(matchAdmission(railway,normaliseAdmissionFilter({status:"free"})).matches).toBe(false);
 expect(matchAdmission(railway,normaliseAdmissionFilter({maxPence:1000})).matches).toBe(true);
 expect(matchAdmission(railway,normaliseAdmissionFilter({maxPence:900})).matches).toBe(false);
 expect(matchAdmission(railway,normaliseAdmissionFilter({maxPence:900,includeUnknown:true})).matches).toBe(true);
});
