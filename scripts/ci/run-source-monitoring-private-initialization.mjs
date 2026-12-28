import process from "node:process";
import {execFileSync} from "node:child_process";
import {runHostedPrivateInitialization} from "../evidence/sourceMonitoringPrivateInitializationEntry.js";
try{
 // Git subprocesses must not inherit the provider credentials.
 const git=(...args)=>execFileSync("git",args,{encoding:"utf8",env:{PATH:process.env.PATH},stdio:["ignore","pipe","ignore"],timeout:5000,maxBuffer:16384}).trim();
 const checkoutSha=git("rev-parse","HEAD");
 if(git("status","--porcelain","--untracked-files=normal")!=="")throw Error("Unclean initialization checkout");
 console.log(JSON.stringify(await runHostedPrivateInitialization({checkoutSha})));
}catch{
 // Any error, including an uncertain POST, requires independent inspection.
 // Never dump provider response data, input values, URLs, credentials or stack.
 console.error("Private initialization refused or unconfirmed; inspect exact workflow and repository state before any further attempt.");
 process.exitCode=1;
}
