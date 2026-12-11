import {eventCatalog} from "../js/data/eventCatalog.js";
import {resolvedGeography,matchGeography,normaliseGeographyFilter} from "../js/core/geographyFilter.js";
import {matchAdmission} from "../js/core/admissionFilter.js";
import {validateEventData} from "../scripts/validation/eventData.js";
const groups = {
  "E09000019": [
    "archwayMarket",
    "camdenPassageMarket",
    "chapelMarket",
    "exmouthMarket",
    "nagsHeadIndoorMarket",
    "tufnellParkMarket",
    "whitecrossStreetMarket",
    "lfmIslington"
  ],
  "E09000030": [
    "brickLaneStreetMarket",
    "columbiaRoadFlowerMarket",
    "whitechapelMarket",
    "chrispStreetMarket",
    "romanRoadMarket",
    "romanRoadSquareMarket",
    "watneyMarket",
    "bethnalGreenMarket"
  ],
  "E09000012": [
    "broadwayMarket",
    "chatsworthRoadMarket",
    "ridleyRoadMarket",
    "hoxtonStreetMarket",
    "ridleyRoadSundayCollective"
  ],
  "E09000028": [
    "blueMarket",
    "eastStreetMarket",
    "camberwellGreenMarket",
    "dealPorterSquareMarket",
    "northCrossRoadMarket"
  ],
  "E09000014": [
    "stroudGreenMarket"
  ]
};
const free = ["blueMarket","columbiaRoadFlowerMarket","brickLaneStreetMarket","whitechapelMarket","watneyMarket","chapelMarket","exmouthMarket","broadwayMarket","ridleyRoadMarket","ridleyRoadSundayCollective","chatsworthRoadMarket","stroudGreenMarket","dealPorterSquareMarket","lfmIslington","tufnellParkMarket","camdenPassageMarket","chrispStreetMarket","eastStreetMarket","nagsHeadIndoorMarket","romanRoadSquareMarket","whitecrossStreetMarket","romanRoadMarket","hoxtonStreetMarket","archwayMarket","northCrossRoadMarket"];
test("third metadata batch uses verified boroughs and no estimated coordinates",()=>{
 for(const [boroughId,ids] of Object.entries(groups)){
  const filter=normaliseGeographyFilter({boroughIds:[boroughId]});
  for(const id of ids){
   const event=eventCatalog[id];
   expect(resolvedGeography(event).boroughId).toBe(boroughId);
   expect(matchGeography(event,filter).matches).toBe(true);
   expect(matchAdmission(event.admission).status).toBe(free.includes(id)?"free":"unknown");
  }
 }
 expect(matchGeography(eventCatalog.stroudGreenMarket,normaliseGeographyFilter({boroughIds:["E09000019"]})).matches).toBe(false);
 expect(validateEventData(eventCatalog,[]).errors).toEqual([]);
});
