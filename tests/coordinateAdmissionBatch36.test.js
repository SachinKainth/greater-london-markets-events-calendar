/** @jest-environment node */
import {eventCatalog} from "../js/data/eventCatalog.js";
import {calendarData} from "../js/data/2027/calendar.js";
import {buildOccurrenceIndex} from "../js/core/occurrenceIndex.js";
import {resolvedGeography,matchGeography,normaliseGeographyFilter} from "../js/core/geographyFilter.js";
import {matchAdmission,normaliseAdmissionFilter} from "../js/core/admissionFilter.js";
import {validateEventData} from "../scripts/validation/eventData.js";
test("Hampstead and Battersea building reference points are venue scoped",()=>{
 const index=buildOccurrenceIndex(calendarData);
 for(const [id,boroughId,point] of [["judysHampstead","E09000003",{latitude:51.580143,longitude:-0.189945}],["judysBattersea","E09000032",{latitude:51.465198,longitude:-0.160794}]]){
  const e=eventCatalog[id],filter=normaliseGeographyFilter({boroughIds:[boroughId],radius:{origin:point,miles:0.25}});
  expect(resolvedGeography(e)).toEqual({boroughId,point});
  expect(resolvedGeography({...e,location:"Another venue"})).toEqual({boroughId:null,point:null});
  const rows=index.occurrences.filter(o=>o.eventId===id);
  expect(rows).toHaveLength(1);
  expect(matchGeography(rows[0].event,filter).matches).toBe(true);
 }
});
test("fair prices preserve time windows, child restrictions and unknown fees",()=>{
 const index=buildOccurrenceIndex(calendarData),free=normaliseAdmissionFilter({status:"free",maxPence:0});
 const coin=normaliseAdmissionFilter({minPence:500,maxPence:500});
 for(const [id,n,filter,status] of [["londonCoinFair",5,coin,"paid"],["londonComicMart",7,free,"free"],["judysBattersea",1,normaliseAdmissionFilter({status:"paid"}),"paid"]]){
  const rows=index.occurrences.filter(o=>o.eventId===id);
  expect(rows).toHaveLength(n);
  for(const row of rows)expect(matchAdmission(row.event.admission,filter)).toMatchObject({matches:true,status});
 }
 expect(matchAdmission(eventCatalog.londonComicMart.admission,free).options.map(o=>o.session)).toEqual(["14:00–16:00"]);
 expect(matchAdmission(eventCatalog.judysBattersea.admission,free).matches).toBe(false);
 expect(matchAdmission(eventCatalog.judysBattersea.admission,normaliseAdmissionFilter({maxPence:400})).matches).toBe(false);
 expect(matchAdmission(eventCatalog.judysBattersea.admission,normaliseAdmissionFilter({maxPence:400,includeUnknown:true})).certainty).toBe("unknown");
 expect(matchAdmission(eventCatalog.judysHampstead.admission).status).toBe("unknown");
 expect(validateEventData(eventCatalog,[calendarData]).errors).toEqual([]);
});
