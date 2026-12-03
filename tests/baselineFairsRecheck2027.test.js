import { getEventsForDate } from "../js/core/eventEngine.js";
import { calendarData } from "../js/data/2027/calendar.js";
const find=(date,name)=>getEventsForDate(new Date(date+"T12:00:00"),calendarData).find(e=>e.name===name);
describe("baseline fair 2027 organiser corrections",()=>{
  test.each([["2027-05-29","11:00–21:00"],["2027-05-30","11:00–21:00"],["2027-05-31","11:00–20:00"]])("Foodies Festival %s has day-specific hours",(date,time)=>{
    const event=find(date,"Foodies Festival");
    expect(event.time).toBe(time);
    expect(event.link).toBe("https://foodiesfestival.com/events/syon-park-london-2/");
  });
  test("Kensington standard visitor hours exclude early entry",()=>{
    const event=find("2027-05-30","Kensington Antiques Fair");
    expect(event.time).toBe("10:00–15:00");
    expect(event.link).toBe("https://kensingtonantiquesfair.co.uk/tickets/kensington-antiques-fair-2/");
  });
  test("CADA verified hours are unchanged",()=>{
    for(const [date,time] of [["2027-03-18","12:00–20:00"],["2027-03-19","11:00–18:00"],["2027-03-20","11:00–18:00"],["2027-03-21","11:00–17:00"]])expect(find(date,"CADA Art & Antiques Fair").time).toBe(time);
  });
});
