import {eventCatalog} from "../js/data/eventCatalog.js";
import {resolvedGeography,matchGeography,normaliseGeographyFilter} from "../js/core/geographyFilter.js";
import {matchAdmission} from "../js/core/admissionFilter.js";
import {validateEventData} from "../scripts/validation/eventData.js";
const groups = [
  {
    "venue": "Somerset House",
    "id": "E09000033",
    "events": [
      "collectFair",
      "samiNationalDay"
    ]
  },
  {
    "venue": "Chiswick House",
    "id": "E09000018",
    "events": [
      "duckPondChristmas"
    ]
  },
  {
    "venue": "Royal Horticultural Halls",
    "id": "E09000033",
    "events": [
      "adamsAntiques",
      "vipRecordVictoria",
      "frockMeVictoria",
      "independentSchoolsShowSpring"
    ]
  },
  {
    "venue": "Truman Brewery",
    "id": "E09000030",
    "events": [
      "londonCoffeeFestival",
      "groundworkFlowerMarket"
    ]
  },
  {
    "venue": "Royal Hospital Chelsea",
    "id": "E09000020",
    "events": [
      "treasureHouseFair",
      "rhsChelseaFlowerShow"
    ]
  },
  {
    "venue": "Saatchi Gallery",
    "id": "E09000020",
    "events": [
      "britishArtFair",
      "firstsLondon"
    ]
  },
  {
    "venue": "Novotel London West",
    "id": "E09000013",
    "events": [
      "londonCoinFair",
      "londonAnimeGamingCon"
    ]
  },
  {
    "venue": "Kew Gardens",
    "id": "E09000027",
    "events": [
      "kewOrchids",
      "kewOrchidsAfterHours"
    ]
  },
  {
    "venue": "Old Spitalfields Market",
    "id": "E09000030",
    "events": [
      "oldSpitalfieldsDailyMarket",
      "oldSpitalfieldsAntiquesMarket",
      "oldSpitalfieldsVinylMarket",
      "urbanMakersSpitalfields"
    ]
  },
  {
    "venue": "Beckenham Place Mansion",
    "id": "E09000023",
    "events": [
      "slcMansion"
    ]
  },
  {
    "venue": "National Maritime Museum",
    "id": "E09000011",
    "events": [
      "nmmLunarNewYear",
      "nmmOutAtSea"
    ]
  },
  {
    "venue": "Hampton Court Palace",
    "id": "E09000027",
    "events": [
      "hamptonCourtFoodFestival",
      "hamptonCourtFestiveFayre"
    ]
  },
  {
    "venue": "West Handyside Canopy",
    "id": "E09000007",
    "events": [
      "canopyMarket",
      "canopyStreetFood"
    ]
  },
  {
    "venue": "Camden Market",
    "id": "E09000007",
    "events": [
      "camdenMarket"
    ]
  }
];
test("historic venue and market boroughs are location-scoped",()=>{
 for(const {id,events} of groups){
  const filter=normaliseGeographyFilter({boroughIds:[id]});
  for(const eventId of events){
   const event=eventCatalog[eventId];
   expect(resolvedGeography(event).boroughId).toBe(id);
   expect(matchGeography(event,filter).matches).toBe(true);
   expect(resolvedGeography({...event,location:"Another venue"})).toEqual({boroughId:null,point:null});
   expect(matchAdmission(event.admission).status).toBe(["nmmLunarNewYear","nmmOutAtSea","camdenMarket","oldSpitalfieldsDailyMarket","oldSpitalfieldsAntiquesMarket","urbanMakersSpitalfields","independentSchoolsShowSpring","groundworkFlowerMarket","canopyMarket"].includes(eventId)?"free":["collectFair","londonCoinFair","treasureHouseFair","vipRecordVictoria"].includes(eventId)?"paid":"unknown");
  }
 }
 expect(validateEventData(eventCatalog,[]).errors).toEqual([]);
});
