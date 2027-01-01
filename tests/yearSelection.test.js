import {PUBLISHED_YEARS} from "../config/published-years.js";
import {getCalendarData} from "../js/data/index.js";
import {londonCalendarDate,resolveCalendarYear,yearHref} from "../js/core/yearSelection.js";

describe("annual calendar selection", () => {
  const available = [2026, 2027, 2028];
  test("published calendars are unique, sorted and loadable", async () => {
    expect(PUBLISHED_YEARS.length).toBeGreaterThan(0);
    expect(PUBLISHED_YEARS).toEqual([...new Set(PUBLISHED_YEARS)].sort((a,b)=>a-b));
    for (const year of PUBLISHED_YEARS) expect((await getCalendarData(year)).year).toBe(year);
  });

  test("the same deployment selects the next year at London midnight", () => {
    expect(resolveCalendarYear("",new Date("2027-12-31T23:59:59Z"),available)).toBe(2027);
    expect(resolveCalendarYear("",new Date("2028-01-01T00:00:00Z"),available)).toBe(2028);
  });

  test("London civil dates include British Summer Time", () => {
    const date=londonCalendarDate(new Date("2027-06-30T23:30:00Z"));
    expect([date.getFullYear(),date.getMonth(),date.getDate()]).toEqual([2027,6,1]);
  });

  test("explicit published archive and future years override the date", () => {
    const now=new Date("2027-06-01T00:00:00Z");
    expect(resolveCalendarYear("?year=2026",now,available)).toBe(2026);
    expect(resolveCalendarYear("?year=2028",now,available)).toBe(2028);
    for(const search of ["?year=2029","?year=bad","?year=02027","?year=2027.0"])
      expect(resolveCalendarYear(search,now,available)).toBe(2027);
  });

  test("unavailable current year uses closest prior year or earliest upcoming", () => {
    expect(resolveCalendarYear("",new Date("2029-01-01T00:00:00Z"),available)).toBe(2028);
    expect(resolveCalendarYear("",new Date("2025-01-01T00:00:00Z"),available)).toBe(2026);
    expect(resolveCalendarYear("",new Date("2027-01-01T00:00:00Z"),[2026,2028])).toBe(2026);
  });

  test("year links retain shared filters, clear absolute dates and support Today", () => {
    const link=new URL(yearHref(2028,"?year=2027&q=art&cat=fairs&cat=markets&from=2027-06-01&to=2027-06-30&keep=yes","#today"),"https://example.test/");
    expect(link.searchParams.get("year")).toBe("2028");
    expect(link.searchParams.get("q")).toBe("art");
    expect(link.searchParams.getAll("cat")).toEqual(["fairs","markets"]);
    expect(link.searchParams.get("keep")).toBe("yes");
    expect(link.searchParams.has("from")).toBe(false);
    expect(link.searchParams.has("to")).toBe(false);
    expect(link.hash).toBe("#today");
  });

  test("loads annual datasets directly from their year folders", async () => {
    const [calendar2026, calendar2027] = await Promise.all([getCalendarData(2026),getCalendarData(2027)]);
    expect(calendar2026.year).toBe(2026);
    expect(calendar2027.year).toBe(2027);
  });

  test("rejects invalid calendar years", async () => {
    await expect(getCalendarData(20)).rejects.toThrow(RangeError);
  });

  test("fails clearly when a year folder has not been created", async () => {
    await expect(getCalendarData(9999)).rejects.toThrow("Unable to load annual calendar data for 9999");
  });
});
