import { chromium } from "playwright";
import assert from "node:assert/strict";
import { mkdir, writeFile, readFile, mkdtemp } from "node:fs/promises";
import { execFileSync, spawn } from "node:child_process";
import { tmpdir } from "node:os";
import { join } from "node:path";

const batches = [
  { pr: 61, sha: "6ff914060ffc2e795591cafa0edd75acaf2ea0a1", total: 220, judys: 0, specialists: 0 },
  { pr: 62, sha: "684bf814f29123492b39a63ef988c9ebfc6bd6e5", total: 235, judys: 15, specialists: 0 },
  { pr: 63, sha: "0a712ab1d382af93d920d10f9924b6f60b02aded", total: 262, judys: 15, specialists: 27 }
];
const report = [];
await mkdir("preview-evidence", { recursive: true });
const browser = await chromium.launch({ headless: true });
try {
  for (const batch of batches) {
    const dir = await mkdtemp(join(tmpdir(), "calendar-preview-"));
    execFileSync("git", ["worktree", "add", "--detach", dir, batch.sha]);
    const config = join(dir,"config/calendar.config.js");
    const original = await readFile(config,"utf8");
    assert.match(original,/ACTIVE_YEAR = 2026/);
    await writeFile(config,original.replace("ACTIVE_YEAR = 2026","ACTIVE_YEAR = 2027"));
    const port = 8765 + batch.pr - 61;
    const server = spawn("python3",["-m","http.server",String(port),"--bind","127.0.0.1"],{cwd:dir,stdio:"ignore"});
    try {
      for(let i=0;i<40;i++) {
        try { if((await fetch("http://127.0.0.1:"+port)).ok) break; } catch { /* startup */ }
        await new Promise(resolve=>setTimeout(resolve,250));
      }
      for(const viewport of [{width:1440,height:1000},{width:390,height:844}]) {
        const page = await browser.newPage({viewport});
        const errors = [];
        page.on("pageerror", e=>errors.push(String(e)));
        page.on("console", m=>{if(m.type()==="error" && !m.text().includes("favicon")) errors.push(m.text());});
        await page.goto("http://127.0.0.1:"+port,{waitUntil:"networkidle"});
        await page.waitForFunction(()=>document.querySelectorAll("#calendar .event").length>0);
        await page.screenshot({path:"preview-evidence/pr-"+batch.pr+"-"+viewport.width+".png",fullPage:true});
        assert.match(await page.title(),/2027/);
        assert.equal(await page.locator("#calendar .month").count(),12);
        assert.equal(await page.locator("#calendar .event").count(),batch.total);
        assert.equal(await page.locator("#monthNav a").count(),12);
        const events=page.locator("#calendar .event");
        const crook=events.filter({hasText:"Crook Log Antique & Collectors Fair"});
        const hall=events.filter({hasText:"Hall Place Farmers' Market"});
        assert.equal(await crook.count(),4);
        assert.equal(await hall.count(),2);
        assert.equal(await events.filter({hasText:"Judy's"}).count(),batch.judys);
        let specialistCount=0;
        for(const name of ["Ealing Record Fair","London Coin & Banknote Fair","London Comic Mart & London Pop & Collectibles Market","Age Exchange Monthly Book Sale","VIP Record Fair Russell Square"]) specialistCount+=await events.filter({hasText:name}).count();
        assert.equal(specialistCount,batch.specialists);
        assert.deepEqual(await hall.locator("a").evaluateAll(links=>links.map(a=>a.href)),[
          "https://www.hallplace.org.uk/event/farmers-market-at-hall-place-13/2027-01-03/",
          "https://www.hallplace.org.uk/event/farmers-market-at-hall-place-13/2027-02-07/"
        ]);
        assert.match(await crook.first().innerText(),/10:00–16:00/);
        for(const i of [1,2,3]) assert.doesNotMatch(await crook.nth(i).innerText(),/10:00–16:00/);
        assert.deepEqual(errors,[]);
        const overflow=await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1);
        assert.equal(overflow,false,"horizontal page overflow");
        const clipped=await events.evaluateAll(nodes=>nodes.filter(n=>n.scrollWidth>n.clientWidth+1).length);
        assert.equal(clipped,0,"event text overflow");
        await page.locator("#monthNav a").nth(1).click();
        assert.match(page.url(),/#month1$/);
        const result={pr:batch.pr,sha:batch.sha,viewport,title:await page.title(),events:batch.total,errors,overflow,clipped};
        report.push(result);
        console.log(JSON.stringify(result));
        await page.close();
      }
    } finally {
      server.kill();
      execFileSync("git",["worktree","remove","--force",dir]);
    }
  }
} finally {
  await writeFile("preview-evidence/report.json",JSON.stringify(report,null,2)+"\n");
  await browser.close();
}
