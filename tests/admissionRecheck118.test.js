/** @jest-environment node */
import {eventCatalog} from "../js/data/eventCatalog.js";
import {checkNewCatalogueMetadata} from "../scripts/evidence/newMetadataGate.js";
import {readMetadataHistory} from "../scripts/evidence/metadataHistory.js";
test("strengthened antique market references match current ledger without changing price",()=>{
 const ids=["graysAntiqueMarket","jubileeMarket"];
 const selected=Object.fromEntries(ids.map(id=>[id,eventCatalog[id]]));
 const before=Object.fromEntries(ids.map(id=>[id,{...selected[id],admission:{...selected[id].admission,evidence:{...selected[id].admission.evidence,url:"https://readmustdo.com/london/map-guides/antiques-and-vintage-markets"}}}]));
 for(const id of ids){expect(selected[id].admission.status).toBe("free");expect(selected[id].admission.evidence.url).toBe("https://tourli.com/guides/england/london/best-markets");}
 expect(checkNewCatalogueMetadata(before,selected,readMetadataHistory(process.cwd()))).toMatchObject({failures:[],checked:[expect.any(Object),expect.any(Object)]});
});
