import { getEventsForDate } from "../js/core/eventEngine.js";
import { calendarData } from "../js/data/2027/calendar.js";
const day=(n)=>new Date(2027,1,n,12);
const find=(n,name)=>getEventsForDate(day(n),calendarData).filter(e=>e.name===name);
describe("Imagine individually announced creative drop-ins",()=>{
  test.each([10,11,12])("Story Nook %s February",n=>{
    const entries=find(n,"Imagine — Little Readers’ Story Nook");
    expect(entries).toHaveLength(1);
    expect(entries[0]).toMatchObject({category:"pop-ups",time:"From 11:00 (approx. 4 hours)",link:"https://www.southbankcentre.co.uk/whats-on/little-readers-story-nook/"});
    expect(entries[0]).not.toHaveProperty("scheduleStatus");
  });
  test.each([12,13,14,15,16,17,18,19,20])("Giant Chalkboard %s February",n=>{
    const entries=find(n,"Imagine — Giant Chalkboard");
    expect(entries).toHaveLength(1);
    expect(entries[0]).toMatchObject({category:"exhibitions",time:n===20?"10:30–15:00":"From 10:30 (approx. 5 hours 30 minutes)",link:"https://www.southbankcentre.co.uk/whats-on/giant-chalkboard/"});
    expect(entries[0]).not.toHaveProperty("scheduleStatus");
  });
  test.each([13,14,15,16,17,18,19])("Family Trail %s February",n=>{
    const entries=find(n,"Imagine — The Many: Family Trail");
    expect(entries).toHaveLength(1);
    expect(entries[0]).toMatchObject({category:"exhibitions",time:"From 10:30 (approx. 5 hours 30 minutes)",link:"https://www.southbankcentre.co.uk/whats-on/the-many-family-trail/"});
    expect(entries[0]).not.toHaveProperty("scheduleStatus");
  });
  test("no blanket festival listing or extra dates",()=>{
    const entries=calendarData.individualEvents.filter(e=>e.eventId.startsWith("imagineSouthbank"));
    expect(entries).toHaveLength(19);
    expect(new Set(entries.map(e=>e.date)).size).toBe(11);
    for(const n of [9,21]) expect(getEventsForDate(day(n),calendarData).some(e=>e.name.startsWith("Imagine —"))).toBe(false);
  });
});
