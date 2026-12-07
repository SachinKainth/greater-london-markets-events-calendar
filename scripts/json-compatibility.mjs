import assert from "node:assert/strict";
import process from "node:process";
import {data} from "../tests/fixtures/json-compatibility/probe.js";
import {parseStrictJson} from "./validation/strictJson.js";
assert.equal(data.records[0].name,"Café – test");
assert.equal(data.records[0].overrides.admission,null);
assert.equal(data.records[0].overrides.appendDateToLink,false);
assert.throws(()=>parseStrictJson('{"a":1,"\\u0061":2}'),/duplicate JSON key/);
console.log("JSON_COMPATIBILITY "+JSON.stringify({node:process.version,staticImport:true,strictJson:true}));
