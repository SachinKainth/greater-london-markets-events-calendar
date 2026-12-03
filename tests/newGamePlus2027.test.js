import { getEventsForDate } from "../js/core/eventEngine.js";
import { calendarData } from "../js/data/2027/calendar.js";
const find=key=>getEventsForDate(new Date(key+"T12:00:00"),calendarData).filter(e=>e.name==="New Game Plus — London Games Festival");
describe("New Game Plus public expo 2027",()=>{
  test.each(["2027-04-16","2027-04-17"])("public expo %s",key=>{
    const entries=find(key);
    expect(entries).toHaveLength(1);
    expect(entries[0]).toMatchObject({time:"10:00–18:00",location:"Business Design Centre, 52 Upper Street, London N1 0QH",category:"exhibitions",link:"https://festival.games.london/new-game-plus"});
    expect(entries[0]).not.toHaveProperty("scheduleStatus");
  });
  test.each(["2027-04-12","2027-04-13","2027-04-14","2027-04-15","2027-04-18","2027-04-19"])("no invented expo dates %s",key=>{
    expect(find(key)).toEqual([]);
  });
  test("industry-only market not published as public expo",()=>{
    expect(calendarData.individualEvents.some(e=>/gamesFinanceMarket|screenPlay/i.test(e.eventId))).toBe(false);
  });
});
