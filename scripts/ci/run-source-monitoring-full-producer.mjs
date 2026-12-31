// Separate from the dependency-free auditor: the real producer imports the
// HTML extractor dependency installed by ordinary CI. No live provider calls.
import assert from "node:assert/strict";
import {runSyntheticFullProducerCapacity} from "../evidence/sourceMonitoringFullProducerSynthetic.js";
let ambientFetchCalls=0;
globalThis.fetch=async()=>{ambientFetchCalls++;throw Error("Ambient fetch forbidden in full producer capacity fixtures");};
const results=await runSyntheticFullProducerCapacity();
for(const result of results)console.log(JSON.stringify({fullProducerScenario:result.scenario,...result}));
assert.equal(ambientFetchCalls,0);
console.log("Offline hosted producer capacity: "+results.length+" scenarios passed; single-source admission, protected merge, reviewed lost-submission recovery through lease release, private/public transfer and wall-clock ceilings, durable scheduled-slot admission, fixed pilot window, lifetime acquisition cap and publication-only final drain, exact settlement and reviewed recovery tested; activation remains blocked pending remaining recovery paths, retention and actual account review.");
