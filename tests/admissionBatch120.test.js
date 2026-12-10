/** @jest-environment node */
import {eventCatalog} from "../js/data/eventCatalog.js";
import {matchAdmission} from "../js/core/admissionFilter.js";
import {readMetadataHistory} from "../scripts/evidence/metadataHistory.js";
import {checkNewCatalogueMetadata} from "../scripts/evidence/newMetadataGate.js";
test("Leather Lane ordinary free admission matches ledger",()=>{
 const id="leatherLaneMarket",event=eventCatalog[id];
 expect(matchAdmission(event.admission).status).toBe("free");
 expect(checkNewCatalogueMetadata({[id]:{...event,admission:undefined}},{[id]:event},readMetadataHistory(process.cwd()))).toMatchObject({failures:[],checked:[expect.any(Object)]});
});
