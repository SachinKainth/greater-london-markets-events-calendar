import {eventCatalog} from "../js/data/eventCatalog.js";
import {resolvedGeography} from "../js/core/geographyFilter.js";
import {matchAdmission} from "../js/core/admissionFilter.js";
import {validateEventData} from "../scripts/validation/eventData.js";
test("first Chiswick enrichment uses verified boroughs without guessed coordinates",()=>{
 for(const id of ["flowers","antiques","cheese","foodSt","duckPond"]){
  expect(resolvedGeography(eventCatalog[id])).toEqual({boroughId:"E09000018",point:null});
 }
 expect(validateEventData(eventCatalog,[]).errors).toEqual([]);
});
test("only supported regular market admission is free",()=>{
 for(const id of ["flowers","duckPond"])expect(matchAdmission(eventCatalog[id].admission).status).toBe("free");
 for(const id of ["antiques","cheese","foodSt","duckPondChristmas"])expect(matchAdmission(eventCatalog[id].admission).status).toBe("unknown");
});
