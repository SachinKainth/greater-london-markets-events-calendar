import { getEventsForDate } from "../js/core/eventEngine.js";
import { calendarData } from "../js/data/2027/calendar.js";
const find=(key,name)=>getEventsForDate(new Date(key+"T12:00:00"),calendarData).filter(e=>e.name===name);
describe("Barking and Brixton conservative 2027 patterns",()=>{
  test.each(["2027-02-01","2027-02-02","2027-02-04","2027-02-05","2027-02-06"])("Barking common trading days %s",key=>{
    const entries=find(key,"Barking Market");
    expect(entries).toHaveLength(1);
    expect(entries[0]).toMatchObject({time:"09:00–17:00",scheduleStatus:"normal"});
  });
  test.each(["2027-02-03","2027-02-07","2027-01-01","2027-12-25"])("Barking unverified day %s absent",key=>{
    expect(find(key,"Barking Market")).toEqual([]);
  });
  test("Brixton Monday hours",()=>{
    const entries=find("2027-02-01","Brixton Village / Market Row");
    expect(entries).toHaveLength(1);
    expect(entries[0]).toMatchObject({time:"08:00–18:00",scheduleStatus:"normal"});
  });
  test.each(["2027-02-02","2027-02-03","2027-02-04","2027-02-05","2027-02-06","2027-02-07"])("Brixton %s uses operator-published market hours",key=>{
    const entries=find(key,"Brixton Village / Market Row");
    expect(entries).toHaveLength(1);
    expect(entries[0].scheduleStatus).toBe("normal");
    expect(entries[0].time).toBe("08:00–24:00");
  });
  test.each(["2027-01-01","2027-12-25","2027-12-26"])("Brixton holiday %s withheld",key=>{
    expect(find(key,"Brixton Village / Market Row")).toEqual([]);
  });
});
