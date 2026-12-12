// Replay the complete persisted history before trusting a release state.
// This detects inconsistent state, not a privileged writer replacing all history.
import {isDeepStrictEqual} from "node:util";
import {newLedger,nextLedger} from "./cutoverLedger.js";
const fail=()=>{throw new Error("Invalid persisted ledger history or state");};
export function validatePersistedLedger(ledger){
 if(ledger?.schemaVersion!==1||ledger.release!==newLedger().release||!Array.isArray(ledger.history)||
 !Number.isSafeInteger(ledger.revision)||ledger.revision!==ledger.history.length||ledger.revision>1000)fail();
 let rebuilt=newLedger();
 try{
  for(const entry of ledger.history){
   // Production storage requires evidence and exact candidate heads even
   // where the pure transition helper supports synthetic test transitions.
   if(entry.type==="baseline-verified"&&(!Array.isArray(entry.evidence)||entry.evidence.length!==2))fail();
   if(["activation-pr-opened","rollback-pr-opened"].includes(entry.type)&&typeof entry.headSha!=="string")fail();
   if(entry.type==="baseline-verified"&&
     (new Set(entry.evidence.map(e=>e.runId)).size!==2||new Set(entry.evidence.map(e=>e.artifactId)).size!==2))fail();
   rebuilt=nextLedger(rebuilt,entry,rebuilt.revision);
  }
 }catch{fail();}
 if(!isDeepStrictEqual(rebuilt,ledger))fail();
 return true;
}
