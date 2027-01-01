/** @jest-environment node */
import {calendarData} from "../js/data/2026/calendar.js";
import {getCalendarData} from "../js/data/index.js";
import {parseStrictJson} from "../scripts/validation/strictJson.js";
import {readFileSync} from "node:fs";
import {resolve} from "node:path";
import process from "node:process";
test("2026 adapter preserves canonical JSON including expanded Christmas dates",async()=>{
 const raw=parseStrictJson(readFileSync(resolve(process.cwd(),"data/2026/calendar.json"),"utf8"),"2026/calendar.json");
 expect(calendarData).toEqual(raw);
 expect(await getCalendarData(2026)).toEqual(calendarData);
 expect(raw.individualEvents.filter(e=>e.eventId==="duckPondChristmas").map(e=>e.date)).toEqual(["2026-12-05","2026-12-06","2026-12-19","2026-12-20","2026-12-21","2026-12-22","2026-12-23","2026-12-24"]);
 expect(raw.monthlyEvents.find(e=>e.eventId==="flowers").overridesByDate["2026-12-06"].time).toBe("09:00–15:30");
 expect(raw.weeklyEvents[0].exclude.dates).toEqual(["2026-04-05","2026-12-27"]);
});
