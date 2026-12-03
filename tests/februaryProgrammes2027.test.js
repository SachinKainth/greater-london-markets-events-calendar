import { calendarData } from "../js/data/2027/calendar.js";
import { getEventsForDate } from "../js/core/eventEngine.js";
const dates = (start, count) => Array.from({length:count}, (_,i) => { const d=new Date(start+"T00:00:00Z"); d.setUTCDate(d.getUTCDate()+i); return d.toISOString().slice(0,10); });
const expected = {
  listedPropertyShow: ["2027-02-05","2027-02-06"],
  creativeMileLove: ["2027-02-13","2027-02-14"],
  kewOrchids: dates("2027-02-06",37),
  kewOrchidsAfterHours: ["2027-02-12","2027-02-13","2027-02-19","2027-02-20","2027-02-26","2027-02-27"]
};
const find = (date,name) => getEventsForDate(new Date(...date.split("-").map((n,i)=>Number(n)-(i===1?1:0))),calendarData).find(e=>e.name===name);
describe("verified February programmes",()=>{
  test.each(Object.entries(expected))("%s has exactly the source-supported dates", (id,expectedDates)=>{
    expect(calendarData.individualEvents.filter(e=>e.eventId===id).map(e=>e.date)).toEqual(expectedDates);
    expect([...calendarData.monthlyEvents,...calendarData.weeklyEvents,...calendarData.normalSchedules].some(e=>e.eventId===id)).toBe(false);
  });
  test("Listed Property Show uses organiser's Saturday hours with a warning",()=>{
    expect(find("2027-02-05","The Listed Property Show").time).toBe("09:00–17:00");
    expect(find("2027-02-06","The Listed Property Show").time).toBe("09:00–16:00 (check organiser)");
    expect(find("2027-02-06","The Listed Property Show").link).toBe("https://www.lpoc.co.uk/the-listed-property-show-london/");
  });
  test("LOVE Art Trail stays multi-venue, not a fabricated address",()=>{
    expect(find("2027-02-13","LOVE Art Trail")).toMatchObject({location:"Multiple venues in Brentford, London",time:"11:00–17:00"});
  });
  test("Kew daily opening is not a claimed closing time; Monday conflict preserved",()=>{
    expect(find("2027-02-07","Kew Orchid Festival").time).toBe("From 10:30 (timed booking required)");
    for(const d of ["2027-02-08","2027-02-15","2027-02-22","2027-03-01","2027-03-08"]) expect(find(d,"Kew Orchid Festival").time).toBe("Timed booking required; check opening time");
    expect(find("2027-02-05","Kew Orchid Festival")).toBeUndefined();
    expect(find("2027-03-15","Kew Orchid Festival")).toBeUndefined();
  });
  test("after-hours sessions are distinct, adult-only and not extended to other days",()=>{
    expect(find("2027-02-12","Kew Orchids After Hours (18+)").time).toBe("Entry slots 18:30 / 19:15 / 20:15; ends 22:00");
    expect(find("2027-02-12","Kew Orchid Festival")).toBeDefined();
    expect(find("2027-02-14","Kew Orchids After Hours (18+)")).toBeUndefined();
  });
  test("Imagine only contains individually selected named installations and pop-up",()=>{
    expect([...new Set(calendarData.individualEvents.filter(e=>/imagineSouthbank/i.test(e.eventId)).map(e=>e.eventId))].sort()).toEqual(["imagineSouthbankChalkboard","imagineSouthbankFamilyTrail","imagineSouthbankStoryNook"]);
  });
});
