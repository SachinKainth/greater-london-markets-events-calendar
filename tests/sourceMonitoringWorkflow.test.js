/** @jest-environment node */
import {readFileSync} from "node:fs";
const workflow=readFileSync(".github/workflows/source-monitoring.yml","utf8");
const [header,monitor]=workflow.split("\n  monitor:");
test("unarmed workflow has only manual dispatch and no job that can start a runner",()=>{
 const events=workflow.split("\non:\n")[1].split("\n\n")[0];
 expect(events.split("\n").filter(line=>!line.trim().startsWith("#")).join("\n")).toBe("  workflow_dispatch:");
 const jobs=workflow.split("\njobs:\n")[1];
 expect([...jobs.matchAll(/^ {2}(\w[\w-]*):\s*$/gm)].map(match=>match[1])).toEqual(["monitor"]);
 expect(workflow.match(/runs-on:/g)).toHaveLength(1);
 expect(monitor.split("\n").find(line=>line.trimStart().startsWith("if:")).trim()).toBe("if: github.repository == 'SachinKainth/greater-london-markets-events-calendar' && github.ref == 'refs/heads/main' && vars.SOURCE_MONITORING_ENABLED == 'true' && vars.SOURCE_MONITORING_PRIVATE_STATE_READY == 'true' && vars.SOURCE_MONITORING_PRODUCER_CAPACITY_REVIEWED == 'true' && github.event_name == 'schedule' && github.run_attempt == 1 && vars.SOURCE_MONITORING_NOTIFICATIONS_ENABLED != 'true'");
 expect(header).not.toContain("secrets.");
 expect(header).not.toContain("runs-on:");
});
test("retained protected execution is bounded and does not cancel another monitoring run",()=>{
 expect(workflow).toContain("group: source-monitoring-pilot");
 expect(workflow).toContain("cancel-in-progress: false");
 expect(monitor).toContain("timeout-minutes: 20");
 expect(header).toContain("permissions: {}");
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
