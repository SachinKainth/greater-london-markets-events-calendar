import {eventCatalog} from "../js/data/eventCatalog.js";
import {resolvedGeography,matchGeography,normaliseGeographyFilter} from "../js/core/geographyFilter.js";
import {matchAdmission,normaliseAdmissionFilter} from "../js/core/admissionFilter.js";
import {validateEventData} from "../scripts/validation/eventData.js";
const expected = {
  "giantLondonFlea": "E09000012",
  "foodMarket": "E09000018",
  "makersMarket": "E09000009",
  "littleClubChristmasFair": "E09000009",
  "openArtMarket": "E09000018",
  "openArtShow": "E09000020",
  "ageExchangeBookSale": "E09000023",
  "crystalPalaceFoodMarket": "E09000008",
  "herneHillMarket": "E09000022",
  "victoriaParkMarket": "E09000030",
  "crystalPalaceCarBoot": "E09000006",
  "alexandraPalaceFarmersMarket": "E09000014",
  "fleaLondonHackneyBridge": "E09000012",
  "thamesSideWoolwich": "E09000011"
};
test("boundary-sensitive market geography is scoped to recorded venues",()=>{
 for(const [eventId,boroughId] of Object.entries(expected)){
  const event=eventCatalog[eventId];
  expect(resolvedGeography(event)).toEqual({boroughId,point:null});
  expect(matchGeography(event,normaliseGeographyFilter({boroughIds:[boroughId]})).matches).toBe(true);
  expect(resolvedGeography({...event,location:"Another venue"})).toEqual({boroughId:null,point:null});
  expect(matchAdmission(event.admission).status).toBe(eventId==="crystalPalaceCarBoot"?"paid":"unknown");
 }
 expect(validateEventData(eventCatalog,[]).errors).toEqual([]);
});
test("Crystal Palace buyer price filters exclude restricted dealer and child tickets",()=>{
 const admission=eventCatalog.crystalPalaceCarBoot.admission;
 expect(matchAdmission(admission,normaliseAdmissionFilter({status:"free"})).matches).toBe(false);
 expect(matchAdmission(admission,normaliseAdmissionFilter({maxPence:100})).matches).toBe(true);
 expect(matchAdmission(admission,normaliseAdmissionFilter({minPence:600,maxPence:600})).matches).toBe(false);
});
