import process from "node:process";
import {readFileSync} from "node:fs";
import {readMetadataHistory} from "../evidence/metadataHistory.js";
import {prioritizeResearch} from "./researchPriority.js";
const file=process.argv[2];
if(!file)throw Error("Expected metadata coverage report path");
const coverage=JSON.parse(readFileSync(file,"utf8"));
console.log(JSON.stringify(prioritizeResearch(coverage,readMetadataHistory(process.cwd())),null,2));
