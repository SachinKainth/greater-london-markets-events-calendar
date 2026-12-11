import {eventCatalog} from "../js/data/eventCatalog.js";
import {matchAdmission} from "../js/core/admissionFilter.js";
test("Crook Log gate prices and Photography Show per-order fee retain their scope",()=>{
 const crook=eventCatalog.crookLogAntiques.admission;
 expect(matchAdmission(crook).status).toBe("paid");
 expect(crook.options[0].price.amountPence).toBe(300);
 expect(crook.options[0].mandatoryFeePence).toBe(0);
 expect(crook.options.find(o=>o.price.amountPence===400).audience).toBe("restricted");
 const photo=eventCatalog.photographyVideoShow.admission;
 expect(matchAdmission(photo).status).toBe("paid");
 expect(photo.options[0].price.amountPence).toBe(1995);
 expect(photo.options[0].mandatoryFeePence).toBeNull();
 expect(photo.notes).toContain("£1.50 mandatory booking fee per transaction");
});
