import { calendarData } from "../js/data/2027/calendar.js";
import { eventCatalog } from "../js/data/eventCatalog.js";
import { getEventsForDate } from "../js/core/eventEngine.js";

const localDate = key => new Date(...key.split("-").map((n, i) => Number(n) - (i === 1 ? 1 : 0)));
const cases = [
  ["crookLogAntiques", ["2027-01-10", "2027-03-07", "2027-05-09", "2027-10-03"]],
  ["hallPlaceFarmers", ["2027-01-03", "2027-02-07"]]
];

describe("verified 2027 Bexley pilot", () => {
  test.each(cases)("%s has exactly its published dates, once each, and no recurrence", (id, dates) => {
    expect(calendarData.individualEvents.filter(e => e.eventId === id).map(e => e.date)).toEqual(dates);
    expect([...calendarData.monthlyEvents, ...calendarData.weeklyEvents].some(e => e.eventId === id)).toBe(false);
    for (const key of dates) {
      expect(getEventsForDate(localDate(key), calendarData).filter(e => e.name === eventCatalog[id].name)).toHaveLength(1);
    }
  });

  test("Crook Log uses verified public hours only for January", () => {
    const get = key => getEventsForDate(localDate(key), calendarData).find(e => e.name === eventCatalog.crookLogAntiques.name);
    expect(get("2027-01-10")).toMatchObject({time: "10:00–16:00", location: eventCatalog.crookLogAntiques.location, link: "https://www.haddonevents.co.uk/2027-dates.html", category: "fairs"});
    for (const key of ["2027-03-07", "2027-05-09", "2027-10-03"]) expect(get(key).time).toBeUndefined();
    expect(get("2027-01-17")).toBeUndefined();
  });

  test("Hall Place uses the relevant dated primary source and does not extrapolate March", () => {
    const get = key => getEventsForDate(localDate(key), calendarData).find(e => e.name === eventCatalog.hallPlaceFarmers.name);
    expect(get("2027-01-03")).toMatchObject({time: "10:00–14:00", link: "https://www.hallplace.org.uk/event/farmers-market-at-hall-place-13/2027-01-03/", category: "markets"});
    expect(get("2027-02-07")).toMatchObject({time: "10:00–14:00", link: "https://www.hallplace.org.uk/event/farmers-market-at-hall-place-13/2027-02-07/"});
    expect(get("2027-03-07")).toBeUndefined();
  });

  test("unrelated existing event remains", () => {
    expect(getEventsForDate(localDate("2027-01-19"), calendarData).some(e => e.name === "The Decorative Fair – Winter")).toBe(true);
  });
});
