import {eventCatalog} from "../js/data/eventCatalog.js";
import {getCalendarData} from "../js/data/index.js";
import {PUBLISHED_YEARS} from "../config/published-years.js";
import {summarizeMetadata} from "./metadata/coverage.js";
const calendars=await Promise.all(PUBLISHED_YEARS.map(getCalendarData));
const reports=calendars.map(year=>summarizeMetadata(eventCatalog,year));
console.log(JSON.stringify(reports,null,2));
