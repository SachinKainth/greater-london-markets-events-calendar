import { getEventsForDate, getNormalScheduleEvents } from "../js/core/eventEngine.js";
import { buildCalendar } from "../js/core/calendar.js";
import { calendarData } from "../js/data/2027/calendar.js";
const expected = {
  "barnesFarmers": 51,
  "brookGreenFarmers": 51,
  "bermondseyAntiqueMarket": 52,
  "alfiesAntiques": 259,
  "berwickStreetMarket": 311,
  "broadwayMarket": 102,
  "blueMarket": 311,
  "archwayMarket": 51,
  "camdenPassageMarket": 103,
  "chapelMarket": 310,
  "exmouthMarket": 260,
  "nagsHeadIndoorMarket": 362,
  "stroudGreenMarket": 51,
  "tufnellParkMarket": 51,
  "brickLaneStreetMarket": 51,
  "columbiaRoadFlowerMarket": 51,
  "petticoatLaneMarket": 51,
  "whitechapelMarket": 311,
  "chrispStreetMarket": 311,
  "romanRoadMarket": 155,
  "romanRoadSquareMarket": 311,
  "watneyMarket": 311,
  "bethnalGreenMarket": 311,
  "catfordMarket": 311,
  "deptfordMarket": 155,
  "brockleyMarket": 51,
  "beckenhamPlaceFarmers": 51,
  "eastStreetMarket": 310,
  "camberwellGreenMarket": 51,
  "churchStreetMarket": 311,
  "chatsworthRoadMarket": 51,
  "bromleyCharterMarket": 155,
  "enfieldMarket": 155,
  "crystalPalaceFoodMarket": 51,
  "beresfordSquareMarket": 362,
  "camdenMarket": 362
};
const names = {
  "barnesFarmers": "Barnes Farmers Market",
  "brookGreenFarmers": "Brook Green Farmers Market",
  "bermondseyAntiqueMarket": "Bermondsey Antique Market",
  "alfiesAntiques": "Alfies Antique Market",
  "berwickStreetMarket": "Berwick Street Market",
  "broadwayMarket": "Broadway Market",
  "blueMarket": "The Blue Market",
  "archwayMarket": "Archway Market",
  "camdenPassageMarket": "Camden Passage Market",
  "chapelMarket": "Chapel Market",
  "exmouthMarket": "Exmouth Market",
  "nagsHeadIndoorMarket": "Nag's Head Indoor Market",
  "stroudGreenMarket": "Stroud Green Market",
  "tufnellParkMarket": "Tufnell Park Market",
  "brickLaneStreetMarket": "Brick Lane Sunday Market",
  "columbiaRoadFlowerMarket": "Columbia Road Flower Market",
  "petticoatLaneMarket": "Petticoat Lane Market",
  "whitechapelMarket": "Whitechapel Market",
  "chrispStreetMarket": "Chrisp Street Market",
  "romanRoadMarket": "Roman Road Market",
  "romanRoadSquareMarket": "Roman Road Square Market",
  "watneyMarket": "Watney Market",
  "bethnalGreenMarket": "Bethnal Green Market",
  "catfordMarket": "Catford Market",
  "deptfordMarket": "Deptford Market",
  "brockleyMarket": "Brockley Market",
  "beckenhamPlaceFarmers": "Food & Farmers Market at Beckenham Place Park",
  "eastStreetMarket": "East Street Market",
  "camberwellGreenMarket": "Camberwell Green Market",
  "churchStreetMarket": "Church Street Market",
  "chatsworthRoadMarket": "Chatsworth Road Market",
  "bromleyCharterMarket": "Bromley Charter Market",
  "enfieldMarket": "Enfield Market",
  "crystalPalaceFoodMarket": "Crystal Palace Food Market",
  "beresfordSquareMarket": "Beresford Square Market",
  "camdenMarket": "Camden Market"
};
const date = (m,d) => new Date(2027,m-1,d);
const rule = { eventId: "barnesFarmers", days: {6:{opens:"08:30",closes:"14:00"}} };
const data = (normalSchedules, individualEvents=[]) => ({year:2027, monthlyEvents:[], weeklyEvents:[], normalSchedules, individualEvents});
describe("normal schedules: validation and independent publication assertions", () => {
  test("matches only source-supported weekday patterns; no duplicate names per day", () => {
    const counts = Object.fromEntries(Object.keys(names).map(id=>[id,0]));
    for (let i=0;i<365;i++) {
      const events = getNormalScheduleEvents(new Date(2027,0,1+i),calendarData);
      expect(new Set(events.map(e=>e.name)).size).toBe(events.length);
      for(const event of events) {
        expect(event.scheduleStatus).toBe("normal");
        const id = Object.keys(names).find(id=>names[id]===event.name);
        expect(id).toBeDefined();
        counts[id]++;
      }
    }
    expect(counts).toEqual(expected);
  });
  test("weekend and weekday-specific hours, approximate closing and holidays", () => {
    const find = (d,name) => getNormalScheduleEvents(d,calendarData).find(e=>e.name===name);
    expect(find(date(2,6),"Broadway Market").time).toBe("09:00–17:00");
    expect(find(date(2,7),"Broadway Market").time).toBe("10:00–17:00");
    expect(find(date(2,5),"Broadway Market")).toBeUndefined();
    expect(find(date(2,3),"Camden Passage Market").time).toBe("08:00–17:00 (approximate)");
    expect(find(date(2,1),"Nag's Head Indoor Market").time).toBe("08:00–20:30");
    expect(find(date(2,5),"Nag's Head Indoor Market").time).toBe("08:00–22:30");
    expect(find(date(2,7),"Nag's Head Indoor Market").time).toBe("08:00–20:00");
    for(const d of [date(1,1),date(12,25),date(12,26)]) expect(getNormalScheduleEvents(d,calendarData)).toEqual([]);
  });
  test("batch two preserves weekday-specific hours and distinct neighbouring markets", () => {
    const find = (d,name) => getNormalScheduleEvents(d,calendarData).find(e=>e.name===name);
    expect(find(date(2,6),"East Street Market").time).toBe("08:00–18:30");
    expect(find(date(2,7),"East Street Market").time).toBe("08:00–16:00");
    expect(find(date(2,1),"East Street Market")).toBeUndefined();
    expect(find(date(2,3),"Deptford Market").time).toBe("09:00–17:30");
    expect(find(date(2,4),"Deptford Market")).toBeUndefined();
    expect(find(date(2,4),"Bromley Charter Market").time).toBe("09:00–17:00");
    expect(find(date(2,4),"Enfield Market").time).toBe("09:00–16:00");
    expect(find(date(2,2),"Bromley Charter Market")).toBeUndefined();
    expect(find(date(2,7),"Food & Farmers Market at Beckenham Place Park").time).toBe("10:00–15:00");
    expect(find(date(2,6),"Brockley Market").time).toBe("10:00–14:00");
    expect(find(date(2,6),"Church Street Market").time).toBe("08:00–18:00");
    expect(find(date(2,6),"Alfies Antique Market")).toBeDefined();
    expect(find(date(2,2),"Camden Market").time).toBe("10:00–19:00");
  });
  test("absence, other year, explicit date precedence, null hours, bounds, ordinal and exclusions", () => {
    expect(getNormalScheduleEvents(date(2,6),data(undefined))).toEqual([]);
    expect(getNormalScheduleEvents(new Date(2026,1,7),data([rule]))).toEqual([]);
    const explicit={eventId:rule.eventId,date:"2027-02-06",overrides:{time:"09:00–13:00"}};
    const result=getEventsForDate(date(2,6),data([rule],[explicit]));
    expect(result).toHaveLength(1);
    expect(result[0].time).toBe("09:00–13:00");
    expect(result[0]).not.toHaveProperty("scheduleStatus");
    expect(getNormalScheduleEvents(date(2,6),data([{...rule,days:{6:null}}]))[0]).not.toHaveProperty("time");
    const scoped={...rule,from:"2027-02-01",until:"2027-04-30",ordinal:2,exclude:{months:[3],dates:["2027-04-10"]}};
    expect(getNormalScheduleEvents(date(2,13),data([scoped]))).toHaveLength(1);
    for(const d of [date(1,9),date(2,6),date(3,13),date(4,10),date(5,8)]) expect(getNormalScheduleEvents(d,data([scoped]))).toEqual([]);
  });
  test.each([null,{},[null],[{...rule,eventId:"missing"}],[rule,rule],[{...rule,days:{}}],[{...rule,days:[]}],[{...rule,days:{7:null}}],[{...rule,days:{6:{opens:"25:00",closes:"26:00"}}}],[{...rule,days:{6:{opens:"14:00",closes:"08:30"}}}],[{...rule,days:{6:{opens:"08:30",closes:"14:00",approximate:"yes"}}}],[{...rule,days:{6:{opens:8,closes:"14:00"}}}],[{...rule,days:{6:false}}],[{...rule,days:null}],[{...rule,from:"2027-02-30"}],[{...rule,until:"2028-01-01"}],[{...rule,from:"2027-04-01",until:"2027-02-01"}],[{...rule,ordinal:0}],[{...rule,ordinal:1.5}],[{...rule,ordinal:6}],[{...rule,exclude:{dates:["2027-02-30"]}}]].map(value=>[value]))("rejects malformed rules %#", value=> {
    expect(()=>getNormalScheduleEvents(date(2,6),data(value))).toThrow();
  });
  test("rejects overlap with legacy rule IDs", () => {
    expect(()=>getNormalScheduleEvents(date(2,6),{...data([rule]),weeklyEvents:[{eventId:rule.eventId}]})).toThrow();
  });
  test("lazy regular-market group is labelled, expands once, preserves link and status", () => {
    document.body.innerHTML='<div id="calendar"></div>';
    buildCalendar(data([rule]),new Date(2026,0,1));
    const details=document.querySelector(".normal-schedules");
    expect(details.querySelector("summary").textContent).toContain("check before travel");
    expect(details.querySelector(".event")).toBeNull();
    details.dispatchEvent(new Event("toggle"));
    expect(details.querySelector(".event")).toBeNull();
    details.open=true;
    details.dispatchEvent(new Event("toggle"));
    expect(details.querySelector(".normal-schedule-note").textContent).toContain("not a confirmed opening");
    expect(details.querySelectorAll(".event")).toHaveLength(1);
    expect(details.querySelector(".event").dataset.scheduleStatus).toBe("normal");
    expect(details.querySelector("a").href).toBe("https://barnesfarmersmarket.co.uk/about-us/");
    details.dispatchEvent(new Event("toggle"));
    expect(details.querySelectorAll(".event")).toHaveLength(1);
  });
});
