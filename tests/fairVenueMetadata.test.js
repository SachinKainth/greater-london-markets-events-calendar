import {eventCatalog} from "../js/data/eventCatalog.js";
import {resolvedGeography,matchGeography,normaliseGeographyFilter} from "../js/core/geographyFilter.js";
import {matchAdmission} from "../js/core/admissionFilter.js";
import {validateEventData} from "../scripts/validation/eventData.js";
const expected = {
  "crookLogAntiques": "E09000004",
  "wimbledonArtFair": "E09000032",
  "barnesFair": "E09000027",
  "hamFair": "E09000027",
  "goldsmithsFair": "E09000001",
  "gardenMuseumPlantFair": "E09000022"
};
const free = ["wimbledonArtFair","barnesFair"];
test("fair geography is verified and scoped to its recorded venue",()=>{
 for(const [eventId,boroughId] of Object.entries(expected)){
  const event=eventCatalog[eventId];
  expect(resolvedGeography(event).boroughId).toBe(boroughId);
  expect(matchGeography(event,normaliseGeographyFilter({boroughIds:[boroughId]})).matches).toBe(true);
  expect(resolvedGeography({...event,location:"Another venue"})).toEqual({boroughId:null,point:null});
  expect(matchAdmission(event.admission).status).toBe(free.includes(eventId)?"free":eventId==="crookLogAntiques"?"paid":"unknown");
 }
 expect(validateEventData(eventCatalog,[]).errors).toEqual([]);
});
