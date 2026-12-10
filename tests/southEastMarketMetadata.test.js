import {eventCatalog} from "../js/data/eventCatalog.js";
import {resolvedGeography,matchGeography,normaliseGeographyFilter} from "../js/core/geographyFilter.js";
import {matchAdmission} from "../js/core/admissionFilter.js";
import {validateEventData} from "../scripts/validation/eventData.js";
const groups = {
  "E09000023": [
    "catfordMarket",
    "deptfordMarket",
    "brockleyMarket",
    "beckenhamPlaceFarmers",
    "lewishamMarket",
    "hornimanMarket",
    "telegraphHillMarket"
  ],
  "E09000011": [
    "beresfordSquareMarket",
    "elthamProducersMarket",
    "royalArsenalProducersMarket",
    "kidbrookeVillageMarket"
  ],
  "E09000006": [
    "bromleyCharterMarket"
  ],
  "E09000008": [
    "surreyStreetMarket"
  ],
  "E09000016": [
    "romfordMarket"
  ],
  "E09000002": [
    "barkingMarket"
  ],
  "E09000028": [
    "elephantPassageLatinAmericanMarket"
  ],
  "E09000033": [
    "stPatricksFestival",
    "vaisakhiSquare",
    "eidSquare",
    "blackOnSquare"
  ]
};
test("market and festival metadata preserves venue scope and unknown prices",()=>{
 for(const [boroughId,ids] of Object.entries(groups)){
  const filter=normaliseGeographyFilter({boroughIds:[boroughId]});
  for(const id of ids){
   const event=eventCatalog[id];
   expect(resolvedGeography(event).boroughId).toBe(boroughId);
   expect(matchGeography(event,filter).matches).toBe(true);
   expect(resolvedGeography({...event,location:"Different venue"})).toEqual({boroughId:null,point:null});
   expect(matchAdmission(event.admission).status).toBe(["elephantPassageLatinAmericanMarket","hornimanMarket","stPatricksFestival","vaisakhiSquare","eidSquare","blackOnSquare","surreyStreetMarket","beresfordSquareMarket","catfordMarket","deptfordMarket","lewishamMarket","romfordMarket","barkingMarket","bromleyCharterMarket","beckenhamPlaceFarmers","brockleyMarket","telegraphHillMarket"].includes(id)?"free":"unknown");
  }
 }
 expect(matchGeography(eventCatalog.barkingMarket,normaliseGeographyFilter({boroughIds:["E09000026"]})).matches).toBe(false);
 expect(matchGeography(eventCatalog.beckenhamPlaceFarmers,normaliseGeographyFilter({boroughIds:["E09000006"]})).matches).toBe(false);
 expect(validateEventData(eventCatalog,[]).errors).toEqual([]);
});
