// Catch failures in static dependencies (including the shared JSON catalogue).
import {reportCalendarLoadError} from "./core/loadError.js";
import("./app.js").catch(reportCalendarLoadError);
