/** @jest-environment node */
import {readFileSync} from "node:fs";
const workflow=readFileSync(".github/workflows/source-monitoring.yml","utf8");
const [disabled,monitor]=workflow.split("\n  monitor:");
test("monitoring is scheduled with manual dispatch inert and behind main and explicit opt-in",()=>{
 expect(workflow).toContain("cron: '17 6,18 * * *'");
 expect(workflow).toContain("workflow_dispatch:");
 expect(workflow).not.toMatch(/\n {2}(push|pull_request|pull_request_target|workflow_run):/);
 for(const job of [disabled,monitor]){
  expect(job).toContain("github.repository == 'SachinKainth/greater-london-markets-events-calendar'");
  expect(job).toContain("github.ref == 'refs/heads/main'");
 }
 expect(disabled).toContain("vars.SOURCE_MONITORING_ENABLED != 'true'");
 expect(monitor).toContain("vars.SOURCE_MONITORING_ENABLED == 'true'");
 expect(disabled).toContain("vars.SOURCE_MONITORING_PRIVATE_STATE_READY != 'true'");
 expect(monitor).toContain("vars.SOURCE_MONITORING_PRIVATE_STATE_READY == 'true'");
 expect(disabled).toContain("vars.SOURCE_MONITORING_PRODUCER_CAPACITY_REVIEWED != 'true'");
 expect(monitor).toContain("vars.SOURCE_MONITORING_PRODUCER_CAPACITY_REVIEWED == 'true'");
 expect(monitor).toContain("github.event_name == 'schedule'");
 expect(monitor).toContain("github.run_attempt == 1");
 expect(monitor).toContain("vars.SOURCE_MONITORING_NOTIFICATIONS_ENABLED != 'true'");
 expect(disabled).not.toContain("secrets.");
 expect(disabled).not.toContain("actions/checkout");
});
test("scheduled execution is bounded and does not cancel another monitoring run",()=>{
 expect(workflow).toContain("group: source-monitoring-pilot");
 expect(workflow).toContain("cancel-in-progress: false");
 expect(monitor).toContain("timeout-minutes: 20");
 expect(disabled).toContain("permissions: {}");
 expect(monitor).toContain("contents: read");
 expect(monitor).not.toMatch(/:\s+write\s*$/m);
 expect(monitor).toContain("ref: ${{ github.sha }}");
 expect(monitor).toContain("persist-credentials: false");
 expect(monitor).toContain("npm ci --ignore-scripts --no-audit --no-fund");
});
test("only the protected execution step receives dedicated monitoring secrets",()=>{
 const [setup,run]=monitor.split("- name: Run protected monitoring operation");
 expect(setup).not.toContain("secrets.");
 expect(setup).toContain("Validate nonsecret capacity controls");
 expect(setup).toContain("localProducerAdmission()");
 expect(setup.indexOf("localProducerAdmission()")).toBeLessThan(setup.indexOf("npm ci --ignore-scripts"));
 const secretNames=[...run.matchAll(/secrets\.([A-Z_]+)/g)].map(m=>m[1]).sort();
 expect(secretNames).toEqual(["SOURCE_MONITORING_PRIVATE_STATE_WRITE_TOKEN","SOURCE_MONITORING_PUBLICATION_TOKEN"]);
 expect(run).toContain("run: node scripts/evidence/run-source-monitoring.js");
 expect(workflow).not.toContain("SOURCE_MONITORING_STORAGE_TOKEN");
 expect(workflow).not.toMatch(/continue-on-error|CUTOVER_|GITHUB_TOKEN:/);
});
