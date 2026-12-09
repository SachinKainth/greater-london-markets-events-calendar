import {eventCatalog} from "../js/data/eventCatalog.js";
import {resolvedGeography,matchGeography,normaliseGeographyFilter} from "../js/core/geographyFilter.js";
import {matchAdmission,normaliseAdmissionFilter} from "../js/core/admissionFilter.js";
import {validateEventData} from "../scripts/validation/eventData.js";
const expected = {
  "carBoot": [
    "E09000018",
    "paid"
  ],
  "princessMayCarBoot": [
    "E09000012",
    "paid"
  ],
  "stAugustinesCarBoot": [
    "E09000033",
    "paid"
  ],
  "capitalCarbootSunday": [
    "E09000033",
    "paid"
  ],
  "hounslowWestMarketCarBoot": [
    "E09000018",
    "unknown"
  ],
  "hampsteadRegentsWeddingFair": [
    "E09000007",
    "free"
  ],
  "asianaBridalShow": [
    "E09000033",
    "unknown"
  ],
  "crownGreyhoundWeddingFair": [
    "E09000028",
    "unknown"
  ],
  "venue28WeddingFair": [
    "E09000006",
    "unknown"
  ],
  "tudorBarnWeddingShowcase": [
    "E09000011",
    "unknown"
  ]
};
test("car boot and wedding fair metadata is verified and venue scoped",()=>{
 for(const [eventId,[boroughId,status]] of Object.entries(expected)){
  const event=eventCatalog[eventId];
  expect(resolvedGeography(event)).toEqual({boroughId,point:null});
  expect(matchGeography(event,normaliseGeographyFilter({boroughIds:[boroughId]})).matches).toBe(true);
  expect(resolvedGeography({...event,location:"Another venue"})).toEqual({boroughId:null,point:null});
  expect(matchAdmission(event.admission).status).toBe(status);
 }
 expect(validateEventData(eventCatalog,[]).errors).toEqual([]);
});
test("buyer pricing respects entry sessions and excludes restricted free admission",()=>{
 const maxOne=normaliseAdmissionFilter({maxPence:100});
 const free=normaliseAdmissionFilter({status:"free"});
 for(const id of ["princessMayCarBoot","stAugustinesCarBoot","capitalCarbootSunday"]){
  expect(matchAdmission(eventCatalog[id].admission,maxOne).matches).toBe(true);
  expect(matchAdmission(eventCatalog[id].admission,free).matches).toBe(false);
 }
 expect(matchAdmission(eventCatalog.carBoot.admission,maxOne).matches).toBe(false);
 expect(matchAdmission(eventCatalog.carBoot.admission,free).matches).toBe(false);
 expect(matchAdmission(eventCatalog.hampsteadRegentsWeddingFair.admission,free).matches).toBe(true);
 expect(matchAdmission(eventCatalog.hounslowWestMarketCarBoot.admission,maxOne).matches).toBe(false);
});
