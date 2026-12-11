/** @jest-environment node */
import {eventCatalog} from "../js/data/eventCatalog.js";
import {resolvedGeography,matchGeography,normaliseGeographyFilter} from "../js/core/geographyFilter.js";
test("reviewed premises coordinates are exact and location scoped",()=>{
 const expected={loanhoodBarkingClothesSwap:["E09000002",51.536232,0.079789]};
 for(const [id,[boroughId,latitude,longitude]] of Object.entries(expected)){
  const event=eventCatalog[id],point={latitude,longitude};
  expect(resolvedGeography(event)).toEqual({boroughId,point});
  expect(matchGeography(event,normaliseGeographyFilter({boroughIds:[boroughId],radius:{origin:point,miles:0.25}})).matches).toBe(true);
  expect(resolvedGeography({...event,location:"Different venue"})).toEqual({boroughId:null,point:null});
 }
 for(const [id,boroughId,latitude,longitude] of [
  ["alfiesAntiques","E09000033",51.524075,-0.168892],
  ["welcomeToWhisky","E09000028",51.506732,-0.088583],
  ["vipRecordWembley","E09000005",51.5605177,-0.2803927],
  ["wimbledonArtFair","E09000032",51.432639,-0.1882553]
 ]){
  const event=eventCatalog[id],origin={latitude,longitude};
  expect(resolvedGeography(event)).toEqual({boroughId,point:null});
  expect(matchGeography(event,normaliseGeographyFilter({boroughIds:[boroughId]})).matches).toBe(true);
  expect(matchGeography(event,normaliseGeographyFilter({boroughIds:[boroughId],radius:{origin,miles:0.25}}))).toMatchObject({matches:false,reason:"coordinates-unknown"});
 }
 expect(resolvedGeography(eventCatalog.hackneyFlea).point).toBeNull();
});
