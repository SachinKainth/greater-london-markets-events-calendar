/** @jest-environment node */
import {calendarData} from "../js/data/2027/calendar.js";
import {getEventsForDate} from "../js/core/eventEngine.js";
const events=key=>getEventsForDate(new Date(key+"T12:00:00"),calendarData);
test("all five public London Art Fair dates use the edition-specific venue visitor page",()=>{
 for(const d of ["20","21","22","23","24"]){
  const e=events("2027-01-"+d).find(x=>x.name==="London Art Fair");
  expect(e?.link).toBe("https://www.businessdesigncentre.co.uk/event/london-art-fair-2027/");
 }
});
test("all nine So Last Century dates link to public organiser hub rather than trader applications",()=>{
 const dates=["2027-03-07","2027-03-29","2027-05-03","2027-05-31","2027-06-20","2027-07-18","2027-08-30","2027-10-16","2027-10-17"];
 for(const d of dates){
  const e=events(d).find(x=>x.name.includes("So Last Century"));
  expect(e?.link).toBe("https://www.solastcenturyfair.co.uk/");
 }
});
