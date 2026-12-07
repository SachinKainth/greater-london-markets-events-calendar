/** @jest-environment node */
import {matchAdmission,normaliseAdmissionFilter,parsePounds} from "../js/core/admissionFilter.js";
import {buildOccurrenceIndex} from "../js/core/occurrenceIndex.js";
import {initialFilterState,reduceFilters,selectOccurrences,selectOccurrenceMatches,readFilterUrl,writeFilterUrl} from "../js/core/filterState.js";
const evidence={verification:"verified",url:"https://example.com/tickets",reviewedOn:"2026-12-07"};
const ticket=(amount=1000,changes={})=>({label:"General",status:amount===0?"free":"paid",audience:"general",purpose:"admission",price:{kind:"fixed",amountPence:amount},mandatoryFeePence:0,...changes});
const data=(options,status="paid",changes={})=>({currency:"GBP",status,options,evidence,...changes});
const filter=normaliseAdmissionFilter;
const result=(a,f)=>matchAdmission(a,filter(f));

test.each([undefined,null,{status:"unknown"},{status:"tbc"},{status:"free"}])("missing or unsupported price is never free: %p",a=>{
 expect(result(a,{status:"free"}).matches).toBe(false);
 expect(result(a,{status:"unknown"})).toMatchObject({matches:true,certainty:"unknown"});
 expect(result(a,{maxPence:0}).matches).toBe(false);
 expect(result(a,{maxPence:0,includeUnknown:true})).toMatchObject({matches:true,certainty:"unknown"});
});
test("status is based on verified general admission, not concessions or extras",()=>{
 const a=data([ticket(1500),ticket(0,{audience:"child"}),ticket(0,{audience:"member"}),ticket(0,{purpose:"optional-extra"}),ticket(500,{purpose:"voluntary-donation"})]);
 expect(result(a,{status:"paid"}).matches).toBe(true);
 expect(result(a,{status:"free"}).matches).toBe(false);
 expect(result(a,{maxPence:1000}).matches).toBe(false);
 expect(result(data([ticket(0)],"free",{evidence:{...evidence,verification:"unverified"}}),{status:"free"}).matches).toBe(false);
});
test("exact zero and known mandatory charges are distinct",()=>{
 const free=data([ticket(0)],"free"),fee=data([ticket(0,{status:"paid",mandatoryFeePence:250})]);
 expect(result(free,{maxPence:0}).certainty).toBe("exact");
 expect(result(fee,{maxPence:249}).matches).toBe(false);
 expect(result(fee,{minPence:250,maxPence:250}).certainty).toBe("exact");
 expect(result(fee,{status:"free"}).matches).toBe(false);
});
test("inclusive exact price bounds, single-ended ranges, multiple eligible options",()=>{
 const a=data([ticket(1000),ticket(2500)]);
 expect(result(a,{minPence:1000,maxPence:1000}).certainty).toBe("exact");
 expect(result(a,{minPence:2500}).options).toHaveLength(1);
 expect(result(a,{minPence:1100,maxPence:2400}).matches).toBe(false);
 expect(result(a,{maxPence:1000}).matches).toBe(true);
});
test("published closed and open ranges are possible, not exact",()=>{
 const range=data([ticket(1000,{price:{kind:"range",minPence:1000,maxPence:2000},mandatoryFeePence:100})]);
 expect(result(range,{minPence:2100,maxPence:2100}).certainty).toBe("possible");
 expect(result(range,{maxPence:1099}).matches).toBe(false);
 const from=data([ticket(1000,{price:{kind:"from",minPence:1000}})]);
 expect(result(from,{minPence:100000}).certainty).toBe("possible");
 expect(result(from,{maxPence:999}).matches).toBe(false);
 const up=data([ticket(1000,{price:{kind:"up-to",maxPence:1000}})]);
 expect(result(up,{minPence:1001}).matches).toBe(false);
 expect(result(up,{maxPence:0}).matches).toBe(false);
 expect(result(up,{maxPence:500}).certainty).toBe("possible");
});
test("unknown mandatory fee remains unknown even with a known base price",()=>{
 const a=data([ticket(1000,{mandatoryFeePence:null})]);
 expect(result(a,{status:"paid"}).matches).toBe(true);
 expect(result(a,{maxPence:1500}).matches).toBe(false);
 expect(result(a,{maxPence:1500,includeUnknown:true}).certainty).toBe("unknown");
 expect(result(a,{maxPence:999,includeUnknown:true}).matches).toBe(false);
});
test("mixed free and priority paid options respect exclusive status and range eligibility",()=>{
 const a=data([ticket(0),ticket(1200,{session:"Priority entry"})],"free");
 expect(result(a,{status:"free",maxPence:0}).certainty).toBe("exact");
 expect(result(a,{status:"paid"}).matches).toBe(false);
 expect(result(a,{minPence:1000}).certainty).toBe("exact");
 expect(result(a,{status:"free",minPence:1000}).matches).toBe(false);
});
test("exact matches outrank possible or unknown alternatives",()=>{
 const a=data([ticket(1200),ticket(1000,{price:{kind:"from",minPence:1000}}),ticket(1000,{mandatoryFeePence:null})]);
 expect(result(a,{maxPence:1500,includeUnknown:true}).certainty).toBe("exact");
});
test.each(["-1","1.234","1e3","NaN","£10","10."])("rejects malformed pounds %s",v=>expect(()=>parsePounds(v)).toThrow());
test("decimal pounds parse exactly without treating empty as zero",()=>{
 expect(parsePounds(" 0 ")).toBe(0);
 expect(parsePounds("10.01")).toBe(1001);
 expect(parsePounds("0.29")).toBe(29);
 expect(parsePounds("")).toBeNull();
 expect(()=>parsePounds("999999999999999999")).toThrow();
});
test("invalid price state and URL input fail safely",()=>{
 for(const value of [{minPence:-1},{maxPence:1.5},{minPence:200,maxPence:100},{status:"unknown",maxPence:0},{status:"bad"}])
  expect(()=>filter(value)).toThrow();
 const s=readFilterUrl(2027,"q=art&admission=paid&minPrice=-10&maxPrice=1000");
 expect(s.admission).toEqual(filter({status:"paid"}));
 expect(s.query).toBe("art");
 const t=readFilterUrl(2027,"admission=free&maxPrice=0&includeUnknownPrice=1");
 expect(t.admission.maxPence).toBe(0);
 expect(readFilterUrl(2027,writeFilterUrl(t,"tracking=keep"))).toEqual(t);
 expect(new URLSearchParams(writeFilterUrl(t,"tracking=keep")).get("tracking")).toBe("keep");
});
test("date-specific override, query, category and price combine using the same index",()=>{
 const annual={year:2027,monthlyEvents:[],weeklyEvents:[],individualEvents:[
  {eventId:"foodMarket",date:"2027-01-02",overrides:{name:"Art Market",category:"markets",admission:data([ticket(1000)])}},
  {eventId:"foodMarket",date:"2027-01-03",overrides:{name:"Art Market",category:"markets",admission:data([ticket(0)],"free")}},
  {eventId:"duckPond",date:"2027-01-03",overrides:{name:"Art Fair",category:"fairs",admission:data([ticket(1000,{price:{kind:"range",minPence:500,maxPence:1500}})])}},
  {eventId:"foodMarket",date:"2027-01-04",overrides:{name:"Art Market",category:"markets",admission:null}}
 ]};
 const index=buildOccurrenceIndex(annual);
 let s=initialFilterState(2027);
 for(const action of [{type:"query",value:"art"},{type:"categories",value:["markets","fairs"]},{type:"dates",from:"2027-01-03"},{type:"admission",value:{maxPence:1000}}])s=reduceFilters(s,action);
 expect(selectOccurrenceMatches(index,s).map(m=>[m.occurrence.eventId,m.admission.certainty])).toEqual([["foodMarket","exact"],["duckPond","possible"]]);
 expect(selectOccurrences(index,reduceFilters(s,{type:"clear"}))).toHaveLength(4);
});
