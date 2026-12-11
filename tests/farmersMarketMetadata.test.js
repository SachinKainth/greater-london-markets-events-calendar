import {eventCatalog} from "../js/data/eventCatalog.js";
import {resolvedGeography,matchGeography,normaliseGeographyFilter} from "../js/core/geographyFilter.js";
import {matchAdmission} from "../js/core/admissionFilter.js";
import {validateEventData} from "../scripts/validation/eventData.js";
const expected = {
  "bostonManorFarmers": "E09000018",
  "hallPlaceFarmers": "E09000004",
  "brookGreenFarmers": "E09000013",
  "lfmBalham": "E09000022",
  "lfmBlackheath": "E09000023",
  "lfmBloomsburyLunch": "E09000007",
  "lfmEaling": "E09000009",
  "lfmHighburyFields": "E09000019",
  "lfmHighStreetKensington": "E09000020",
  "lfmNottingHill": "E09000020",
  "lfmParliamentHill": "E09000007",
  "lfmQueensPark": "E09000005",
  "lfmSouthKensington": "E09000020",
  "lfmTwickenham": "E09000027",
  "lfmWestHampstead": "E09000007",
  "lfmWestminsterBridgeLunch": "E09000022",
  "lfmWimbledon": "E09000024",
  "fulhamFarmersMarket": "E09000013",
  "ovalFarmersMarket": "E09000022",
  "primroseHillFoodMarket": "E09000007",
  "surbitonFarmersMarket": "E09000021",
  "stepneyCityFarmFarmersMarket": "E09000030",
  "stokeNewingtonFarmersMarket": "E09000012"
};
test("farmers market borough metadata remains bound to its venue",()=>{
 for(const [eventId,boroughId] of Object.entries(expected)){
  const event=eventCatalog[eventId];
  expect(resolvedGeography(event).boroughId).toBe(boroughId);
  expect(matchGeography(event,normaliseGeographyFilter({boroughIds:[boroughId]})).matches).toBe(true);
  expect(resolvedGeography({...event,location:"Another venue"})).toEqual({boroughId:null,point:null});
 }
 expect(validateEventData(eventCatalog,[]).errors).toEqual([]);
});
test("boundary-sensitive markets do not match the wrong authority",()=>{
 expect(matchGeography(eventCatalog.lfmBlackheath,normaliseGeographyFilter({boroughIds:["E09000011"]})).matches).toBe(false);
 expect(matchGeography(eventCatalog.lfmWestminsterBridgeLunch,normaliseGeographyFilter({boroughIds:["E09000033"]})).matches).toBe(false);
});

test("Fulham standing admission is free; unresolved farmers markets remain unknown",()=>{
 expect(matchAdmission(eventCatalog.fulhamFarmersMarket.admission).status).toBe("free");
 for(const id of ["brookGreenFarmers","ovalFarmersMarket","primroseHillFoodMarket"]){
  expect(matchAdmission(eventCatalog[id].admission).status).toBe("unknown");
 }
});

test("Stoke Newington standing market admission is free",()=>{
 expect(matchAdmission(eventCatalog.stokeNewingtonFarmersMarket.admission).status).toBe("free");
});
