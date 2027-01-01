/** @jest-environment node */
import {validDate,validateEventData} from "../scripts/validation/eventData.js";
import {eventCatalog} from "../js/data/eventCatalog.js";
import {getCalendarData} from "../js/data/index.js";
import {calendarData as calendar2026} from "../js/data/2026/calendar.js";
import {calendarData as calendar2027} from "../js/data/2027/calendar.js";

const catalog={example:{name:"Example",location:"Venue",category:"markets",class:"makers",link:"https://example.com/"}};
const annual=(changes={})=>({year:2027,status:"provisional",individualEvents:[],monthlyEvents:[],weeklyEvents:[],...changes});
const explicit=(changes={})=>({eventId:"example",date:"2027-02-01",...changes});
const normal=(changes={})=>({eventId:"example",days:{6:{opens:"09:00",closes:"15:00"}},...changes});
const fields=result=>result.errors.map(e=>e.field);

test.each(["2027-02-29","2027-04-31","2027-2-01","2027-01-00","2028-01-01",null])("rejects invalid/inappropriate date %p",date=>expect(validDate(date,2027)).toBe(false));
test("leap dates follow Gregorian rules",()=>{
  expect(validDate("2000-02-29")).toBe(true);
  expect(validDate("1900-02-29")).toBe(false);
  expect(validDate("2028-02-29")).toBe(true);
});
test("rejects malformed catalogue fields and links",()=>{
  const result=validateEventData({example:{name:" ",location:"Venue",category:"other",class:"makers",link:"javascript:alert(1)",time:"17:00–09:00"}},[]);
  expect(fields(result)).toEqual(expect.arrayContaining(["catalog.name","catalog.category","catalog.link","catalog.time"]));
});
test.each(["https://","https://user:secret@example.com","https://example.com/a b","/relative"])("rejects link %s",link=>{
  expect(fields(validateEventData({...catalog,example:{...catalog.example,link}},[]))).toContain("catalog.link");
});
test("checks explicit identity and calendar date",()=>{
  const result=validateEventData(catalog,[annual({individualEvents:[explicit({eventId:"unknown",date:"2028-02-01"})]})]);
  expect(fields(result)).toEqual(["individualEvents[0].eventId","individualEvents[0].date"]);
  expect(result.errors[0]).toMatchObject({year:2027,eventId:"unknown"});
});
test("allows absent times and explicit null overrides, contextual session text",()=>{
  expect(validateEventData(catalog,[annual({individualEvents:[explicit({overrides:{link:null,time:null}}),explicit({date:"2027-03-01",overrides:{time:"Various sessions; check programme"}})]})])).toEqual({errors:[],warnings:[]});
});
test("rejects wrong-year override, unknown exclusion key and invalid month",()=>{
  const result=validateEventData(catalog,[annual({weeklyEvents:[{eventId:"example",overridesByDate:{"2026-01-01":{time:"10:00–12:00"}},exclude:{months:[13],extra:[]}}]})]);
  expect(fields(result)).toEqual(expect.arrayContaining(["weeklyEvents[0].overridesByDate.2026-01-01","weeklyEvents[0].exclude.months","weeklyEvents[0].exclude.extra"]));
});
test("validates monthly ordinal, normal bounds, weekday and hours",()=>{
  const result=validateEventData(catalog,[annual({monthlyEvents:[{eventId:"example",sunday:0}],normalSchedules:[normal({from:"2027-10-01",until:"2027-01-01",days:{7:{opens:"24:00",closes:"08:00"}}})]})]);
  expect(fields(result)).toEqual(expect.arrayContaining(["monthlyEvents[0].sunday","normalSchedules[0].eventId","normalSchedules[0]","normalSchedules[0].days.7"]));
});
test("warns about repeated explicit identities but does not modify records",()=>{
  const data=annual({individualEvents:[explicit(),explicit()]});
  const before=JSON.stringify(data);
  const result=validateEventData(catalog,[data]);
  expect(result.errors).toEqual([]);
  expect(result.warnings).toHaveLength(1);
  expect(JSON.stringify(data)).toBe(before);
});
test("accepts explicit precedence, variable hours, and midnight close",()=>{
  const result=validateEventData(catalog,[annual({individualEvents:[explicit()],normalSchedules:[normal({days:{1:null,2:{variable:true},6:{opens:"09:00",closes:"24:00"}}})]})]);
  expect(result).toEqual({errors:[],warnings:[]});
});
test("historical adapters agree with the canonical loader and annual datasets meet the hard validation contract",async()=>{
  const calendars=await Promise.all([2026,2027].map(getCalendarData));
  expect(calendars).toEqual([calendar2026,calendar2027]);
  // One explicit 2027-only validation replaces identical checks in metadata batch suites.
  expect(validateEventData(eventCatalog,[calendar2027]).errors).toEqual([]);
  const result=validateEventData(eventCatalog,calendars);
  expect(result.errors).toEqual([]);
});

test("catalogue may omit a default location for travelling editions",()=>{
  const {location,...travelling}=catalog.example;
  expect(location).toBe("Venue");
  expect(validateEventData({example:travelling},[]).errors).toEqual([]);
});
