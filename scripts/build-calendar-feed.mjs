// Writes the calendar subscription feed for every explicitly published year.
// Usage: node scripts/build-calendar-feed.mjs <output-path>
import {writeFileSync} from "node:fs";
import process from "node:process";
import {PUBLISHED_YEARS} from "../config/published-years.js";
import {buildCalendarFeed} from "../js/core/calendarFeed.js";
import {getCalendarData} from "../js/data/index.js";

const output = process.argv[2];
if (!output) throw new Error("Usage: node scripts/build-calendar-feed.mjs <output-path>");

// The loader fails if any explicitly published year lacks its canonical data or required review index.
const calendars = await Promise.all(PUBLISHED_YEARS.map(getCalendarData));
writeFileSync(output, buildCalendarFeed(calendars, new Date()));
