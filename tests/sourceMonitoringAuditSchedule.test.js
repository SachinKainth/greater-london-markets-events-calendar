/** @jest-environment node */
import {admitScheduledAudit,scheduledAuditFresh,AUDIT_SCHEDULE} from "../scripts/evidence/sourceMonitoringAuditSchedule.js";
const repo="SachinKainth/greater-london-markets-events-calendar";
const revision="a".repeat(40),hour=Date.parse("2026-12-27T23:00:00.000Z"),minute=60000;
function context(m){
 return {repository:repo,repositoryId:1187438579,ref:"refs/heads/main",workflowRef:repo+"/"+AUDIT_SCHEDULE.workflow+"@refs/heads/main",event:"schedule",schedule:m+" * * * *",runId:999,attempt:1,sha:revision,workflowSha:revision,checkoutSha:revision};
}
test.each([7,22,37,52])("only current slot %i, within an exclusive start and signal window",m=>{
 const slot=hour+m*minute,options={context:context(m),armedAt:hour,stopAt:hour+120*minute};
 expect(admitScheduledAudit({...options,now:slot-1})).toBeNull();
 const permit=admitScheduledAudit({...options,now:slot});
 expect(permit).toMatchObject({slot,admittedAt:slot,expiresAt:slot+10*minute});
 expect(admitScheduledAudit({...options,now:slot+5*minute-1})).not.toBeNull();
 expect(admitScheduledAudit({...options,now:slot+5*minute})).toBeNull();
 expect(scheduledAuditFresh(permit,slot-1)).toBe(false);
 expect(scheduledAuditFresh(permit,slot+10*minute-1)).toBe(true);
 expect(scheduledAuditFresh(permit,slot+10*minute)).toBe(false);
 expect(admitScheduledAudit({...options,now:slot+15*minute})).toBeNull();
});
test("stop deadline overrides signal window, including UTC midnight rollover",()=>{
 const slot=hour+52*minute,options={context:context(52),armedAt:hour,stopAt:hour+60*minute};
 const permit=admitScheduledAudit({...options,now:slot+minute});
 expect(permit.expiresAt).toBe(options.stopAt);
 expect(scheduledAuditFresh(permit,options.stopAt-1)).toBe(true);
 expect(scheduledAuditFresh(permit,options.stopAt)).toBe(false);
 expect(admitScheduledAudit({...options,now:hour+60*minute})).toBeNull();
 expect(admitScheduledAudit({...options,context:context(7),now:hour+67*minute,stopAt:hour+120*minute})).not.toBeNull();
});
test.each([{repositoryId:1},{repository:"someone/else"},{ref:"refs/heads/other"},{workflowSha:"b".repeat(40)},{runId:0},{sha:"not-a-sha"},{schedule:"7,22,37,52 * * * *"}])("rejects untrusted invocation identity %j",change=>{
 expect(admitScheduledAudit({context:{...context(7),...change},armedAt:hour,stopAt:hour+60*minute,now:hour+7*minute})).toBeNull();
});
