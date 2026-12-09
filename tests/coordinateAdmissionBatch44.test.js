/** @jest-environment node */
import {eventCatalog} from "../js/data/eventCatalog.js";
import {matchAdmission,normaliseAdmissionFilter} from "../js/core/admissionFilter.js";
import {resolvedGeography,matchGeography,normaliseGeographyFilter} from "../js/core/geographyFilter.js";
import {validateEventData} from "../scripts/validation/eventData.js";
test("Bermondsey free general entry and Highgate venue point are independently scoped",()=>{
 expect(matchAdmission(eventCatalog.bermondseyAntiqueMarket.admission,normaliseAdmissionFilter({status:"free",maxPence:0})).matches).toBe(true);
 const e=eventCatalog.handmadeHighgate,point={latitude:51.570243,longitude:-0.148506},boroughId="E09000007";
 expect(resolvedGeography(e)).toEqual({boroughId,point});
 expect(matchGeography(e,normaliseGeographyFilter({boroughIds:[boroughId],radius:{origin:point,miles:0.25}})).matches).toBe(true);
 expect(resolvedGeography({...e,location:"Another venue"})).toEqual({boroughId:null,point:null});
 expect(matchAdmission(eventCatalog.wembleyAntiques.admission).status).toBe("unknown");
 expect(validateEventData(eventCatalog,[]).errors).toEqual([]);
});
