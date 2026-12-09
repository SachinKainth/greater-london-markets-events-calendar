/** @jest-environment node */
import {eventCatalog} from "../js/data/eventCatalog.js";
import {resolvedBoroughIds,resolvedGeography,matchGeography,normaliseGeographyFilter} from "../js/core/geographyFilter.js";
import {matchAdmission,normaliseAdmissionFilter} from "../js/core/admissionFilter.js";
import {validateEventData} from "../scripts/validation/eventData.js";
test("verified festival boroughs and free admission are independent",()=>{
 const expected={creativeMileLove:["E09000018"],greatExhibitionRoadFestival:["E09000020","E09000033"],lordMayorsShow:["E09000001"],londonGalleryWeekend:[]};
 for(const [id,ids] of Object.entries(expected)){
  const e=eventCatalog[id];
  expect(resolvedBoroughIds(e)).toEqual(ids);
  expect(resolvedGeography(e).point).toBeNull();
  for(const boroughId of ids)expect(matchGeography(e,normaliseGeographyFilter({boroughIds:[boroughId]})).matches).toBe(true);
  expect(resolvedBoroughIds({...e,location:"Different venue"})).toEqual([]);
 }
 for(const id of ["creativeMileLove","greatExhibitionRoadFestival","londonGalleryWeekend"])
  expect(matchAdmission(eventCatalog[id].admission,normaliseAdmissionFilter({status:"free",maxPence:0})).matches).toBe(true);
 expect(validateEventData(eventCatalog,[]).errors).toEqual([]);
});
