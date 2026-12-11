/** @jest-environment node */
import {calendarData} from "../js/data/2027/calendar.js";
import {buildOccurrenceIndex} from "../js/core/occurrenceIndex.js";
import {matchAdmission} from "../js/core/admissionFilter.js";
test("final closeout batch preserves unknown prices and avoids assuming free admission",()=>{
 const rows=buildOccurrenceIndex(calendarData).occurrences;
 const get=(id,date)=>rows.find(r=>r.eventId===id&&r.date===date).event.admission;
 const wembley=get("wembleyAntiques","2027-04-04");
 expect(wembley.options).toHaveLength(1);
 expect(wembley.options[0]).toMatchObject({session:"From 08:00",price:{kind:"fixed",amountPence:1000},mandatoryFeePence:null});
 expect(matchAdmission(wembley).status).toBe("paid");
 const tudor=get("tudorBarnWeddingShowcase","2027-02-24");
 expect(tudor.options[0]).toMatchObject({price:{kind:"from",minPence:10},mandatoryFeePence:null});
 expect(matchAdmission(tudor).status).toBe("paid");
 for(const [id,date] of [["slcDulwich","2027-06-20"],["slcNewCross","2027-03-07"],["troopingTheColour","2027-06-12"],["wineTribeAfricanWineExhibition","2027-03-27"]])expect(matchAdmission(get(id,date)).status).toBe("unknown");
});
