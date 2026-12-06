/** @jest-environment node */
import {calendarData} from "../js/data/2027/calendar.js";
import {getEventsForDate} from "../js/core/eventEngine.js";
test("2027 parade uses verified public visitor guide",()=>{
 const e=getEventsForDate(new Date("2027-01-01T12:00:00"),calendarData).find(x=>/Parade/i.test(x.name));
 expect(e?.link).toBe("https://www.visitlondon.com/things-to-do/event/42844535-new-year-s-day-in-london");
});
