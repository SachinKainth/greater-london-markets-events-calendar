/** @jest-environment node */
import {eventCatalog} from "../js/data/eventCatalog.js";
import {calendarData} from "../js/data/2027/calendar.js";
import {buildOccurrenceIndex} from "../js/core/occurrenceIndex.js";
import {resolvedGeography,matchGeography,normaliseGeographyFilter} from "../js/core/geographyFilter.js";
import {matchAdmission,normaliseAdmissionFilter} from "../js/core/admissionFilter.js";
import {validateEventData} from "../scripts/validation/eventData.js";
const expected={
  "judysCrouchEnd": {
    "boroughId": "E09000014",
    "latitude": 51.578753,
    "longitude": -0.122657
  },
  "judysBlackheath": {
    "boroughId": "E09000011",
    "latitude": 51.464441,
    "longitude": 0.009676
  },
  "ovalFarmersMarket": {
    "boroughId": "E09000022",
    "latitude": 51.481577,
    "longitude": -0.112392
  },
  "vipRecordVictoria": {
    "boroughId": "E09000033",
    "latitude": 51.494497,
    "longitude": -0.134736
  },
  "adamsAntiques": {
    "boroughId": "E09000033",
    "latitude": 51.494497,
    "longitude": -0.134736
  },
  "judysChelsea": {
    "boroughId": "E09000020",
    "latitude": 51.487444,
    "longitude": -0.16821
  }
};
test("public venue reference points are verified, radius eligible and venue scoped",()=>{
 for(const [id,{boroughId,...point}] of Object.entries(expected)){
  const event=eventCatalog[id];
  expect(resolvedGeography(event)).toEqual({boroughId,point});
  const filter=normaliseGeographyFilter({boroughIds:[boroughId],radius:{origin:point,miles:0.25}});
  expect(matchGeography(event,filter)).toMatchObject({matches:true,distance:0});
  expect(resolvedGeography({...event,location:"Another venue"})).toEqual({boroughId:null,point:null});
 }
 expect(validateEventData(eventCatalog,[calendarData]).errors).toEqual([]);
});
test("confirmed 2027 museum festival admissions match free filter independently of coordinate availability",()=>{
 const index=buildOccurrenceIndex(calendarData);
 for(const [id,date] of [["nmmLunarNewYear","2027-02-13"],["nmmOutAtSea","2027-02-20"]]){
  const occurrences=index.occurrences.filter(o=>o.eventId===id);
  expect(occurrences.map(o=>o.date)).toEqual([date]);
  expect(matchAdmission(occurrences[0].event.admission,normaliseAdmissionFilter({status:"free",maxPence:0})).matches).toBe(true);
  expect(resolvedGeography(occurrences[0].event).point).toBeNull();
 }
});
