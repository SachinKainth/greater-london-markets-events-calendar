// Dedicated CLI entry point; testable control module has no import-time side effects.
import process from "node:process";
import {runControl} from "./sourceMonitoringCpuRehearsalControl.js";
try{
 await runControl(process.argv[2],process.env);
}catch{
 // Do not emit raw Wrangler/API responses or arbitrary exceptions.
 console.error("CPU rehearsal control failed; inspect sanitized status and the exact sandbox before retrying.");
 process.exitCode=1;
}
