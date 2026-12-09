import {eventCatalog} from "../js/data/eventCatalog.js";
import {resolvedGeography,matchGeography,normaliseGeographyFilter} from "../js/core/geographyFilter.js";
import {matchAdmission,normaliseAdmissionFilter} from "../js/core/admissionFilter.js";
import {validateEventData} from "../scripts/validation/eventData.js";
const expected = {
  "handmadeHighgate": [
    "E09000007",
    "free"
  ],
  "highgatePlantFair": [
    "E09000014",
    "paid"
  ],
  "danishFair": [
    "E09000007",
    "unknown"
  ],
  "richmondMayCraftFair": [
    "E09000027",
    "unknown"
  ],
  "veganFestivalKingston": [
    "E09000021",
    "unknown"
  ],
  "freeFromFestivalLondon": [
    "E09000011",
    "unknown"
  ],
  "whiskyShowLondon": [
    "E09000001",
    "unknown"
  ],
  "londonConcours": [
    "E09000019",
    "unknown"
  ],
  "wineTribeAfricanWineExhibition": [
    "E09000028",
    "unknown"
  ],
  "docklandsLunarNewYear": [
    "E09000030",
    "unknown"
  ],
  "slcNewCross": [
    "E09000023",
    "unknown"
  ],
  "slcCatford": [
    "E09000023",
    "unknown"
  ],
  "welcomeToWhisky": [
    "E09000028",
    "unknown"
  ],
  "pbfaLondonRareBook": [
    "E09000013",
    "paid"
  ]
};
test("fair and festival geography is scoped to the recorded venue",()=>{
 for(const [eventId,[boroughId,status]] of Object.entries(expected)){
  const event=eventCatalog[eventId];
  expect(resolvedGeography(event)).toEqual({boroughId,point:null});
  expect(matchGeography(event,normaliseGeographyFilter({boroughIds:[boroughId]})).matches).toBe(true);
  expect(resolvedGeography({...event,location:"Another venue"})).toEqual({boroughId:null,point:null});
  expect(matchAdmission(event.admission).status).toBe(status);
 }
 expect(validateEventData(eventCatalog,[]).errors).toEqual([]);
});
test("Highgate fairs have distinct boroughs and member-only free tickets are restricted",()=>{
 const free=normaliseAdmissionFilter({status:"free"});
 const budget=normaliseAdmissionFilter({maxPence:200});
 expect(matchAdmission(eventCatalog.handmadeHighgate.admission,free).matches).toBe(true);
 expect(matchAdmission(eventCatalog.highgatePlantFair.admission,free).matches).toBe(false);
 expect(matchAdmission(eventCatalog.highgatePlantFair.admission,budget).matches).toBe(false);
 expect(matchAdmission(eventCatalog.pbfaLondonRareBook.admission,budget).matches).toBe(true);
});
