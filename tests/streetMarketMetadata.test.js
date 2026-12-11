import {eventCatalog} from "../js/data/eventCatalog.js";
import {resolvedGeography,matchGeography,normaliseGeographyFilter} from "../js/core/geographyFilter.js";
import {matchAdmission} from "../js/core/admissionFilter.js";
import {validateEventData} from "../scripts/validation/eventData.js";
const expected = {
  "brixtonVillageMarketRow": "E09000022",
  "vennStreetMarket": "E09000022",
  "lowerMarshMarket": "E09000022",
  "bermondseyAntiqueMarket": "E09000028",
  "maltbyStreetMarket": "E09000028",
  "ryeLaneIndoorMarket": "E09000028",
  "boroughMarket": "E09000028",
  "southWoodfordMarket": "E09000026",
  "wansteadMarket": "E09000026",
  "ruislipDuckPondMarket": "E09000017",
  "portobelloRoadMarket": "E09000020",
  "portobelloGreenMarket": "E09000020",
  "enfieldMarket": "E09000010",
  "newAddingtonMarket": "E09000008",
  "netilMarket": "E09000012",
  "hampsteadSaturdayIndoorMarket": "E09000007",
  "hampsteadCommunityMarket": "E09000007",
  "greenwichMarket": "E09000011",
  "sevenSistersMarket": "E09000014",
  "kewVillageMarket": "E09000027",
  "richmondDuckPondMarket": "E09000027",
  "barnesFarmers": "E09000027",
  "graysAntiqueMarket": "E09000033",
  "jubileeMarket": "E09000033",
  "coventGardenAppleMarket": "E09000033",
  "coventGardenEastColonnadeMarket": "E09000033",
  "northEndRoadMarket": "E09000013",
  "shepherdsBushMarket": "E09000013",
  "westernInternationalSundayMarket": "E09000018",
  "actonGeneralMarket": "E09000009"
};
const free = ["ruislipDuckPondMarket","westernInternationalSundayMarket","barnesFarmers","richmondDuckPondMarket","boroughMarket","greenwichMarket","portobelloRoadMarket","coventGardenAppleMarket","coventGardenEastColonnadeMarket","bermondseyAntiqueMarket","brixtonVillageMarketRow","actonGeneralMarket","sevenSistersMarket","shepherdsBushMarket","lowerMarshMarket","enfieldMarket","maltbyStreetMarket","netilMarket","vennStreetMarket","graysAntiqueMarket","jubileeMarket"];
test("street and community market geography is scoped to the recorded venue",()=>{
 for(const [eventId,boroughId] of Object.entries(expected)){
  const event=eventCatalog[eventId];
  expect(resolvedGeography(event).boroughId).toBe(boroughId);
  expect(matchGeography(event,normaliseGeographyFilter({boroughIds:[boroughId]})).matches).toBe(true);
  expect(resolvedGeography({...event,location:"Another venue"})).toEqual({boroughId:null,point:null});
  expect(matchAdmission(event.admission).status).toBe(free.includes(eventId)?"free":"unknown");
 }
 expect(validateEventData(eventCatalog,[]).errors).toEqual([]);
});
