/** @jest-environment node */
import {calendarData} from "../js/data/2027/calendar.js";
import {buildOccurrenceIndex} from "../js/core/occurrenceIndex.js";
import {matchAdmission,normaliseAdmissionFilter} from "../js/core/admissionFilter.js";
test("closeout batch 18 preserves day ticket prices and deferred tariffs",()=>{
 const rows=buildOccurrenceIndex(calendarData).occurrences;
 const whisky=rows.filter(r=>r.eventId==="whiskyShowLondon");
 expect(whisky).toHaveLength(3);
 const prices={"2027-10-01":8500,"2027-10-02":13000,"2027-10-03":10000};
 for(const row of whisky){
  expect(matchAdmission(row.event.admission).status).toBe("paid");
  expect(row.event.admission.options[0].price.amountPence).toBe(prices[row.date]);
  expect(row.event.admission.options[0].mandatoryFeePence).toBeNull();
 }
 const wow=rows.filter(r=>r.eventId==="wowLondonFestival");
 expect(wow).toHaveLength(3);
 for(const row of wow){
  expect(row.event.admission.options[0].price).toEqual({kind:"from",minPence:5000});
  expect(matchAdmission(row.event.admission).status).toBe("paid");
 }
 for(const id of ["ageExchangeBookSale","crouchEndOpenStudios"]){
  const entries=rows.filter(r=>r.eventId===id);
  expect(entries).toHaveLength(2);
  for(const row of entries)expect(matchAdmission(row.event.admission,normaliseAdmissionFilter({status:"free"})).matches).toBe(true);
 }
 for(const id of ["chelseaRareBookFair","classicCarBootKingsCross"]){
  const entries=rows.filter(r=>r.eventId===id);
  expect(entries).toHaveLength(2);
  for(const row of entries)expect(matchAdmission(row.event.admission).status).toBe("unknown");
 }
});
