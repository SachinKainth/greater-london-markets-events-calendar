import {eventCatalog} from "../js/data/eventCatalog.js";
import {resolvedGeography,matchGeography,normaliseGeographyFilter} from "../js/core/geographyFilter.js";
import {matchAdmission,normaliseAdmissionFilter} from "../js/core/admissionFilter.js";
import {validateEventData} from "../scripts/validation/eventData.js";
const expected = {
  "foodMarket": "E09000018",
  "makersMarket": "E09000009",
  "littleClubChristmasFair": "E09000009",
  "openArtShow": "E09000020",
  "crystalPalaceFoodMarket": "E09000008",
  "crystalPalaceCarBoot": "E09000006",
  "herneHillMarket": "E09000022",
  "victoriaParkMarket": "E09000030",
  "alexandraPalaceFarmersMarket": "E09000014",
  "thamesSideWoolwich": "E09000011",
  "wimbledonHomesAntiques": "E09000024"
};
test("local venue boroughs are scoped to recorded locations",()=>{
 for(const [eventId,boroughId] of Object.entries(expected)){
  const event=eventCatalog[eventId];
  expect(resolvedGeography(event)).toEqual({boroughId,point:null});
  expect(matchGeography(event,normaliseGeographyFilter({boroughIds:[boroughId]})).matches).toBe(true);
  expect(resolvedGeography({...event,location:"Another venue"})).toEqual({boroughId:null,point:null});
 }
 expect(validateEventData(eventCatalog,[]).errors).toEqual([]);
});
test("Crystal Palace market boroughs and restricted admission are distinct",()=>{
 expect(resolvedGeography(eventCatalog.crystalPalaceFoodMarket).boroughId).toBe("E09000008");
 expect(resolvedGeography(eventCatalog.crystalPalaceCarBoot).boroughId).toBe("E09000006");
 const admission=eventCatalog.crystalPalaceCarBoot.admission;
 expect(matchAdmission(admission).status).toBe("paid");
 expect(matchAdmission(admission,normaliseAdmissionFilter({status:"free"})).matches).toBe(false);
 expect(matchAdmission(admission,normaliseAdmissionFilter({maxPence:100})).matches).toBe(true);
 expect(matchAdmission(admission,normaliseAdmissionFilter({minPence:600,maxPence:600})).matches).toBe(false);
});
