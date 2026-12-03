import { getEventsForDate } from "../js/core/eventEngine.js";
import { calendarData } from "../js/data/2027/calendar.js";
const find=(key)=>getEventsForDate(new Date(key+"T12:00:00"),calendarData).filter(e=>e.name==="Flowers");
describe("2027 published Flower Market calendar",()=>{
  test.each(["2027-02-07","2027-03-07","2027-04-04","2027-10-03","2027-11-07","2027-12-05"])("winter hours for %s",key=>{
    expect(find(key)).toHaveLength(1);
    expect(find(key)[0].time).toBe("09:00–15:30");
  });
  test.each(["2027-05-02","2027-06-06","2027-07-04","2027-08-01","2027-09-05"])("summer hours for %s",key=>{
    expect(find(key)).toHaveLength(1);
    expect(find(key)[0].time).toBe("09:00–16:00");
  });
  test("no January market or additional Sunday editions",()=>{
    const all=[];
    for(let d=new Date(2027,0,1,12);d.getFullYear()===2027;d.setDate(d.getDate()+1)){
      const key=[d.getFullYear(),String(d.getMonth()+1).padStart(2,"0"),String(d.getDate()).padStart(2,"0")].join("-");
      if(find(key).length)all.push(key);
    }
    expect(all).toEqual(["2027-02-07","2027-03-07","2027-04-04","2027-05-02","2027-06-06","2027-07-04","2027-08-01","2027-09-05","2027-10-03","2027-11-07","2027-12-05"]);
  });
});
