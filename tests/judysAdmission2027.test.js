/** @jest-environment node */
import {calendarData} from "../js/data/2027/calendar.js";
import {getEventsForDate} from "../js/core/eventEngine.js";
const time=(date,fragment)=>getEventsForDate(new Date(date+"T12:00:00"),calendarData).find(e=>e.name.includes(fragment))?.time;
test("Judy's explicit event times distinguish early and general admission",()=>{
 expect(time("2027-01-16","Marylebone")).toBe("10:30–15:30 (early entry; general entry from 11:30)");
 expect(time("2027-01-17","East London")).toBe("11:00–15:30 (early entry; general entry from 12:00)");
 expect(time("2027-01-29","Twilight")).toBe("18:00–21:30 (early entry; general entry from 19:00)");
 expect(time("2027-02-13","Blackheath")).toBe("11:00–15:30 (early entry; general entry from 12:00)");
 expect(time("2027-02-21","Chelsea")).toBe("11:00–16:00 (early entry; general entry from 12:00)");
 expect(time("2027-03-06","Regent")).toBe("10:30–16:00 (early entry; general entry from 11:30)");
 expect(time("2027-04-17","Marylebone")).toBe("10:30–15:30 (early entry; general entry from 11:30)");
});
test("where general entry time is not established, display advertised hours with ticket-time qualification",()=>{
 expect(time("2027-01-23","Hampstead")).toBe("10:30–15:30 (advertised hours; check entry ticket times)");
 expect(time("2027-02-14","Battersea")).toBe("10:30–15:30 (advertised hours; check entry ticket times)");
 expect(time("2027-02-28","Wandsworth")).toBe("11:00–16:00 (advertised hours; check entry ticket times)");
 for(const date of ["2027-03-20","2027-05-08"])expect(time(date,"Hyde Park")).toBe("10:30–16:00 (advertised hours; check entry ticket times)");
});
