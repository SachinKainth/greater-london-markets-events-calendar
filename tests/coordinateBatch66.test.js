/** @jest-environment node */
import {eventCatalog} from "../js/data/eventCatalog.js";
import {resolvedGeography,matchGeography,normaliseGeographyFilter} from "../js/core/geographyFilter.js";
test("reviewed premises coordinates are exact and location scoped",()=>{
 const expected={loanhoodBarkingClothesSwap:["E09000002",51.536232,0.079789],alfiesAntiques:["E09000033",51.524075,-0.168892],welcomeToWhisky:["E09000028",51.506732,-0.088583]};
 for(const [id,[boroughId,latitude,longitude]] of Object.entries(expected)){
  const event=eventCatalog[id],point={latitude,longitude};
  expect(resolvedGeography(event)).toEqual({boroughId,point});
  expect(matchGeography(event,normaliseGeographyFilter({boroughIds:[boroughId],radius:{origin:point,miles:0.25}})).matches).toBe(true);
  expect(resolvedGeography({...event,location:"Different venue"})).toEqual({boroughId:null,point:null});
 }
 expect(resolvedGeography(eventCatalog.hackneyFlea).point).toBeNull();
});
