/** @jest-environment node */
import {readFileSync,mkdtempSync,mkdirSync,writeFileSync,rmSync} from "node:fs";
import {tmpdir} from "node:os";
import {join} from "node:path";
import {spawnSync} from "node:child_process";
import process from "node:process";

const workflow=readFileSync(".github/workflows/source-monitoring-watchdog-bundle.yml","utf8");
const live="source-monitoring-watchdog.wrangler.jsonc",sandbox="source-monitoring-watchdog-sandbox.wrangler.jsonc";
const files=[live,sandbox];
const original=Object.fromEntries(files.map(file=>[file,JSON.parse(readFileSync("scripts/evidence/"+file,"utf8"))]));
const scripts=[...workflow.matchAll(/          node --input-type=module <<'JS'\n([\s\S]*?)\n          JS/g)].map(m=>m[1].replace(/^ {10}/gm,""));
const execute=(script,cwd,env=process.env)=>spawnSync(process.execPath,["--input-type=module"],{input:script,cwd,env,encoding:"utf8",timeout:5000});

test("watchdog bundle workflow has no credentials, activation or schedule and both commands are dry runs",()=>{
 expect(workflow).toContain("workflow_dispatch:");
 expect(workflow).toContain("pull_request:");
 expect(workflow).toContain("push:");
 expect(workflow).toContain("contents: read");
 expect(workflow).toContain("persist-credentials: false");
 expect(workflow).toContain("ref: ${{ github.sha }}");
 expect(workflow).toContain("timeout-minutes: 10");
 expect(workflow).toContain("WRANGLER_SEND_METRICS: 'false'");
 expect(workflow).not.toMatch(/secrets\.|CLOUDFLARE_API_TOKEN|id-token:|:\s+write$|pull_request_target:|schedule:|continue-on-error/m);
 expect(workflow.split("\n").filter(l=>l.includes(" deploy ")).map(l=>l.trim())).toEqual([
  'npx --yes wrangler@4.173.1 deploy --dry-run --config scripts/evidence/'+live+' --outdir "$RUNNER_TEMP/source-monitoring-watchdog-bundle/live"',
  'npx --yes wrangler@4.173.1 deploy --dry-run --config scripts/evidence/'+sandbox+' --outdir "$RUNNER_TEMP/source-monitoring-watchdog-bundle/sandbox"'
 ]);
 expect(scripts).toHaveLength(2);
});

test("executable preflight rejects changed identity, routes, bindings, activation and schedules",()=>{
 const directory=mkdtempSync(join(tmpdir(),"monitoring-watchdog-config-"));
 try{
  const dir=join(directory,"scripts","evidence");
  mkdirSync(dir,{recursive:true});
  function write(changed){
   for(const file of files)writeFileSync(join(dir,file),JSON.stringify(changed[file]??original[file]));
  }
  write({});
  expect(execute(scripts[0],directory).status).toBe(0);
  for(const [file,change] of [
   [live,{name:"calendar-2027-cutover-watchdog"}],
   [sandbox,{main:"sourceMonitoringWatchdogWorker.js"}],
   [live,{routes:[{pattern:"example.invalid/*"}]}],
   [sandbox,{kv_namespaces:[{binding:"TEST",id:"abc"}]}],
   [live,{vars:{...original[live].vars,SOURCE_MONITORING_WATCHDOG_ENABLED:"true"}}],
   [sandbox,{vars:{...original[sandbox].vars,SOURCE_MONITORING_SANDBOX_ENABLED:"true"}}],
   [sandbox,{triggers:{crons:["* * * * *"]}}],
   [live,{workers_dev:true}]
  ]){
   write({[file]:{...original[file],...change}});
   const result=execute(scripts[0],directory);
   expect(result.status).toBe(1);
   expect(result.stderr).toContain("Dedicated disabled Worker configuration changed");
  }
 }finally{rmSync(directory,{recursive:true,force:true});}
});

test("bundle evidence records exact revision and size without claiming hosted execution",()=>{
 const directory=mkdtempSync(join(tmpdir(),"monitoring-watchdog-bundle-"));
 try{
  const output=join(directory,"source-monitoring-watchdog-bundle");
  for(const label of ["live","sandbox"]){
   mkdirSync(join(output,label),{recursive:true});
   writeFileSync(join(output,label,"worker.js"),"export default {};\n");
  }
  const env={...process.env,RUNNER_TEMP:directory,GITHUB_SHA:"a".repeat(40)};
  expect(execute(scripts[1],directory,env).status).toBe(0);
  const report=JSON.parse(readFileSync(join(output,"report.json"),"utf8"));
  expect(report).toMatchObject({
   status:"bundled",commit:env.GITHUB_SHA,wranglerVersion:"4.173.1",
   live:{moduleCount:1,moduleBytes:19},sandbox:{moduleCount:1,moduleBytes:19},
   hostedCpuMeasured:false,hostedRuntimeVerified:false,liveActivationApproved:false
  });
  rmSync(join(output,"sandbox","worker.js"));
  expect(execute(scripts[1],directory,env).status).toBe(1);
 }finally{rmSync(directory,{recursive:true,force:true});}
});
