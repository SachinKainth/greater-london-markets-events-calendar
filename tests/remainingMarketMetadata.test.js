import {eventCatalog} from "../js/data/eventCatalog.js";
import {resolvedGeography,resolvedBoroughIds,matchGeography,normaliseGeographyFilter} from "../js/core/geographyFilter.js";
import {matchAdmission} from "../js/core/admissionFilter.js";
import {validateEventData} from "../scripts/validation/eventData.js";
const expected = {
  "hackneyFlea": "E09000012",
  "drumshedsFlea": "E09000010",
  "underFlyoverFlea": "E09000013",
  "alfiesAntiques": "E09000033",
  "myddletonRoadMarket": "E09000014",
  "petticoatLaneStreetFood": "E09000030",
  "islingtonSquareSaturdayMarket": "E09000019",
  "stJamesStreetFoodMarket": "E09000033",
  "leadenhallStreetFoodLunch": "E09000001",
  "calthorpeFleaMarket": "E09000007",
  "southHarrowIndoorMarket": "E09000015",
  "goEastVintage": "E09000012",
  "saladDaysSampleSale": "E09000028",
  "brentfordProjectMarket": "E09000018"
};
test("market metadata is scoped to verified venues",()=>{
 for(const [eventId,boroughId] of Object.entries(expected)){
  const event=eventCatalog[eventId];
  expect(resolvedGeography(event).boroughId).toBe(boroughId);
  expect(matchGeography(event,normaliseGeographyFilter({boroughIds:[boroughId]})).matches).toBe(true);
  expect(resolvedGeography({...event,location:"Another venue"})).toEqual({boroughId:null,point:null});
  expect(matchAdmission(event.admission).status).toBe(["islingtonSquareSaturdayMarket","alfiesAntiques","goEastVintage","saladDaysSampleSale","petticoatLaneStreetFood","myddletonRoadMarket","stJamesStreetFoodMarket"].includes(eventId)?"free":"unknown");
 }
 expect(resolvedGeography(eventCatalog.petticoatLaneMarket)).toEqual({boroughId:null,point:null});
 expect(resolvedBoroughIds(eventCatalog.petticoatLaneMarket)).toEqual(["E09000001","E09000030"]);
 expect(validateEventData(eventCatalog,[]).errors).toEqual([]);
});
