import { getEventsForDate } from "../js/core/eventEngine.js";
import { calendarData } from "../js/data/2027/calendar.js";
const find=(key,name)=>getEventsForDate(new Date(key+"T12:00:00"),calendarData).filter(e=>e.name===name);
describe("Maida Hill and Kingston 2027",()=>{
  test.each(["2027-02-05","2027-02-06"])("Maida Hill %s projected normal hours",key=>{
    const entries=find(key,"Maida Hill Market");
    expect(entries).toHaveLength(1);
    expect(entries[0]).toMatchObject({time:"08:00–18:00",scheduleStatus:"normal"});
  });
  test.each(["2027-02-04","2027-02-07","2027-01-01","2027-03-26","2027-12-25"])("Maida Hill %s not projected",key=>{
    expect(find(key,"Maida Hill Market")).toEqual([]);
  });
  test.each([["2027-01-02","10:00–20:00 (gift stalls; food and bar hours vary)"],["2027-01-03","10:00–18:00 (gift stalls; food and bar hours vary)"]])("Kingston %s gift-stall hours", (key,time)=>{
    const entries=find(key,"Kingston Christmas Market");
    expect(entries).toHaveLength(1);
    expect(entries[0]).toMatchObject({time,location:"Ancient Market Place, Kingston upon Thames KT1 1JS"});
    expect(entries[0]).not.toHaveProperty("scheduleStatus");
  });
  test("New Year's Day gift-stall hours now corroborated by BID",()=>{
    expect(find("2027-01-01","Kingston Christmas Market")).toHaveLength(1);
    expect(find("2027-01-01","Kingston Christmas Market")[0].time).toBe("10:00–20:00 (gift stalls; food and bar hours vary)");
  });
});
