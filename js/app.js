import { resolveCalendarYear, londonCalendarDate } from "./core/yearSelection.js";
import { POSTCODE_RELEASE } from "../config/postcode.config.js";
import { postcodeReleaseOptions } from "./core/postcodeRelease.js";
import * as dom from "./core/dom.js";
import { buildCalendar } from "./core/calendar.js";
import {mountCalendarSearch} from "./core/calendarSearch.js";
let searchController;
import * as navigation from "./core/navigation.js";
import { getCalendarData } from "./data/index.js";
import {reportCalendarLoadError} from "./core/loadError.js";

function renderBuildInfo() {
  const buildInfo = globalThis.CALENDAR_BUILD_INFO;
  const footer = globalThis.document.getElementById("buildInfo");

  if (!footer || !buildInfo?.sha) return;

  const link = globalThis.document.createElement("a");
  link.href = `https://github.com/SachinKainth/greater-london-markets-events-calendar/commit/${buildInfo.sha}`;
  link.textContent = buildInfo.sha === "development" ? "development" : buildInfo.sha.slice(0, 7);
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  link.title = `View commit ${buildInfo.sha}`;

  footer.append("Build: ", link);
  if (buildInfo.deployedAt) footer.append(` · deployed ${buildInfo.deployedAt}`);
}

renderBuildInfo();

export async function initCalendar(year = resolveCalendarYear(window.location.search)) {
  const calendarData = await getCalendarData(year);

  dom.setPageTitle(calendarData.year);
  navigation.setMonthLinks();
  const updateYearNavigation = () => {
    navigation.setYearLinks(year, window.location.search);
    navigation.setTodayLink(year, window.location.search);
  };
  updateYearNavigation();
  searchController?.dispose();
  const root=document.getElementById("eventFilters"),status=document.getElementById("filterResults");
  if(root&&status)searchController=mountCalendarSearch(calendarData,{root,status,coverage:document.getElementById("filterCoverage"),now:londonCalendarDate,onUrlChange:updateYearNavigation,...postcodeReleaseOptions(POSTCODE_RELEASE)});
  else buildCalendar(calendarData,londonCalendarDate());
}

// Select the requested published calendar, or the current London year.
initCalendar().catch(error => {
  reportCalendarLoadError(error);
});
