/** @jest-environment node */
import {eventCatalog} from "../js/data/eventCatalog.js";
import {resolvedGeography,matchGeography,normaliseGeographyFilter} from "../js/core/geographyFilter.js";
import {validateEventData} from "../scripts/validation/eventData.js";
const expected={
  "coventGardenAppleMarket": {
    "boroughId": "E09000033",
    "latitude": 51.511942,
    "longitude": -0.12284
  },
  "jubileeMarket": {
    "boroughId": "E09000033",
    "latitude": 51.511657,
    "longitude": -0.121915
  },
  "imagineSouthbankStoryNook": {
    "boroughId": "E09000022",
    "latitude": 51.505811,
    "longitude": -0.116795
  }
};
test("distinct market and cultural building points are radius eligible and location scoped",()=>{
 for(const [id,{boroughId,...point}] of Object.entries(expected)){
  const event=eventCatalog[id];
  expect(resolvedGeography(event)).toEqual({boroughId,point});
  expect(event.geography.coordinates.precision).toBe("venue");
  const filter=normaliseGeographyFilter({boroughIds:[boroughId],radius:{origin:point,miles:0.25}});
  expect(matchGeography(event,filter)).toMatchObject({matches:true,distance:0});
  expect(resolvedGeography({...event,location:"Another venue"})).toEqual({boroughId:null,point:null});
 }
 expect(resolvedGeography(eventCatalog.coventGardenAppleMarket).point).not.toEqual(resolvedGeography(eventCatalog.jubileeMarket).point);
 expect(validateEventData(eventCatalog,[]).errors).toEqual([]);
});
