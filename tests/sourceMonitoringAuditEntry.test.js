/** @jest-environment node */
import {readFileSync} from "node:fs";
import {runScheduledAuditEntry} from "../scripts/evidence/sourceMonitoringAuditEntry.js";
import {runSyntheticAuditEntry,AUDIT_ENTRY_EXPECTATIONS} from "../scripts/evidence/sourceMonitoringAuditEntrySynthetic.js";

test.each(Object.entries(AUDIT_ENTRY_EXPECTATIONS))("scheduled runtime composition: %s",async(scenario,expected)=>{
 const result=await runSyntheticAuditEntry(scenario);
 expect([result.status,result.reason,result.githubGets,result.destinationLoads,result.posts,result.acknowledged]).toEqual(expected);
 expect(result.githubGets).toBe(result.observedGets);
 expect(result.posts).toBe(result.postCount);
 expect(result.violations).toBe(0);
 expect(result.externalRequests).toBe(0);
 expect(result.sourceRequests).toBe(0);
 expect(result.githubGets).toBeLessThanOrEqual(30);
 expect(result.guardGets).toBeLessThanOrEqual(8);
 expect(result.signals).toBeLessThanOrEqual(2);
 expect(result.credentialLoads).toBeLessThanOrEqual(1);
 expect(result.destinationLoads).toBeLessThanOrEqual(1);
 if(expected[2]===0&&!["credential-error","same-token","expires-during-credentials"].includes(scenario))expect(result.credentialLoads).toBe(0);
 if(scenario==="healthy")expect(result.selfChecks).toBe(2);
 if(scenario==="invalid-journal")expect(result.signalFailure).toBe(true);
 expect(JSON.stringify(result)).not.toMatch(/hc-ping|01234567|Bearer|fixture-private-read|private provider|private destination/);
});

test("inert default does not read context, clock, credentials or capabilities",async()=>{
 const denied=jest.fn(()=>{throw Error("unexpected capability");});
 expect(await runScheduledAuditEntry({clock:denied,readCredentials:denied,readSignalDestinations:denied,githubFetch:denied,signalFetch:denied})).toEqual({status:"disabled",reason:"not-armed",githubGets:0,calendarGets:0,stateGets:0,guardGets:0,signals:0,posts:0,acknowledged:0});
 expect(denied).not.toHaveBeenCalled();
});

test("live schedule and credential injection remain deliberately absent",()=>{
 for(const path of ["source-monitoring-audit.yml","source-monitoring-audit-rehearsal.yml"]){
  const workflow=readFileSync(".github/workflows/"+path,"utf8");
  expect(workflow).toContain("workflow_dispatch:");
  expect(workflow).not.toMatch(/\n {2}(schedule|push|pull_request|pull_request_target|workflow_run):/);
  expect(workflow).not.toMatch(/sourceMonitoringAuditEntry|SOURCE_MONITORING_AUDIT_ENABLED|SOURCE_MONITORING_PRIVATE_STATE_READ_TOKEN|SOURCE_MONITORING_AUDIT_HEALTH_URL|SOURCE_MONITORING_AUDIT_HEARTBEAT_URL/);
 }
});
