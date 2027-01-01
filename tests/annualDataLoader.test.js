/** @jest-environment node */
import {execFileSync} from "node:child_process";
import {copyFileSync,mkdirSync,mkdtempSync,rmSync,writeFileSync} from "node:fs";
import {tmpdir} from "node:os";
import {join,resolve} from "node:path";
import process from "node:process";

test("native JSON loader supports future years without adapters and requires review data for normal schedules",()=>{
  const root=mkdtempSync(join(tmpdir(),"calendar-loader-"));
  try {
    mkdirSync(join(root,"js/data"),{recursive:true});
    copyFileSync(resolve("js/data/index.js"),join(root,"js/data/index.js"));
    writeFileSync(join(root,"package.json"),'{"type":"module"}');
    for(const year of [2028,2029,2030,2031,2032]){
      const folder=join(root,"data",String(year));
      mkdirSync(folder,{recursive:true});
      const calendar={year:year===2032?2033:year,individualEvents:[],monthlyEvents:[],weeklyEvents:[]};
      if([2029,2030,2031].includes(year)) calendar.normalSchedules=[{eventId:"fixture"}];
      writeFileSync(join(folder,"calendar.json"),JSON.stringify(calendar));
      if(year===2029) writeFileSync(join(folder,"holiday-review.json"),'["fixture"]');
      if(year===2031) writeFileSync(join(folder,"holiday-review.json"),'{broken');
    }
    execFileSync(process.execPath,["--input-type=module","-e",`
      import assert from "node:assert/strict";
      import {getCalendarData} from "./js/data/index.js";
      const dated=await getCalendarData(2028);
      assert.equal(dated.year,2028);
      assert.equal(Object.hasOwn(dated,"holidayReviewEventIds"),false);
      const recurring=await getCalendarData(2029);
      assert.deepEqual(recurring.holidayReviewEventIds,["fixture"]);
      for(const year of [2030,2031]){
        await assert.rejects(getCalendarData(year),/Unable to load annual calendar data.*holiday-review.json/);
      }
      await assert.rejects(getCalendarData(2032),/does not declare the expected year 2032/);
    `],{cwd:root,encoding:"utf8"});
  } finally {
    rmSync(root,{recursive:true,force:true});
  }
});
