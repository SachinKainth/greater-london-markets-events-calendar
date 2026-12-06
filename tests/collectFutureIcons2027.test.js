import { getEventsForDate } from "../js/core/eventEngine.js";
import { calendarData } from "../js/data/2027/calendar.js";
const find=(key,name)=>getEventsForDate(new Date(key+"T12:00:00"),calendarData).filter(e=>e.name===name);
describe("Collect and Future Icons 2027 public fair dates",()=>{
  test.each([["2027-02-26","11:00–20:00"],["2027-02-27","11:00–18:00"],["2027-02-28","11:00–17:00"]])("Collect %s public hours", (key,time)=>{
    const entries=find(key,"Collect contemporary craft fair");
    expect(entries).toHaveLength(1);
    expect(entries[0]).toMatchObject({time,location:"Somerset House, Strand, London WC2R 1LA",link:"https://www.somersethouse.org.uk/press/somerset-house-announces-2027-programme-highlights"});
  });
  test.each(["2027-05-12","2027-05-13","2027-05-14","2027-05-15"])("Future Icons %s has no inherited hours",key=>{
    const entries=find(key,"Future Icons Selects");
    expect(entries).toHaveLength(1);
    expect(entries[0].location).toBe("Shoreditch Tab Centre, 3 Godfrey Place, London E2 7NT");
    expect(entries[0]).not.toHaveProperty("time");
  });
  test("private and preview dates excluded",()=>{
    for(const key of ["2027-02-24","2027-02-25"])expect(find(key,"Collect contemporary craft fair")).toEqual([]);
    expect(find("2027-05-11","Future Icons Selects")).toEqual([]);
  });
});

test("Collect visitor fallback is the venue's retrieved 2027 programme",()=>{
 const rule=calendarData.individualEvents.filter(e=>e.eventId==="collectFair");
 expect(rule).toHaveLength(3);
 expect(rule.every(e=>e.overrides.link==="https://www.somersethouse.org.uk/press/somerset-house-announces-2027-programme-highlights")).toBe(true);
});
