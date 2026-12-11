import {eventCatalog} from "../js/data/eventCatalog.js";
import {resolvedGeography,matchGeography,normaliseGeographyFilter} from "../js/core/geographyFilter.js";
import {matchAdmission} from "../js/core/admissionFilter.js";
import {validateEventData} from "../scripts/validation/eventData.js";

const groups = {
  "E09000007": [
    "chaltonStreetMarket",
    "earlhamStreetMarket",
    "goodgePlaceMarket",
    "invernessStreetMarket",
    "leatherLaneMarket",
    "plenderStreetMarket",
    "queensCrescentMarket",
    "swissCottageMarket",
    "lfmSwissCottage"
  ],
  "E09000033": [
    "maidaHillMarket",
    "berwickStreetMarket",
    "churchStreetMarket",
    "tachbrookStreetMarket",
    "struttonGroundMarket",
    "rupertStreetMarket",
    "lfmMarylebone",
    "lfmPimlicoRoad"
  ]
};
test("council market locations resolve to their verified borough without invented points",()=>{
 for(const [boroughId,ids] of Object.entries(groups)){
  const filter=normaliseGeographyFilter({boroughIds:[boroughId]});
  for(const id of ids){
   const event=eventCatalog[id];
   expect(resolvedGeography(event).boroughId).toBe(boroughId);
   expect(matchGeography(event,filter).matches).toBe(true);
   expect(resolvedGeography({...event,location:"Different venue"})).toEqual({boroughId:null,point:null});
   expect(matchAdmission(event.admission).status).toBe(["chaltonStreetMarket","earlhamStreetMarket","plenderStreetMarket","lfmMarylebone","churchStreetMarket","lfmPimlicoRoad","lfmSwissCottage","berwickStreetMarket","struttonGroundMarket","tachbrookStreetMarket","rupertStreetMarket","maidaHillMarket","invernessStreetMarket","leatherLaneMarket"].includes(id)?"free":"unknown");
  }
 }
 expect(validateEventData(eventCatalog,[]).errors).toEqual([]);
});
