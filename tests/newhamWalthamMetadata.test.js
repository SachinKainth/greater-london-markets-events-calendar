import {eventCatalog} from "../js/data/eventCatalog.js";
import {resolvedGeography,matchGeography,normaliseGeographyFilter} from "../js/core/geographyFilter.js";
import {matchAdmission} from "../js/core/admissionFilter.js";
import {validateEventData} from "../scripts/validation/eventData.js";
const groups = {
  "E09000025": [
    "queensMarket",
    "queensSquareMarket",
    "queensSundayMarket",
    "pilgrimsWayMarket",
    "kellandRoadMarket",
    "woodgrangeMarket",
    "stratfordIndoorMarket",
    "stratfordOutdoorMarket",
    "theGroveMarket",
    "rathboneMarket",
    "loanhoodNewhamClothesSwap"
  ],
  "E09000031": [
    "walthamstowMarket",
    "walthamstowSundaySocialMarket",
    "lloydParkMarket",
    "woodStreetIndoorMarket",
    "chingfordSaturdayMarket",
    "walthamstowSaturdaySocial",
    "lfmWalthamstow",
    "walthamstowFlea",
    "veganFestivalWalthamstow"
  ]
};
test("Newham and Waltham Forest venue metadata is source-backed and scoped to location",()=>{
 for(const [boroughId,ids] of Object.entries(groups)){
  const filter=normaliseGeographyFilter({boroughIds:[boroughId]});
  const otherFilter=normaliseGeographyFilter({boroughIds:Object.keys(groups).filter(id=>id!==boroughId)});
  for(const id of ids){
   const event=eventCatalog[id];
   expect(resolvedGeography(event).boroughId).toBe(boroughId);
   expect(matchGeography(event,filter).matches).toBe(true);
   expect(matchGeography(event,otherFilter).matches).toBe(false);
   expect(resolvedGeography({...event,location:"Different venue"})).toEqual({boroughId:null,point:null});
   expect(matchAdmission(event.admission).status).toBe(["veganFestivalWalthamstow","walthamstowFlea"].includes(id)?"paid":["queensSundayMarket","walthamstowSundaySocialMarket","walthamstowMarket","lfmWalthamstow","pilgrimsWayMarket","queensSquareMarket","stratfordIndoorMarket","stratfordOutdoorMarket","theGroveMarket","kellandRoadMarket","queensMarket","woodStreetIndoorMarket"].includes(id)?"free":"unknown");
  }
 }
 expect(validateEventData(eventCatalog,[]).errors).toEqual([]);
});
