import { getEventsForDate } from "../js/core/eventEngine.js";
import { calendarData } from "../js/data/2027/calendar.js";
const dates=["2027-03-05","2027-03-06","2027-03-07","2027-04-02","2027-04-03","2027-04-04","2027-05-07","2027-05-08","2027-05-09","2027-06-04","2027-06-05","2027-06-06","2027-07-02","2027-07-03","2027-07-04","2027-08-06","2027-08-07","2027-08-08","2027-09-03","2027-09-04","2027-09-05","2027-10-01","2027-10-02","2027-10-03","2027-11-05","2027-11-06","2027-11-07","2027-12-03","2027-12-04","2027-12-05"];
const find=(key,name)=>getEventsForDate(new Date(key+"T12:00:00"),calendarData).filter(e=>e.name===name);
describe("Spitalfields Arts Market and public Guildhall race",()=>{
  test.each(dates)("Arts Market %s",key=>{
    const entries=find(key,"Spitalfields Arts Market");
    expect(entries).toHaveLength(1);
    expect(entries[0]).toMatchObject({location:"Market Street, Spitalfields, London E1",category:"art-markets",link:"https://www.spitalfields.co.uk/spitalfields-arts-market/"});
    expect(entries[0]).not.toHaveProperty("time");
    expect(entries[0]).not.toHaveProperty("scheduleStatus");
  });
  test("all and only announced arts dates",()=>{
    expect(calendarData.individualEvents.filter(e=>e.eventId==="spitalfieldsArtsMarket").map(e=>e.date)).toEqual(dates);
  });
  test("public spectator start differs from committee's administrative window",()=>{
    const entries=find("2027-02-09","Guildhall Inter-Livery Pancake Races");
    expect(entries).toHaveLength(1);
    expect(entries[0]).toMatchObject({time:"From 12:00",location:"Guildhall Yard, London EC2V 5AE",link:"https://onecitylondon.com/event/inter-livery-pancake-day-race/"});
    expect(entries[0]).not.toHaveProperty("scheduleStatus");
    expect(find("2027-02-08","Guildhall Inter-Livery Pancake Races")).toEqual([]);
  });
});
