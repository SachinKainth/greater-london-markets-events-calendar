/** @jest-environment node */
import {eventCatalog} from "../js/data/eventCatalog.js";
import {calendarData} from "../js/data/2027/calendar.js";
import {resolvedGeography,matchGeography,normaliseGeographyFilter} from "../js/core/geographyFilter.js";
import {validateEventData} from "../scripts/validation/eventData.js";
import {summarizeMetadata} from "../scripts/metadata/coverage.js";
const expected={
  "greenwichMarket": {
    "latitude": 51.48187,
    "longitude": -0.009346,
    "precision": "entrance"
  },
  "boroughMarket": {
    "latitude": 51.505597,
    "longitude": -0.091284,
    "precision": "venue"
  },
  "newGamePlus": {
    "latitude": 51.535639,
    "longitude": -0.106148,
    "precision": "venue"
  },
  "londonArtFair": {
    "latitude": 51.535639,
    "longitude": -0.106148,
    "precision": "venue"
  },
  "adventureTravelShow": {
    "latitude": 51.535639,
    "longitude": -0.106148,
    "precision": "venue"
  },
  "stampexInternational": {
    "latitude": 51.535639,
    "longitude": -0.106148,
    "precision": "venue"
  }
};
test("pilot coordinates are attached only to matching venue text and are strict radius-search eligible",()=>{
 for(const [id,point] of Object.entries(expected)){
  const e=eventCatalog[id];
  const origin={latitude:point.latitude,longitude:point.longitude};
  expect(e.geography.coordinates).toMatchObject(point);
  expect(resolvedGeography(e).point).toEqual(origin);
  const filter=normaliseGeographyFilter({boroughIds:[e.geography.borough.id],radius:{origin,miles:0.25}});
  expect(matchGeography(e,filter)).toMatchObject({matches:true,distance:0});
  expect(matchGeography({...e,location:"Changed venue"},filter).matches).toBe(false);
  expect(matchGeography(e,normaliseGeographyFilter({radius:{origin:{latitude:51.6,longitude:0.1},miles:0.25}})).matches).toBe(false);
 }
 expect(resolvedGeography(eventCatalog.leadenhallStreetFoodLunch).point).toBeNull();
 expect(resolvedGeography(eventCatalog.alexandraPalaceFarmersMarket).point).toBeNull();
 expect(validateEventData(eventCatalog,[calendarData]).errors).toEqual([]);
 expect(summarizeMetadata(eventCatalog,calendarData).catalogue.coordinates).toBeGreaterThanOrEqual(6);
});
