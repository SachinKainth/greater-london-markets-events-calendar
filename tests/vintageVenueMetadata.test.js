import {eventCatalog} from "../js/data/eventCatalog.js";
import {resolvedGeography,matchGeography,normaliseGeographyFilter} from "../js/core/geographyFilter.js";
import {matchAdmission} from "../js/core/admissionFilter.js";
import {validateEventData} from "../scripts/validation/eventData.js";
const expected = {
  "judysMarylebone": "E09000033",
  "judysEastLondon": "E09000030",
  "judysHampstead": "E09000003",
  "judysHydePark": "E09000033",
  "judysCrouchEnd": "E09000014",
  "judysBlackheath": "E09000011",
  "judysBattersea": "E09000032",
  "judysWandsworth": "E09000032",
  "judysRegentsPark": "E09000007",
  "oldMaryleboneWeddingShowcase": "E09000033"
};
test("vintage and wedding fair geography is scoped to the recorded venue",()=>{
 for(const [eventId,boroughId] of Object.entries(expected)){
  const event=eventCatalog[eventId];
  expect(resolvedGeography(event).boroughId).toBe(boroughId);
  expect(matchGeography(event,normaliseGeographyFilter({boroughIds:[boroughId]})).matches).toBe(true);
  expect(resolvedGeography({...event,location:"Another venue"})).toEqual({boroughId:null,point:null});
  expect(matchAdmission(event.admission).status).toBe(eventId==="judysMarylebone"?"free":["judysBattersea","judysRegentsPark"].includes(eventId)?"paid":"unknown");
 }
 expect(validateEventData(eventCatalog,[]).errors).toEqual([]);
});
