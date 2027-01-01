import * as navigation from "../js/core/navigation.js";

describe("setTodayLink", () => {
  test("does nothing if the today navigation element doesn't exist", () => {
    document.body.innerHTML = '<div id="notTodayNav"></div>';
    expect(() => navigation.setTodayLink()).not.toThrow();
    expect(document.getElementById("todayNav")).toBeNull();
  });

  test("appends a Today link when the element exists", () => {
    document.body.innerHTML = '<nav id="todayNav"></nav>';
    navigation.setTodayLink(2027,"",new Date("2027-06-01T00:00:00Z"),[2026,2027]);
    const link = document.querySelector("#todayNav a");
    expect(link.textContent).toBe("Today");
    expect(link.getAttribute("href")).toBe("#today");
  });
});

describe("setMonthLinks", () => {
  test("does nothing if the month navigation element doesn't exist", () => {
    document.body.innerHTML = '<div id="notMonthNav"></div>';
    expect(() => navigation.setMonthLinks()).not.toThrow();
    expect(document.getElementById("monthNav")).toBeNull();
  });

  test("creates the twelve month links", () => {
    document.body.innerHTML = '<nav id="monthNav"></nav>';
    navigation.setMonthLinks();

    const links = document.querySelectorAll("#monthNav a");
    const expected = ["Jan", "Feb", "Mar", "Apr", "May", "Jun",
      "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

    expect(links).toHaveLength(12);
    links.forEach((link, index) => {
      expect(link.textContent).toBe(expected[index]);
      expect(link.getAttribute("href")).toBe("#month" + index);
    });
  });
});

describe("multi-year navigation", () => {
  const now=new Date("2027-06-01T00:00:00Z"),years=[2026,2027,2028];
  test("labels current, archive and future; identifies the selected page", () => {
    document.body.innerHTML='<nav id="yearNav"></nav><p id="yearNote"></p>';
    navigation.setYearLinks(2028,"?q=art&from=2027-06-01",now,years);
    const links=[...document.querySelectorAll("#yearNav a")];
    expect(links.map(link=>link.textContent)).toEqual(["2026 (archive)","2027 (current)","2028 (future)"]);
    expect(links[2].getAttribute("aria-current")).toBe("page");
    expect(links[0].getAttribute("href")).toBe("?q=art&year=2026");
    expect(document.getElementById("yearNote").hidden).toBe(false);
    navigation.setYearLinks(2027,"",now,years);
    expect(document.querySelectorAll("#yearNav a")).toHaveLength(3);
    expect(document.getElementById("yearNote").hidden).toBe(true);
  });

  test("Today goes to current year from archive; hidden if not available", () => {
    document.body.innerHTML='<nav id="todayNav"></nav>';
    navigation.setTodayLink(2026,"?q=art&from=2026-01-01",now,years);
    expect(document.querySelector("#todayNav a").getAttribute("href")).toBe("?q=art&year=2027#today");
    navigation.setTodayLink(2026,"",now,[2026]);
    expect(document.querySelector("#todayNav a")).toBeNull();
  });
});
