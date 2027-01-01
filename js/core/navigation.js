import { months } from "../constants.js";
import * as dom from "./dom.js";
import {PUBLISHED_YEARS} from "../../config/published-years.js";
import {londonCalendarDate, yearHref} from "./yearSelection.js";

export function setMonthLinks(monthNames = months) {
  const monthNav = dom.getMonthNavElement();
  if (!monthNav) return;

  monthNav.replaceChildren();
  monthNames.forEach((month, index) => {
    const link = document.createElement("a");
    link.href = "#month" + index;
    link.textContent = month.slice(0, 3);
    monthNav.appendChild(link);
  });
}

export function setYearLinks(selectedYear, search, now = new Date(), years = PUBLISHED_YEARS) {
  const yearNav = document.getElementById("yearNav");
  if (!yearNav) return;
  const current = londonCalendarDate(now).getFullYear();
  // Real links support bookmarks, keyboard activation, new tabs and browser Back.
  yearNav.replaceChildren();
  for (const year of years) {
    const link = document.createElement("a");
    link.href = yearHref(year, search);
    link.dataset.year = String(year);
    link.textContent = year + (year < current ? " (archive)" : year > current ? " (future)" : " (current)");
    if (year === selectedYear) {
      link.setAttribute("aria-current", "page");
      // A selected-year link should not clear that year's date filter.
      const params = new URLSearchParams(search);
      params.set("year", String(year));
      link.href = "?" + params.toString();
    }
    yearNav.appendChild(link);
  }
  const note = document.getElementById("yearNote");
  if (note) {
    note.textContent = selectedYear > current ? "Future calendar — dates may be incomplete or subject to change." :
      selectedYear < current ? "Historical calendar — not a list of upcoming events." : "";
    note.hidden = !note.textContent;
  }
}

export function setTodayLink(selectedYear = londonCalendarDate().getFullYear(), search = "", now = new Date(), years = PUBLISHED_YEARS) {
  const todayNav = dom.getTodayNavElement();
  if (!todayNav) return;
  todayNav.replaceChildren();
  const current = londonCalendarDate(now).getFullYear();
  if (!years.includes(current) && selectedYear !== current) return;
  const link = document.createElement("a");
  link.href = selectedYear === current ? "#today" : yearHref(current, search, "#today");
  link.textContent = "Today";
  todayNav.appendChild(link);
}
