/** @jest-environment node */
import {eventCatalog} from "../js/data/eventCatalog.js";
import {parseStrictJson} from "../scripts/validation/strictJson.js";
import {readFileSync} from "node:fs";
import {resolve} from "node:path";
import process from "node:process";
import {validateEventData} from "../scripts/validation/eventData.js";
test("catalogue adapter reads the canonical strict JSON catalogue",()=>{
 const raw=parseStrictJson(readFileSync(resolve(process.cwd(),"data/event-catalog.json"),"utf8"),"event-catalog.json");
 expect(eventCatalog).toEqual(raw);
 expect(Object.keys(raw).length).toBeGreaterThan(0);
 expect(validateEventData(raw,[]).errors).toEqual([]);
});
