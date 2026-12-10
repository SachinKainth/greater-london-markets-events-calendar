/** @jest-environment node */
import {eventCatalog} from "../js/data/eventCatalog.js";
import {matchAdmission} from "../js/core/admissionFilter.js";
import {readMetadataHistory} from "../scripts/evidence/metadataHistory.js";
import {checkNewCatalogueMetadata} from "../scripts/evidence/newMetadataGate.js";
test("four recurring admission claims are traceable to matching ledger values",()=>{
 const ids=["vennStreetMarket","victoriaParkMarket","graysAntiqueMarket","jubileeMarket"];
 const selected=Object.fromEntries(ids.map(id=>[id,eventCatalog[id]]));
 const before=Object.fromEntries(ids.map(id=>[id,{...eventCatalog[id],admission:undefined}]));
 for(const id of ids)expect(matchAdmission(selected[id].admission).status).toBe("free");
 const result=checkNewCatalogueMetadata(before,selected,readMetadataHistory(process.cwd()));
 expect(result.failures).toEqual([]);
 expect(result.checked).toHaveLength(4);
});
