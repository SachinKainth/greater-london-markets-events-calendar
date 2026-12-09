/** @jest-environment node */
import {summarizeMetadata} from "../scripts/metadata/coverage.js";
import {calendarData} from "../js/data/2027/calendar.js";
import {eventCatalog} from "../js/data/eventCatalog.js";
const source={url:"https://example.com/fixture",reviewedOn:"2026-12-09",method:"Synthetic fixture"};
const borough={id:"E09000009",verification:"verified",source};
const point={latitude:51.5,longitude:0,precision:"venue",verification:"verified",source};
const admission={status:"free",currency:"GBP",evidence:{verification:"verified"},options:[{audience:"general",purpose:"admission",status:"free",price:{kind:"fixed",amountPence:0},mandatoryFeePence:0}]};
test("coverage distinguishes catalog entries, effective dates and partial venue evidence",()=>{
 const catalog={foodMarket:{location:"Fixture",geography:{location:"Fixture",borough,coordinates:point},admission},other:{}};
 const calendar={year:2027,monthlyEvents:[],weeklyEvents:[],individualEvents:[
  {date:"2027-01-01",eventId:"foodMarket",overrides:{location:"Fixture",geography:{location:"Fixture",borough,coordinates:point},admission}},
  {date:"2027-01-02",eventId:"foodMarket",overrides:{location:"Moved",geography:{location:"Fixture",borough,coordinates:point},admission:null}},
  {date:"2027-01-03",eventId:"foodMarket",overrides:{location:"Moved",geography:{location:"Fixture",borough,coordinates:point},admission:null}}
 ]};
 const result=summarizeMetadata(catalog,calendar);
 expect(result.catalogue).toEqual({total:2,borough:1,coordinates:1,admission:1});
 expect(result.occurrences).toEqual({total:3,borough:1,coordinates:1,admission:1});
 expect(result.series.borough).toEqual({all:0,partial:1,none:0});
 expect(result.missing).toEqual([{eventId:"foodMarket",location:"Moved",missing:["borough","coordinates","admission"],occurrences:2,firstDate:"2027-01-02",lastDate:"2027-01-03"}]);
});
test("real audit reconciles each field and variable venue series",()=>{
 const report=summarizeMetadata(eventCatalog,calendarData);
 expect(report.year).toBe(2027);
 expect(report.catalogue.total).toBe(Object.keys(eventCatalog).length);
 expect(report.series.total).toBeGreaterThan(0);
 for(const field of ["borough","coordinates","admission"]){
  const {all,partial,none}=report.series[field];
  expect(all+partial+none).toBe(report.series.total);
  expect(report.missing.filter(x=>x.missing.includes(field)).reduce((n,x)=>n+x.occurrences,0)).toBe(report.occurrences.total-report.occurrences[field]);
 }
 expect(report.missing.filter(x=>["localMakers","affordableArtFair"].includes(x.eventId)&&x.missing.includes("borough"))).toEqual([]);
});
