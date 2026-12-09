/** @jest-environment node */
import {eventCatalog} from "../js/data/eventCatalog.js";
import {resolvedGeography,matchGeography,normaliseGeographyFilter} from "../js/core/geographyFilter.js";
import {validateEventData} from "../scripts/validation/eventData.js";
const expected={
  "cadaFair": {
    "latitude": 51.487444,
    "longitude": -0.16821,
    "boroughId": "E09000020"
  },
  "frockMeChelsea": {
    "latitude": 51.487444,
    "longitude": -0.16821,
    "boroughId": "E09000020"
  },
  "londonAntiqueTextile": {
    "latitude": 51.487444,
    "longitude": -0.16821,
    "boroughId": "E09000020"
  },
  "handmadeChelsea": {
    "latitude": 51.487444,
    "longitude": -0.16821,
    "boroughId": "E09000020"
  },
  "chelseaRareBookFair": {
    "latitude": 51.487444,
    "longitude": -0.16821,
    "boroughId": "E09000020"
  },
  "whiskyShowLondon": {
    "latitude": 51.508923,
    "longitude": -0.084055,
    "boroughId": "E09000001"
  }
};
test("shared building reference points remain tied to their precise venue text",()=>{
 for(const [id,{boroughId,...point}] of Object.entries(expected)){
  const event=eventCatalog[id];
  expect(resolvedGeography(event)).toEqual({boroughId,point});
  expect(event.geography.coordinates.precision).toBe("venue");
  const filter=normaliseGeographyFilter({boroughIds:[boroughId],radius:{origin:point,miles:0.25}});
  expect(matchGeography(event,filter)).toMatchObject({matches:true,distance:0});
  expect(resolvedGeography({...event,location:"Other hall"})).toEqual({boroughId:null,point:null});
 }
 expect(validateEventData(eventCatalog,[]).errors).toEqual([]);
});
