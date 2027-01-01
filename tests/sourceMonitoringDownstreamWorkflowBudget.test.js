/** @jest-environment node */
import {readFileSync} from "node:fs";

const limits={
 ".github/workflows/ci.yml":{"build-test-lint":30,deploy:15},
 ".github/workflows/annual-metadata-provenance.yml":{"annual-metadata-provenance":10},
 ".github/workflows/json-schema.yml":{"json-schema":10}
};

test("observation-only source monitoring PR and main jobs have reviewed explicit runtime ceilings",()=>{
 for(const [path,expected] of Object.entries(limits)){
  const workflow=readFileSync(path,"utf8");
  const jobs=workflow.split("\njobs:\n")[1].split(/\n {2}(?=[\w-]+:\s*$)/m).map(s=>s.trimStart());
  expect(jobs.map(s=>s.split(":")[0])).toEqual(Object.keys(expected));
  for(const body of jobs){
   const name=body.split(":")[0];
   expect(body.match(/^ {4}runs-on: .*$/gm)).toEqual(["    runs-on: ubuntu-latest"]);
   expect(body.match(/^ {4}timeout-minutes: .*$/gm)).toEqual(["    timeout-minutes: "+expected[name]]);
  }
 }
});

test("generated report uploads require their exact budget checks and retain bounded lifetimes",()=>{
 const workflow=readFileSync(".github/workflows/ci.yml","utf8");
 const steps=workflow.split("\n      - name: ").slice(1);
 const byName=name=>steps.find(step=>step.startsWith(name+"\n"));
 const audit=byName("Enforce published claim audit artifact budget");
 const auditUpload=byName("Upload published claim audit");
 const coverage=byName("Enforce coverage artifact budget");
 const coverageUpload=byName("Upload coverage report");
 expect(audit).toContain("run: python3 scripts/ci/check_artifact_budget.py audit");
 expect(steps.indexOf(auditUpload)).toBe(steps.indexOf(audit)+1);
 expect(auditUpload).toContain("path: evidence-audit/");
 expect(auditUpload).toContain("retention-days: 14");
 expect(auditUpload).not.toContain("if: always()");
 expect(coverage).toContain("id: coverage-budget");
 expect(coverage).toContain("if: always()");
 expect(coverage).toContain("run: python3 scripts/ci/check_artifact_budget.py coverage");
 expect(steps.indexOf(coverageUpload)).toBe(steps.indexOf(coverage)+1);
 expect(coverageUpload).toContain("if: always() && steps.coverage-budget.outcome == 'success'");
 expect(coverageUpload).toContain("path: |\n            coverage/lcov-report/\n            coverage/coverage-summary.json");
 expect(coverageUpload).toContain("retention-days: 14");
 expect(byName("Verify public site staging")).toContain("python3 scripts/ci/test_check_artifact_budget.py");
 expect(steps.indexOf(byName("Upload GitHub Pages artifact"))).toBe(steps.indexOf(byName("Stage allowlisted public site"))+1);
});
