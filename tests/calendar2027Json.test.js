/** @jest-environment node */
import {calendarData} from "../js/data/2027/calendar.js";
import {getCalendarData} from "../js/data/index.js";
import {parseStrictJson} from "../scripts/validation/strictJson.js";
import {readFileSync} from "node:fs";
test("2027 annual data is composed solely from canonical JSON files",async()=>{
 const raw=parseStrictJson(readFileSync("data/2027/calendar.json","utf8"));
 const ids=parseStrictJson(readFileSync("data/2027/holiday-review.json","utf8"));
 expect(raw).not.toHaveProperty("holidayReviewEventIds");
 expect(calendarData).toEqual({...raw,holidayReviewEventIds:ids});
 expect(await getCalendarData(2027)).toEqual(calendarData);
 expect(raw.individualEvents.map(e=>e.date)).toEqual(raw.individualEvents.map(e=>e.date).sort());
 expect(new Set(ids).size).toBe(ids.length);
});
