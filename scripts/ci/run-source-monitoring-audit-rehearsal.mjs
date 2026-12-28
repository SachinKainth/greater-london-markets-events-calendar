import process from "node:process";
import {execFileSync} from "node:child_process";
import {performance} from "node:perf_hooks";
import {runIsolatedAuditRehearsal} from "../evidence/sourceMonitoringAuditRehearsal.js";
try{
 const git=(...args)=>execFileSync("git",args,{encoding:"utf8",env:{PATH:process.env.PATH},stdio:["ignore","pipe","ignore"],timeout:5000,maxBuffer:16384}).trim();
 const checkoutSha=git("rev-parse","HEAD");
 if(git("status","--porcelain","--untracked-files=normal")!=="")throw Error("Unclean rehearsal checkout");
 const start=performance.now(),cpu=process.cpuUsage();
 const result=await runIsolatedAuditRehearsal({checkoutSha});
 const {user,system}=process.cpuUsage(cpu);
 console.log(JSON.stringify({...result,elapsedMs:Math.round((performance.now()-start)*100)/100,cpuMs:(user+system)/1000,rssBytes:process.memoryUsage().rss}));
}catch{
 // A failure can occur after a ping was received. Do not retry; independently
 // inspect the isolated provider log and deadline state. No URLs or stacks.
 console.error("Isolated audit rehearsal refused or unconfirmed; inspect the exact attempt and test checks before deciding any next action.");
 process.exitCode=1;
}
