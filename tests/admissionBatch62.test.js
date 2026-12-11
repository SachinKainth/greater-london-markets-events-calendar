/** @jest-environment node */
import {calendarData} from "../js/data/2027/calendar.js";
import {buildOccurrenceIndex} from "../js/core/occurrenceIndex.js";
import {matchAdmission,normaliseAdmissionFilter} from "../js/core/admissionFilter.js";
test("dated flea admission and October card tariff do not leak into unreviewed dates",()=>{
 const rows=buildOccurrenceIndex(calendarData).occurrences;
 const expected=new Map([
  ["giantLondonFlea|2027-01-03",200],["giantLondonFlea|2027-02-07",200],
  ["hackneyFlea|2027-01-09",0],["hackneyFlea|2027-01-10",0],
  ["hackneyFlea|2027-02-13",0],["hackneyFlea|2027-02-14",0],
  ["hackneyFlea|2027-04-03",0],["hackneyFlea|2027-04-04",0],
  ["hackneyFlea|2027-08-28",0],["hackneyFlea|2027-08-29",0],
  ["hackneyFlea|2027-05-08",0],
  ["hackneyFlea|2027-05-09",0],
  ["hackneyFlea|2027-06-12",0],
  ["hackneyFlea|2027-06-13",0],
  ["hackneyFlea|2027-07-10",0],
  ["hackneyFlea|2027-07-11",0],
  ["hackneyFlea|2027-09-11",0],
  ["hackneyFlea|2027-09-12",0],
  ["bigSouthLondonFlea|2027-01-16",200],["peckhamSalvageYard|2027-01-17",200],
  ["hackneyFlea|2027-10-16",0],
  ["hackneyFlea|2027-10-17",0],
  ["hackneyFlea|2027-11-27",0],
  ["hackneyFlea|2027-11-28",0],
  ["bigSouthLondonFlea|2027-10-23",200],
  ["peckhamSalvageYard|2027-04-11",200],
  ["peckhamSalvageYard|2027-10-24",200],
  ["cardMarketLondon|2027-10-31",1000],["cardMarketLondon|2027-02-21",1000],["bigSouthLondonFlea|2027-04-10",200]
 ]);
 const seen=new Set();
 for(const row of rows.filter(r=>["giantLondonFlea","hackneyFlea","bigSouthLondonFlea","peckhamSalvageYard","cardMarketLondon"].includes(r.eventId))){
  const key=row.eventId+"|"+row.date,price=expected.get(key),admission=row.event.admission;
  if(price===undefined){expect(matchAdmission(admission).status).toBe("unknown");continue;}
  seen.add(key);
  expect(matchAdmission(admission).status).toBe(price?"paid":"free");
  expect(matchAdmission(admission,normaliseAdmissionFilter({maxPence:price,includeUnknown:true})).matches).toBe(true);
  if(price)expect(matchAdmission(admission,normaliseAdmissionFilter({maxPence:price-1,includeUnknown:true})).matches).toBe(false);
 }
 expect(seen.size).toBe(30);
});
