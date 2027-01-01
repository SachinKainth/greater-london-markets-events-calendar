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
