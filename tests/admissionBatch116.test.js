/** @jest-environment node */
import {eventCatalog} from "../js/data/eventCatalog.js";
import {matchAdmission} from "../js/core/admissionFilter.js";
import {readMetadataHistory} from "../scripts/evidence/metadataHistory.js";
import {checkNewCatalogueMetadata} from "../scripts/evidence/newMetadataGate.js";
test("two ordinary market admission values match evidence",()=>{
 const ids=["invernessStreetMarket","stJamesStreetFoodMarket"];
 const selected=Object.fromEntries(ids.map(id=>[id,eventCatalog[id]]));
 const before=Object.fromEntries(ids.map(id=>[id,{...eventCatalog[id],admission:undefined}]));
 for(const id of ids)expect(matchAdmission(selected[id].admission).status).toBe("free");
 expect(checkNewCatalogueMetadata(before,selected,readMetadataHistory(process.cwd()))).toMatchObject({failures:[],checked:[expect.any(Object),expect.any(Object)]});
});
