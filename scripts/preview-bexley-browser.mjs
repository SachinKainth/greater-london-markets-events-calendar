import { chromium } from "playwright";
import assert from "node:assert/strict";
import { mkdir, writeFile } from "node:fs/promises";

await mkdir("preview-evidence", { recursive: true });
const browser = await chromium.launch({ headless: true });
const report = [];
try {
  for (const viewport of [{ width: 1440, height: 1000 }, { width: 390, height: 844 }]) {
    const page = await browser.newPage({ viewport });
    const errors = [];
    page.on("pageerror", e => errors.push(String(e)));
    await page.goto("http://127.0.0.1:8765/", { waitUntil: "networkidle" });
    await page.waitForFunction(() => document.querySelectorAll("#calendar .event").length > 0);
    await page.screenshot({ path: `preview-evidence/calendar-${viewport.width}.png`, fullPage: true });
    assert.match(await page.title(), /2027/);
    assert.equal(await page.locator("#calendar .month").count(), 12);
    assert.equal(await page.locator("#calendar .event").count(), 220);
    assert.equal(await page.locator("#calendar .event").filter({ hasText: "Crook Log Antique & Collectors Fair" }).count(), 4);
    assert.equal(await page.locator("#calendar .event").filter({ hasText: "Hall Place Farmers' Market" }).count(), 2);
    const expectedHall = [
      "https://www.hallplace.org.uk/event/farmers-market-at-hall-place-13/2027-01-03/",
      "https://www.hallplace.org.uk/event/farmers-market-at-hall-place-13/2027-02-07/"
    ];
    const hall = page.locator("#calendar .event").filter({ hasText: "Hall Place Farmers' Market" });
    assert.deepEqual(await hall.locator("a").evaluateAll(links => links.map(a => a.href)), expectedHall);
    const crook = page.locator("#calendar .event").filter({ hasText: "Crook Log Antique & Collectors Fair" });
    assert.match(await crook.first().innerText(), /10:00–16:00/);
    for (const i of [1, 2, 3]) assert.doesNotMatch(await crook.nth(i).innerText(), /10:00–16:00/);
    assert.deepEqual(errors, []);
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth > innerWidth + 1);
    assert.equal(overflow, false, "page must not overflow horizontally");
    const result = { viewport, title: await page.title(), events: 220, crookLog: 4, hallPlace: 2, errors, overflow };
    report.push(result);
    console.log(JSON.stringify(result));
    await page.close();
  }
} finally {
  await writeFile("preview-evidence/report.json", JSON.stringify(report, null, 2) + "\n");
  await browser.close();
}
