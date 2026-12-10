/** @jest-environment node */
import {checkNewAnnualMetadata} from "../scripts/evidence/annualMetadataGate.js";
import {indexMetadataBatches} from "../scripts/evidence/metadataHistory.js";
const source={url:"https://example.invalid/source",reviewedOn:"2026-12-10"};
const borough={id:"E09000001",verification:"verified",source};
const other={id:"E09000002",verification:"verified",source};
const admission={status:"free",evidence:{...source,verification:"verified"}};
const date="2027-03-01",eventId="fixture",location="Venue";
const geography={location,boroughs:[borough,other]};
const selector={eventId,date},record={location,geography,admission};
const after={year:2027,individualEvents:[{...selector,overrides:record}]};
const before={year:2027};
const index=data=>indexMetadataBatches([{path:"fixture.json",data:{reviewedOn:"2026-12-10",...data}}]);
const check=e=>checkNewAnnualMetadata(before,after,e);
test("dated claims require exact event, day, value and venue, including multiborough records",()=>{
 const row={eventId,date,location,geography,admission};
 expect(check(index({records:[row]})).checked).toHaveLength(2);
 expect(check(index({records:[{...row,date:"2027-03-02"}]})).failures).toHaveLength(2);
 expect(check(index({records:[{...row,date:undefined}]})).failures).toHaveLength(2);
 expect(check(index({records:[{...row,location:"Different",geography:{...geography,location:"Different"}}]})).failures).toHaveLength(2);
 expect(check(index({records:[{...row,geography:{...geography,boroughs:[borough]}}]})).failures).toHaveLength(1);
 expect(check(index({deferred:[row]})).failures).toHaveLength(2);
 expect(checkNewAnnualMetadata(after,after,[]).failures).toEqual([]);
});
test("recurring overrides require matching annual rule scope; changed schedule cannot silently reuse old evidence",()=>{
 const rule={eventId,days:{0:{opens:"09:00",closes:"12:00"}}};
 const calendar={year:2027,normalSchedules:[{...rule,overrides:record}]};
 const scoped={eventId,location,geography,admission,scope:{year:2027,section:"normalSchedules",selector:rule}};
 const ledger=index({annualRuleMetadataRecords:[scoped]});
 expect(checkNewAnnualMetadata(before,calendar,ledger).failures).toEqual([]);
 expect(checkNewAnnualMetadata(before,calendar,index({records:[{...scoped,scope:undefined}]})).failures).toHaveLength(2);
 const changed={year:2027,normalSchedules:[{...rule,days:{1:{opens:"09:00",closes:"12:00"}},overrides:record}]};
 expect(checkNewAnnualMetadata(calendar,changed,ledger).failures).toHaveLength(2);
});
test("legacy date-specific override is tested separately from its parent rule",()=>{
 const c={year:2027,weeklyEvents:[{eventId,overridesByDate:{[date]:record}}]};
 expect(checkNewAnnualMetadata(before,c,index({records:[{eventId,dates:[date],location,geography,admission}]})).failures).toEqual([]);
 expect(checkNewAnnualMetadata(before,c,index({records:[{eventId,location,geography,admission}]})).failures).toHaveLength(2);
});
