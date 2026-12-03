import { getEventsForDate } from "../js/core/eventEngine.js";
import { calendarData } from "../js/data/2027/calendar.js";
const find=key=>getEventsForDate(new Date(key+"T12:00:00"),calendarData).filter(e=>e.name.startsWith("London Bookshop Crawl"));
describe("individually announced Bookshop Crawl swap",()=>{
  test("book swap date, venue, ticket link and hours",()=>{
    const entries=find("2027-02-13");
    expect(entries).toHaveLength(1);
    expect(entries[0]).toMatchObject({name:"London Bookshop Crawl — Book Swap at the Feminist Library",location:"The Feminist Library, Sojourner Truth Community Centre, 161 Sumner Road, Peckham, London SE15 6JL",time:"13:30–15:30",category:"pop-ups",link:"https://ko-fi.com/s/e28da45323"});
    expect(entries[0]).not.toHaveProperty("scheduleStatus");
  });
  test.each(["2027-02-12","2027-02-14"])("no blanket programme entry %s",key=>{
    expect(find(key)).toEqual([]);
  });
});
