/** @jest-environment node */
import {reviewCalendarSemantics} from "../scripts/validation/calendarSemantics.js";
const data=(changes={})=>({year:2027,status:"provisional",individualEvents:[],monthlyEvents:[],weeklyEvents:[],normalSchedules:[],...changes});
const edition=(id,date,overrides={})=>({eventId:id,date,overrides:{name:"Example Market",location:"Example Venue",time:"10:00–15:00",...overrides}});
const normal=(changes={})=>({eventId:"foodMarket",days:{6:{opens:"10:00",closes:"15:00"}},...changes});
const aliases=warnings=>warnings.filter(w=>w.field==="possibleDuplicate");

test("reports one candidate pair with all shared dates, without modifying data",()=>{
  const annual=data({individualEvents:[
    edition("foodMarket","2027-01-02"),edition("duckPond","2027-01-02",{name:"EXAMPLE market!"}),
    edition("foodMarket","2027-01-09"),edition("duckPond","2027-01-09")
  ]});
  const before=JSON.stringify(annual);
  expect(aliases(reviewCalendarSemantics(annual).warnings)).toEqual([expect.objectContaining({eventIds:["duckPond","foodMarket"],dateCount:2,dates:["2027-01-02","2027-01-09"]})]);
  expect(JSON.stringify(annual)).toBe(before);
});
test("same specific ticket link can flag different names and tracking URLs",()=>{
  const annual=data({individualEvents:[
    edition("foodMarket","2027-01-02",{name:"Winter bazaar",link:"https://www.example.com/e/winter?utm_source=one"}),
    edition("duckPond","2027-01-02",{name:"Collectors gathering",link:"https://example.com/e/winter?aff=two"})
  ]});
  expect(aliases(reviewCalendarSemantics(annual).warnings)).toHaveLength(1);
});
test("separate days, venues, or disjoint precise sessions are not alias candidates",()=>{
  const annual=data({individualEvents:[
    edition("foodMarket","2027-01-02"),edition("duckPond","2027-01-03"),
    edition("duckPond","2027-01-02",{location:"Another venue"}),
    edition("duckPond","2027-01-02",{time:"15:00–17:00"})
  ]});
  expect(aliases(reviewCalendarSemantics(annual).warnings)).toEqual([]);
});
test("generic shared venue homepage alone does not identify a duplicate",()=>{
  const annual=data({individualEvents:[
    edition("foodMarket","2027-01-02",{name:"Book fair",link:"https://example.com/"}),
    edition("duckPond","2027-01-02",{name:"Art show",link:"https://example.com/"})
  ]});
  expect(aliases(reviewCalendarSemantics(annual).warnings)).toEqual([]);
});
test("actual resolver distinguishes active and non-operative exclusions and overrides",()=>{
  const annual=data({normalSchedules:[normal({exclude:{dates:["2027-01-01","2027-01-02"]},hoursByDate:{"2027-01-01":{opens:"10:00",closes:"15:00"},"2027-01-09":{opens:"10:00",closes:"15:00"},"2027-01-16":{opens:"11:00",closes:"15:00"}}})]});
  const warnings=reviewCalendarSemantics(annual).warnings;
  expect(warnings.map(w=>[w.field,w.date])).toEqual([
    ["normalSchedules[0].exclude.dates","2027-01-01"],
    ["normalSchedules[0].hoursByDate","2027-01-01"],
    ["normalSchedules[0].hoursByDate","2027-01-09"]
  ]);
});
test("explicit precedence makes an otherwise matching normal exclusion redundant",()=>{
  const annual=data({individualEvents:[edition("foodMarket","2027-01-02")],normalSchedules:[normal({exclude:{dates:["2027-01-02"]}})]});
  expect(reviewCalendarSemantics(annual).warnings).toEqual([expect.objectContaining({date:"2027-01-02",field:"normalSchedules[0].exclude.dates"})]);
});
test("bounds and ordinals matter and empty month exclusions are reported",()=>{
  const annual=data({normalSchedules:[normal({from:"2027-02-01",ordinal:1,exclude:{dates:["2027-02-13"],months:[1]}})]});
  expect(reviewCalendarSemantics(annual).warnings).toEqual([
    expect.objectContaining({date:"2027-02-13"}),
    expect.objectContaining({month:1})
  ]);
});

test("requires venue on resolved editions, not an invented catalogue default",()=>{
  const annual=data({individualEvents:[{eventId:"localMakers",date:"2027-01-02"},{eventId:"localMakers",date:"2027-01-03",overrides:{location:"A real venue"}}]});
  expect(reviewCalendarSemantics(annual).errors).toEqual([expect.objectContaining({eventId:"localMakers",date:"2027-01-02",field:"individualEvents[0].resolved.location"})]);
  expect(reviewCalendarSemantics(data({individualEvents:[{eventId:"affordableArtFair",date:"2027-01-02",overrides:{location:"Another venue"}}]})).errors).toEqual([]);
});
