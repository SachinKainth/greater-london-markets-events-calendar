import {eventCatalog} from "../js/data/eventCatalog.js";
import {calendarData as year2026} from "../js/data/2026/calendar.js";
import {calendarData as year2027} from "../js/data/2027/calendar.js";
import {summarizeMetadata} from "./metadata/coverage.js";
const reports=[year2026,year2027].map(year=>summarizeMetadata(eventCatalog,year));
console.log(JSON.stringify(reports,null,2));
