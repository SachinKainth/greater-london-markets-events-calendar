import { getEventsForDate } from "../js/core/eventEngine.js";
import { calendarData } from "../js/data/2027/calendar.js";
const find=key=>getEventsForDate(new Date(key+"T12:00:00"),calendarData).filter(e=>e.name==="Maltby Street Market");
describe("Maltby Street 2027 reopening",()=>{
  test.each(["2027-01-02","2027-01-03"])("closed before confirmed reopening %s",key=>{
    expect(find(key)).toEqual([]);
  });
  test("January 9 reopening is explicit, hours not assumed",()=>{
    const entries=find("2027-01-09");
    expect(entries).toHaveLength(1);
    expect(entries[0]).not.toHaveProperty("scheduleStatus");
    expect(entries[0]).not.toHaveProperty("time");
  });
  test("subsequent weekends remain normal projections",()=>{
    expect(find("2027-01-10")[0]).toMatchObject({time:"11:00–16:00",scheduleStatus:"normal"});
    expect(find("2027-01-16")[0]).toMatchObject({time:"10:30–17:00 (approximate)",scheduleStatus:"normal"});
  });
  test("no extrapolated seasonal Friday",()=>{
    expect(find("2027-07-02")).toEqual([]);
  });
});
