import * as dateUtils from "./dateUtils.js";
import { eventCatalog } from "../data/eventCatalog.js";

function isValidDateKey(value) {
  if (typeof value !== "string") return false;
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
  if (!match) return false;

  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  if (month < 1 || month > 12 || day < 1) return false;

  const leapYear = year % 4 === 0 && (year % 100 !== 0 || year % 400 === 0);
  const daysInMonth = [
    31, leapYear ? 29 : 28, 31, 30, 31, 30,
    31, 31, 30, 31, 30, 31
  ];
  return day <= daysInMonth[month - 1];
}

function validateExclusions(event) {
  if ("skipMonths" in event || "skipDates" in event) {
    throw new TypeError("Use event.exclude.months and event.exclude.dates");
  }

  const exclude = event.exclude;
  if (exclude === undefined) return;

  if (!exclude || typeof exclude !== "object" || Array.isArray(exclude)) {
    throw new TypeError("Event exclude must be an object");
  }

  const unknownKeys = Object.keys(exclude).filter(
    key => key !== "months" && key !== "dates"
  );
  if (unknownKeys.length > 0) {
    throw new TypeError("Unknown event exclusion key: " + unknownKeys[0]);
  }

  const months = exclude.months === undefined ? [] : exclude.months;
  const dates = exclude.dates === undefined ? [] : exclude.dates;
  if (!Array.isArray(months)) {
    throw new TypeError("Event exclude.months must be an array");
  }
  if (!Array.isArray(dates)) {
    throw new TypeError("Event exclude.dates must be an array");
  }
  if (months.some(month => !Number.isInteger(month) || month < 1 || month > 12)) {
    throw new RangeError("Event exclusion months must be integers from 1 to 12");
  }
  if (dates.some(date => !isValidDateKey(date))) {
    throw new TypeError("Event exclusion dates must be valid YYYY-MM-DD dates");
  }
}

function isExcluded(event, month, dateKey) {
  const exclude = event.exclude || {};
  return (exclude.months || []).includes(month) ||
    (exclude.dates || []).includes(dateKey);
}

function resolveEvent(scheduledEvent, date) {
  const definition = eventCatalog[scheduledEvent.eventId];
  if (!definition) {
    throw new Error("Unknown event ID: " + scheduledEvent.eventId);
  }

  const month = date.getMonth() + 1;
  const dateKey = dateUtils.formatDate(date);

  const {
    appendDateToLink: catalogAppendsDate,
    overridesByMonth: catalogOverridesByMonth = {},
    ...catalogDefaults
  } = definition;

  const {
    appendDateToLink: annualAppendsDate,
    ...annualOverrides
  } = scheduledEvent.overrides || {};
  const annualOverridesByDate = scheduledEvent.overridesByDate || {};

  const {
    appendDateToLink: catalogMonthAppendsDate,
    ...catalogMonthOverrides
  } = catalogOverridesByMonth[month] || {};

  const {
    appendDateToLink: annualMonthAppendsDate,
    ...annualMonthOverrides
  } = scheduledEvent.overridesByMonth?.[month] || {};

  const {
    appendDateToLink: annualDateAppendsDate,
    ...annualDateOverrides
  } = annualOverridesByDate[dateKey] || {};

  const event = {
    ...catalogDefaults,
    ...catalogMonthOverrides,
    ...annualOverrides,
    ...annualMonthOverrides,
    ...annualDateOverrides
  };

  const shouldAppendDate =
    annualDateAppendsDate ??
    annualMonthAppendsDate ??
    annualAppendsDate ??
    catalogMonthAppendsDate ??
    catalogAppendsDate;

  if (shouldAppendDate && event.link) {
    event.link += dateKey;
  }

  return event;
}

// Identification is opt-in; existing renderer/evidence consumers keep their exact shape.
function withIdentity(rule, event, kind, identified) {
  return identified ? { eventId: rule.eventId, sessionId: rule.sessionId ?? null, kind, event } : event;
}

export function getRecurringEvents(date, calendarData, identified = false) {
  calendarData.monthlyEvents.forEach(validateExclusions);
  calendarData.weeklyEvents.forEach(validateExclusions);
  if (!dateUtils.isSunday(date)) return [];

  const sunday = dateUtils.sundayOfMonth(date);
  const month = date.getMonth() + 1;
  const dateKey = dateUtils.formatDate(date);

  const monthlyEvents = calendarData.monthlyEvents
    .filter(event => event.sunday === sunday && !isExcluded(event, month, dateKey))
    .map(rule => withIdentity(rule, resolveEvent(rule, date), "legacy-monthly", identified));

  const weeklyEvents = calendarData.weeklyEvents
    .filter(event => !isExcluded(event, month, dateKey))
    .map(rule => withIdentity(rule, resolveEvent(rule, date), "legacy-weekly", identified));

  return monthlyEvents.concat(weeklyEvents);
}

// Normal operating patterns are not individual confirmed editions. Keep them
// separate from legacy recurring rules and explicit dated occurrences.
function validateNormalSchedules(rules, calendarData) {
  if (!Array.isArray(rules)) throw new TypeError("normalSchedules must be an array");
  const seen = new Set();
  const legacy = new Set([...calendarData.monthlyEvents, ...calendarData.weeklyEvents].map(e => e.eventId));
  const validClock = value => typeof value === "string" && /^([01]\d|2[0-3]):[0-5]\d$/.test(value);
  for (const rule of rules) {
    if (!rule || typeof rule !== "object" || !Object.hasOwn(eventCatalog, rule.eventId)) {
      throw new TypeError("Unknown normal schedule event ID");
    }
    if (seen.has(rule.eventId) || legacy.has(rule.eventId)) {
      throw new TypeError("Duplicate normal schedule event ID: " + rule.eventId);
    }
    seen.add(rule.eventId);
    validateExclusions(rule);
    for (const key of ["from", "until"]) {
      if (rule[key] !== undefined && (!isValidDateKey(rule[key]) || !rule[key].startsWith(calendarData.year + "-"))) {
        throw new TypeError("Normal schedule " + key + " must be a date within the calendar year");
      }
    }
    if (rule.from && rule.until && rule.from > rule.until) throw new RangeError("Normal schedule date range reversed");
    if (rule.ordinal !== undefined && (!Number.isInteger(rule.ordinal) || rule.ordinal < 1 || rule.ordinal > 5)) {
      throw new RangeError("Normal schedule ordinal must be 1–5");
    }
    if (rule.ordinals !== undefined && (!Array.isArray(rule.ordinals) || rule.ordinals.length === 0 ||
        rule.ordinals.some(n => !Number.isInteger(n) || n < 1 || n > 5) ||
        new Set(rule.ordinals).size !== rule.ordinals.length || rule.ordinal !== undefined)) {
      throw new RangeError("Normal schedule ordinals must be unique integers 1–5 and cannot accompany ordinal");
    }
    if (rule.fortnightlyAnchor !== undefined && (!isValidDateKey(rule.fortnightlyAnchor) ||
        !rule.fortnightlyAnchor.startsWith(calendarData.year + "-") ||
        rule.ordinal !== undefined || rule.ordinals !== undefined)) {
      throw new TypeError("Fortnightly anchor must be a date in the calendar year without monthly ordinals");
    }
    if (!rule.days || typeof rule.days !== "object" || Array.isArray(rule.days) || Object.keys(rule.days).length === 0) {
      throw new TypeError("Normal schedule days must be a nonempty weekday map");
    }
    if (rule.fortnightlyAnchor !== undefined && (Object.keys(rule.days).length !== 1 ||
        !Object.hasOwn(rule.days, new Date(rule.fortnightlyAnchor + "T00:00:00Z").getUTCDay()))) {
      throw new RangeError("Fortnightly anchor must match the single scheduled weekday");
    }
    const hoursByDate = rule.hoursByDate === undefined ? {} : rule.hoursByDate;
    if (!hoursByDate || typeof hoursByDate !== "object" || Array.isArray(hoursByDate)) {
      throw new TypeError("Normal schedule hoursByDate must be an object");
    }
    for (const key of Object.keys(hoursByDate)) {
      if (!isValidDateKey(key) || !key.startsWith(calendarData.year + "-")) {
        throw new TypeError("Normal schedule override must be a date within the calendar year");
      }
    }
    for (const weekday of Object.keys(rule.days)) {
      if (!/^[0-6]$/.test(weekday)) throw new RangeError("Normal schedule weekday must be 0–6");
    }
    // 24:00 represents midnight at the end of the scheduled day, as a close only.
    for (const hours of [...Object.values(rule.days), ...Object.values(hoursByDate)]) {
      if (hours === null) continue;
      if (hours?.variable === true && Object.keys(hours).length === 1) continue;
      if (!hours || Object.hasOwn(hours, "variable") || !validClock(hours.opens) || !(validClock(hours.closes) || hours.closes === "24:00") || hours.opens >= hours.closes ||
          (hours.approximate !== undefined && typeof hours.approximate !== "boolean")) {
        throw new TypeError("Invalid normal schedule hours");
      }
    }
  }
}

export function getNormalScheduleEvents(date, calendarData, identified = false) {
  if (date.getFullYear() !== calendarData.year) return [];
  const rules = calendarData.normalSchedules === undefined ? [] : calendarData.normalSchedules;
  validateNormalSchedules(rules, calendarData);
  const dateKey = dateUtils.formatDate(date);
  const weekday = date.getDay();
  const explicit = new Set(calendarData.individualEvents.filter(e => e.date === dateKey).map(e => e.eventId));
  return rules.filter(rule =>
    Object.hasOwn(rule.days, weekday) &&
    (!rule.from || dateKey >= rule.from) &&
    (!rule.until || dateKey <= rule.until) &&
    (rule.ordinal === undefined || Math.ceil(date.getDate() / 7) === rule.ordinal) &&
    (rule.ordinals === undefined || rule.ordinals.includes(Math.ceil(date.getDate() / 7))) &&
    (rule.fortnightlyAnchor === undefined || (dateKey >= rule.fortnightlyAnchor &&
      (Date.parse(dateKey) - Date.parse(rule.fortnightlyAnchor)) % 1209600000 === 0)) &&
    !isExcluded(rule, date.getMonth() + 1, dateKey) &&
    !explicit.has(rule.eventId)
  ).map(rule => {
    const event = resolveEvent(rule, date);
    // Overrides change hours only; they never add a date or bypass an exclusion.
    const hours = Object.hasOwn(rule.hoursByDate || {}, dateKey) ? rule.hoursByDate[dateKey] : rule.days[weekday];
    if (hours === null) delete event.time;
    else if (hours.variable === true) event.time = "Hours vary seasonally; check organiser";
    else event.time = hours.opens + "–" + hours.closes + (hours.approximate ? " (approximate)" : "");
    return withIdentity(rule, { ...event, scheduleStatus: "normal" }, "normal", identified);
  });
}

export function getEventsForDate(date, calendarData, identified = false) {
  if (date.getFullYear() !== calendarData.year) return [];

  const recurringEvents = getRecurringEvents(date, calendarData, identified);
  const individualEvents = calendarData.individualEvents
    .filter(event => event.date === dateUtils.formatDate(date))
    .map(rule => withIdentity(rule, resolveEvent(rule, date), "explicit", identified));

  return recurringEvents.concat(individualEvents, getNormalScheduleEvents(date, calendarData, identified));
}

// Review-only entries never become calendar occurrences. Show a withheld
// normal listing only when removing its exception would actually restore it.
export function getScheduleExceptionReviews(date, calendarData) {
  if (date.getFullYear() !== calendarData.year || !calendarData.holidayReviewEventIds?.length) return [];
  const reviewIds = new Set(calendarData.holidayReviewEventIds);
  const dateKey = dateUtils.formatDate(date);
  const entries = [];
  for (const rule of calendarData.normalSchedules ?? []) {
    if (!reviewIds.has(rule.eventId) || !isExcluded(rule, date.getMonth() + 1, dateKey)) continue;
    const scoped = {...calendarData, normalSchedules: [rule], monthlyEvents: [], weeklyEvents: []};
    const {exclude, ...usualRule} = rule;
    if (getNormalScheduleEvents(date, scoped).length !== 0 || !exclude) continue;
    const possible = getNormalScheduleEvents(date, {...scoped, normalSchedules: [usualRule]});
    if (possible.length) entries.push({name: possible[0].name, link: possible[0].link});
  }
  return entries;
}
