import {eventCatalog} from "../js/data/eventCatalog.js";
import {resolvedGeography,resolvedBoroughIds,matchGeography,normaliseGeographyFilter} from "../js/core/geographyFilter.js";
import {matchAdmission} from "../js/core/admissionFilter.js";
import {validateEventData} from "../scripts/validation/eventData.js";
const expected = {
  "giantLondonFlea": "E09000012",
  "openArtMarket": "E09000018",
  "ageExchangeBookSale": "E09000011",
  "hamParadeMarket": "E09000027",
  "fleaLondonHackneyBridge": "E09000012",
  "westGreenMarket": "E09000014",
  "classicCarBootKingsCross": "E09000007",
  "wembleyAntiques": "E09000005",
  "dulwichBeerCiderFestival": "E09000028",
  "parched": "E09000007",
  "troopingTheColour": "E09000033"
};
test("boundary-sensitive venues resolve to the evidenced authority",()=>{
 for(const [eventId,boroughId] of Object.entries(expected)){
  const event=eventCatalog[eventId];
  expect(resolvedGeography(event).boroughId).toBe(boroughId);
  expect(matchGeography(event,normaliseGeographyFilter({boroughIds:[boroughId]})).matches).toBe(true);
  expect(resolvedGeography({...event,location:"Another venue"})).toEqual({boroughId:null,point:null});
  expect(matchAdmission(event.admission).status).toBe(eventId==="fleaLondonHackneyBridge"?"free":"unknown");
 }
 expect(resolvedGeography(eventCatalog.petticoatLaneMarket)).toEqual({boroughId:null,point:null});
 expect(resolvedBoroughIds(eventCatalog.petticoatLaneMarket)).toEqual(["E09000001","E09000030"]);
 expect(validateEventData(eventCatalog,[]).errors).toEqual([]);
});
