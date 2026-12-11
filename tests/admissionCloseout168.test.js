/** @jest-environment node */
import {calendarData} from "../js/data/2027/calendar.js";
import {buildOccurrenceIndex} from "../js/core/occurrenceIndex.js";
import {matchAdmission} from "../js/core/admissionFilter.js";
test("dated anime, comic con, Chelsea and Wimbledon tariffs preserve scope",()=>{
 const rows=buildOccurrenceIndex(calendarData).occurrences;
 const anime=rows.filter(r=>r.eventId==="londonAnimeGamingCon");
 expect(anime).toHaveLength(6);
 const prices={"2027-02-19":2000,"2027-02-20":2700,"2027-02-21":2000,"2027-08-27":1500,"2027-08-28":2700,"2027-08-29":2000};
 for(const row of anime){
  expect(matchAdmission(row.event.admission).status).toBe("paid");
  expect(row.event.admission.options[0].price).toEqual({kind:"from",minPence:prices[row.date]});
 }
 for(const row of rows.filter(r=>r.eventId==="mcmLondonComicCon")){
  expect(matchAdmission(row.event.admission).status).toBe(row.date.includes("-05-")?"paid":"unknown");
 }
 for(const row of rows.filter(r=>r.eventId==="rhsChelseaFlowerShow")){
  expect(matchAdmission(row.event.admission).status).toBe(Number(row.date.slice(-2))>=20?"paid":"unknown");
 }
 const wimbledon=rows.filter(r=>r.eventId==="wimbledonHomesAntiques");
 expect(wimbledon).toHaveLength(6);
 for(const row of wimbledon){
  expect(matchAdmission(row.event.admission).status).toBe("paid");
  expect(row.event.admission.options[0].price.amountPence).toBe(300);
 }
});
