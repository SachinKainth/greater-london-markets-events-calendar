/** @jest-environment node */
import {eventCatalog} from "../js/data/eventCatalog.js";
import {matchAdmission,normaliseAdmissionFilter} from "../js/core/admissionFilter.js";
test("five public street markets match free and zero-price filters",()=>{
 for(const id of ["whitechapelMarket","watneyMarket","chapelMarket","exmouthMarket","churchStreetMarket"]){
  const admission=eventCatalog[id].admission;
  expect(matchAdmission(admission).status).toBe("free");
  expect(matchAdmission(admission,normaliseAdmissionFilter({maxPence:0})).matches).toBe(true);
 }
});
