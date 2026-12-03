import { getNormalScheduleEvents } from "../js/core/eventEngine.js";
import { calendarData } from "../js/data/2027/calendar.js";
const find=(key,name)=>getNormalScheduleEvents(new Date(key+"T12:00:00"),calendarData).find(e=>e.name===name);
describe("resolved market holds: source-supported normal patterns",()=>{
  test("Stepney City Farm Farmers' Market normal Saturday and exclusions",()=>{
    expect(find("2027-02-06","Stepney City Farm Farmers' Market")).toMatchObject({time:"10:00–15:00",scheduleStatus:"normal"});
    expect(find("2027-12-25","Stepney City Farm Farmers' Market")).toBeUndefined();
  });
  test("Stoke Newington Farmers' Market normal Saturday and exclusions",()=>{
    expect(find("2027-02-06","Stoke Newington Farmers' Market")).toMatchObject({time:"10:00–14:30",scheduleStatus:"normal"});
    expect(find("2027-12-25","Stoke Newington Farmers' Market")).toBeUndefined();
  });
  test("Elephant Passage Latin American Market normal Saturday and exclusions",()=>{
    expect(find("2027-02-06","Elephant Passage Latin American Market")).toMatchObject({time:"10:00–16:00",scheduleStatus:"normal"});
    expect(find("2027-12-25","Elephant Passage Latin American Market")).toBeUndefined();
  });
  test("South Harrow Indoor Market normal Saturday and exclusions",()=>{
    expect(find("2027-02-06","South Harrow Indoor Market")).toMatchObject({time:"07:30–19:30",scheduleStatus:"normal"});
    expect(find("2027-12-25","South Harrow Indoor Market")).toBeUndefined();
  });
  test("Borough Market normal Saturday and exclusions",()=>{
    expect(find("2027-02-06","Borough Market")).toMatchObject({time:"09:00–17:00",scheduleStatus:"normal"});
    expect(find("2027-12-25","Borough Market")).toBeUndefined();
  });
  test("Borough normal weekdays and Sunday differ from festive Monday",()=>{
    expect(find("2027-02-01","Borough Market")).toBeUndefined();
    expect(find("2027-02-02","Borough Market").time).toBe("10:00–17:00");
    expect(find("2027-02-07","Borough Market").time).toBe("10:00–16:00");
    expect(find("2027-01-01","Borough Market")).toBeUndefined();
  });
  test("Elephant Passage does not imply Sunday trading",()=>{
    expect(find("2027-02-07","Elephant Passage Latin American Market")).toBeUndefined();
  });
});
