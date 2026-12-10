/** @jest-environment node */
import {eventCatalog} from "../js/data/eventCatalog.js";
import {matchAdmission} from "../js/core/admissionFilter.js";
test("eight recurring markets have verified free general admission evidence",()=>{
 for(const id of ["archwayMarket","brockleyMarket","crystalPalaceFoodMarket","northCrossRoadMarket","telegraphHillMarket","woodStreetIndoorMarket","petticoatLaneMarket","herneHillMarket"]){
  const a=eventCatalog[id].admission;
  expect(a.evidence.verification).toBe("verified");
  expect(a.options[0].price.amountPence).toBe(0);
  expect(matchAdmission(a).status).toBe("free");
 }
});
