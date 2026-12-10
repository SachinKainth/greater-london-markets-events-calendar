/** @jest-environment node */
import {eventCatalog} from "../js/data/eventCatalog.js";
import {resolvedGeography,matchGeography,normaliseGeographyFilter} from "../js/core/geographyFilter.js";
test("Camden named markets have verified council venue points",()=>{
 for(const [id,,latitude,longitude] of [["invernessStreetMarket","Inverness Street",51.539598,-0.143797],["goodgePlaceMarket","Goodge Place",51.519274,-0.136379],["leatherLaneMarket","Leather Lane",51.520517,-0.109575],["plenderStreetMarket","Plender Street",51.53595,-0.139432],["swissCottageMarket","Eton Avenue",51.543889,-0.17437],["chaltonStreetMarket","Chalton Street",51.530088,-0.130559],["earlhamStreetMarket","Earlham Street",51.51369,-0.127383],["queensCrescentMarket","Queen's Crescent",51.550085,-0.151332],["lfmSwissCottage","Eton Avenue",51.543889,-0.17437]]){
  const event=eventCatalog[id],point={latitude,longitude};
  expect(resolvedGeography(event)).toEqual({boroughId:"E09000007",point});
  expect(matchGeography(event,normaliseGeographyFilter({boroughIds:["E09000007"],radius:{origin:point,miles:0.25}})).matches).toBe(true);
  expect(resolvedGeography({...event,location:"Other venue"}).point).toBeNull();
 }
});
