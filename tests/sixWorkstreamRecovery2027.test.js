import { getEventsForDate, getNormalScheduleEvents } from "../js/core/eventEngine.js";
import { calendarData } from "../js/data/2027/calendar.js";
const date=key=>new Date(key+"T12:00:00");
const find=(key,name)=>getEventsForDate(date(key),calendarData).filter(e=>e.name===name);
describe("six-workstream recovery",()=>{
  test.each(["2027-01-03","2027-02-07"])("Giant London Flea %s public session",key=>{
    const entries=find(key,"The Giant London Flea");
    expect(entries).toHaveLength(1);
    expect(entries[0].time).toBe("10:00–17:00");
    expect(entries[0].location).toBe("Queen Elizabeth Olympic Park Multi-Storey Car Park, 3 Lesney Avenue, London E15 2GZ");
    expect(entries[0]).not.toHaveProperty("scheduleStatus");
  });
  test("malformed March flea edition stays absent",()=>{
    expect(find("2027-03-07","The Giant London Flea")).toEqual([]);
  });
  test.each(["2027-02-03","2027-02-04","2027-02-05"])("Chalton Street %s approximate normal hours",key=>{
    const entries=getNormalScheduleEvents(date(key),calendarData).filter(e=>e.name==="Chalton Street Market (Mon/Tue trial — check council)");
    expect(entries).toHaveLength(1);
    expect(entries[0].time).toBe("10:00–16:00 (approximate)");
    expect(entries[0].scheduleStatus).toBe("normal");
  });
  test.each(["2027-02-01","2027-02-02","2027-02-06","2027-01-01","2027-03-26"])("Chalton Street %s withheld",key=>{
    expect(find(key,"Chalton Street Market (Mon/Tue trial — check council)")).toEqual([]);
  });
  test("Treasure House paid preview distinguished from general days",()=>{
    expect(find("2027-06-23","The Treasure House Fair — Preview Day")[0].time).toBe("11:00–21:00");
    expect(find("2027-06-23","The Treasure House Fair")).toEqual([]);
    expect(find("2027-06-24","The Treasure House Fair")[0].time).toBe("11:00–20:00");
  });
});
