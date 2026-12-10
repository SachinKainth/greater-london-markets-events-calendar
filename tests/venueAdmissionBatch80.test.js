/** @jest-environment node */
import {eventCatalog} from "../js/data/eventCatalog.js";
import {calendarData} from "../js/data/2027/calendar.js";
import {resolvedGeography} from "../js/core/geographyFilter.js";
import {matchAdmission,normaliseAdmissionFilter} from "../js/core/admissionFilter.js";
test("three source-backed venue points resolve without inventing an entrance",()=>{
 for(const [id,latitude,longitude] of [["collectFair",51.511342,-0.117374],["guildhallPancakeRaces",51.515611,-0.092163],["ultimateSnowdropSale",51.67573,-0.061373]]){
  const e=eventCatalog[id];
  expect(resolvedGeography(e).point).toEqual(expect.objectContaining({latitude,longitude}));
  expect(resolvedGeography({...e,location:"Different venue"}).point).toBeNull();
 }
});
test("reviewed August Hackney Flea occurrences receive free admission without leaking to unreviewed dates",()=>{
 const dates=["2027-08-28","2027-08-29"];
 for(const date of dates){
  const e=calendarData.individualEvents.find(e=>e.eventId==="hackneyFlea"&&e.date===date);
  expect(matchAdmission(e.overrides.admission,normaliseAdmissionFilter({status:"free",maxPence:0})).matches).toBe(true);
 }
 expect(calendarData.individualEvents.find(e=>e.eventId==="hackneyFlea"&&e.date==="2027-03-13").overrides?.admission).toBeUndefined();
});
