// Load canonical JSON directly; future years need no JavaScript adapter.
// Publication is separate from loading: see config/published-years.js.
async function importAnnualJson(path, year) {
  try {
    const {default: data} = await import(path, {with: {type: "json"}});
    return data;
  } catch (cause) {
    throw new Error("Unable to load annual calendar data for " + year + " from " + path, {cause});
  }
}

export async function getCalendarData(year) {
  if (!Number.isSafeInteger(year) || year < 1900 || year > 9999) {
    throw new RangeError("Calendar year must be a four-digit integer");
  }

  const folder = "../../data/" + year + "/";
  const calendarData = await importAnnualJson(folder + "calendar.json", year);
  if (!calendarData || calendarData.year !== year) {
    throw new Error("Annual calendar data does not declare the expected year " + year);
  }

  // Normal schedules need the generated review index to distinguish unverified
  // holiday openings from ordinary projections. Never silently omit it.
  if (calendarData.normalSchedules?.length) {
    const holidayReviewEventIds = await importAnnualJson(folder + "holiday-review.json", year);
    if (!Array.isArray(holidayReviewEventIds)) {
      throw new Error("Invalid holiday review data for " + year);
    }
    return {...calendarData, holidayReviewEventIds};
  }

  return calendarData;
}
