import process from "node:process";
import {execFileSync} from "node:child_process";
import {readFileSync,readdirSync} from "node:fs";
import {readMetadataHistory} from "./metadataHistory.js";
import {checkNewAnnualMetadata} from "./annualMetadataGate.js";
const base=process.argv[2];
if(!/^[0-9a-f]{40}$/.test(base??""))throw Error("Expected base commit SHA");
const priorPaths=new Set(execFileSync("git",["ls-tree","-r","--name-only",base,"data"],{encoding:"utf8"}).trim().split("\n"));
const evidence=readMetadataHistory(process.cwd()),results=[];
for(const year of readdirSync("data").filter(n=>/^\d{4}$/.test(n)).sort()){
 const path="data/"+year+"/calendar.json";
 const after=JSON.parse(readFileSync(path,"utf8"));
 const before=priorPaths.has(path)?JSON.parse(execFileSync("git",["show",base+":"+path],{encoding:"utf8",maxBuffer:10*1024*1024})):{year:after.year};
 results.push({year,...checkNewAnnualMetadata(before,after,evidence)});
}
console.log(JSON.stringify(results,null,2));
if(results.some(r=>r.failures.length))process.exitCode=1;
