import {PUBLISHED_YEARS} from "../../config/published-years.js";

const londonDate = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Europe/London", year: "numeric", month: "numeric", day: "numeric"
});

// Represent London's civil date as a local calendar date, so existing local
// date arithmetic and Today highlighting use London even for overseas visitors.
export function londonCalendarDate(now = new Date()) {
  const parts = Object.fromEntries(londonDate.formatToParts(now).map(({type,value}) => [type, value]));
  return new Date(Number(parts.year), Number(parts.month) - 1, Number(parts.day), 12);
}

export function resolveCalendarYear(search = "", now = new Date(), years = PUBLISHED_YEARS) {
  const requested = new URLSearchParams(search).get("year");
  if (/^\d{4}$/.test(requested ?? "") && years.includes(Number(requested))) return Number(requested);
  const current = londonCalendarDate(now).getFullYear();
  // Prefer the latest available year not after today; if only future years
  // are available, use the earliest of those. Never select unpublished data.
  const available = years.filter(year => year <= current);
  return available.length ? Math.max(...available) : Math.min(...years);
}

export function yearHref(year, search = "", fragment = "") {
  const params = new URLSearchParams(search);
  params.set("year", String(year));
  // Absolute date filters belong to the old year; other shareable filters
  // travel with the visitor. Postcode and radius remain transient state.
  params.delete("from");
  params.delete("to");
  return "?" + params.toString() + fragment;
}
