/** @jest-environment node */
import {eventCatalog} from "../js/data/eventCatalog.js";
import {calendarData} from "../js/data/2027/calendar.js";
import {resolvedGeography,matchGeography,normaliseGeographyFilter} from "../js/core/geographyFilter.js";
import {matchAdmission} from "../js/core/admissionFilter.js";
import {validateEventData} from "../scripts/validation/eventData.js";
test("named premises have scoped reference points and TBC admission stays unknown",()=>{
 for(const [id,boroughId,latitude,longitude] of [
  ["gardenMuseumPlantFair","E09000022",51.494984,-0.120122],
  ["stJamesStreetFoodMarket","E09000033",51.508656,-0.136679]
 ]){
  const event=eventCatalog[id],point={latitude,longitude};
  expect(resolvedGeography(event)).toEqual({boroughId,point});
  expect(matchGeography(event,normaliseGeographyFilter({boroughIds:[boroughId],radius:{origin:point,miles:0.25}})).matches).toBe(true);
  expect(resolvedGeography({...event,location:"Different venue"}).point).toBeNull();
 }
 expect(matchAdmission(eventCatalog.gardenMuseumPlantFair.admission).status).toBe("unknown");
 expect(validateEventData(eventCatalog,[calendarData]).errors).toEqual([]);
});
