import {eventCatalog} from "../js/data/eventCatalog.js";
import {resolvedGeography,matchGeography,normaliseGeographyFilter} from "../js/core/geographyFilter.js";
import {matchAdmission,normaliseAdmissionFilter} from "../js/core/admissionFilter.js";
import {validateEventData} from "../scripts/validation/eventData.js";
const expected = {
  "hydeParkWinterWonderland": "E09000033",
  "leicesterSquareChristmasMarket": "E09000033",
  "trafalgarChristmasMarket": "E09000033",
  "kingsCrossWinterMarket": "E09000007",
  "kingstonChristmasMarket": "E09000021",
  "winterByRiver": "E09000028",
  "canaryWharfWinterLights": "E09000030",
  "actonChristmasMakersMarket": "E09000009",
  "artificationXmasMarket": "E09000009",
  "winterFair": "E09000009",
  "guildhallPancakeRaces": "E09000001",
  "spitalfieldsArtsMarket": "E09000030"
};
test("seasonal market metadata is scoped to verified venues",()=>{
 for(const [eventId,boroughId] of Object.entries(expected)){
  const event=eventCatalog[eventId];
  expect(resolvedGeography(event)).toEqual({boroughId,point:null});
  expect(matchGeography(event,normaliseGeographyFilter({boroughIds:[boroughId]})).matches).toBe(true);
  expect(resolvedGeography({...event,location:"Another venue"})).toEqual({boroughId:null,point:null});
  expect(matchAdmission(event.admission).status).toBe(eventId==="canaryWharfWinterLights"?"free":"unknown");
 }
 expect(validateEventData(eventCatalog,[]).errors).toEqual([]);
});
test("explicitly free 2027 Winter Lights matches general free admission",()=>{
 expect(matchAdmission(eventCatalog.canaryWharfWinterLights.admission,normaliseAdmissionFilter({status:"free",maxPence:0})).matches).toBe(true);
 expect(matchAdmission(eventCatalog.hydeParkWinterWonderland.admission,normaliseAdmissionFilter({status:"free"})).matches).toBe(false);
});
