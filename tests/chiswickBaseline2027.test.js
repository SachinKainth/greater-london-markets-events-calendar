import { getEventsForDate } from "../js/core/eventEngine.js";
import { calendarData } from "../js/data/2027/calendar.js";
const find=(key)=>getEventsForDate(new Date(key+"T12:00:00"),calendarData).filter(e=>e.name==="Flowers");
describe("2027 published Flower Market calendar",()=>{
  test.each(["2027-02-07","2027-03-07","2027-04-04","2027-10-03","2027-11-07","2027-12-05"])("winter hours for %s",key=>{
    expect(find(key)).toHaveLength(1);
    expect(find(key)[0]).not.toHaveProperty("scheduleStatus");
    expect(find(key)[0].time).toBe("09:00–15:30");
  });
  test.each(["2027-09-05","2027-06-06","2027-07-04","2027-08-01","2027-09-05"])("summer hours for %s",key=>{
    expect(find(key)).toHaveLength(1);
    expect(find(key)[0]).not.toHaveProperty("scheduleStatus");
    expect(find(key)[0].time).toBe("09:00–16:00");
  });
  test("no January market or additional Sunday editions",()=>{
    const all=[];
    for(let d=new Date(2027,0,1,12);d.getFullYear()===2027;d.setDate(d.getDate()+1)){
      const key=[d.getFullYear(),String(d.getMonth()+1).padStart(2,"0"),String(d.getDate()).padStart(2,"0")].join("-");
      if(find(key).length)all.push(key);
    }
    expect(all).toEqual(["2027-02-07","2027-03-07","2027-04-04","2027-09-05","2027-06-06","2027-07-04","2027-08-01","2027-09-05","2027-10-03","2027-11-07","2027-12-05"]);
  });
});

describe("Chiswick normal schedule migration",()=>{
  const events=(key,name)=>getEventsForDate(new Date(key+"T12:00:00"),calendarData).filter(e=>e.name===name);
  test("no 2027 legacy rules remain",()=>{
    expect(calendarData.monthlyEvents).toEqual([]);
    expect(calendarData.weeklyEvents).toEqual([]);
  });
  test.each(["2027-02-07","2027-03-07","2027-04-04","2027-05-02","2027-06-06","2027-07-04","2027-08-01"])("announced car boot %s is confirmed once",key=>{
    expect(events(key,"Car Boot Sale")).toHaveLength(1);
    expect(events(key,"Car Boot Sale")[0]).not.toHaveProperty("scheduleStatus");
  });
  test("later car boot is normal, January absent",()=>{
    expect(events("2027-09-05","Car Boot Sale")).toHaveLength(1);
    expect(events("2027-09-05","Car Boot Sale")[0].scheduleStatus).toBe("normal");
    expect(events("2027-01-03","Car Boot Sale")).toEqual([]);
  });
  test.each([["2027-02-07","Duck Pond"],["2027-02-14","Antiques"],["2027-02-21","Cheese"],["2027-02-28","FoodSt"],["2027-02-07","The Food Market"]])("%s %s is labelled normal", (key,name)=>{
    expect(events(key,name)).toHaveLength(1);
    expect(events(key,name)[0].scheduleStatus).toBe("normal");
  });
  test("withheld holiday projections do not render",()=>{
    expect(events("2027-12-26","FoodSt")).toEqual([]);
    expect(events("2027-12-26","The Food Market")).toEqual([]);
    expect(events("2027-03-28","The Food Market")).toEqual([]);
  });
});
