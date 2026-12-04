/** @jest-environment node */
import { readFileSync } from "node:fs";
import { readEvidenceDatabase, eventHistory, exportEvidence, databaseSummary } from "../scripts/evidence/database.js";
const db=readEvidenceDatabase(process.cwd());
const archive=new Set(db.archiveIndex.archives.map(a=>a.path));
const get=ref=>ref.pointer.split("/").slice(1).reduce((v,k)=>v?.[k.replace(/~1/g,"/").replace(/~0/g,"~")],JSON.parse(readFileSync(ref.path,"utf8")));
const held=db.inventory.candidates.filter(c=>c.recordedDisposition==="Held");
test("all held candidates retain field claims, explicit hold and next review without creating calendar dates",()=>{
  expect(db.heldCandidates.map(r=>r.candidateKey).sort()).toEqual(held.map(c=>c.key).sort());
  expect(db.heldCandidates).toHaveLength(19);
  const ids=new Set();
  for(const r of db.heldCandidates){
    const c=held.find(c=>c.key===r.candidateKey);
    expect(r.productionIds).toEqual(c.productionIds);
    expect(r.productionIds).toEqual([]);
    expect(r.decision.status).toBe("held");
    expect(r.decision.review).toEqual(c.review);
    expect(r.decision.selectedValue).toBeNull();
    expect(r.decision.decisionDate).toBeNull();
    expect(r.decision.claimIds).toEqual(r.claims.map(x=>x.id));
    expect(r.claims.length).toBeGreaterThan(0);
    for(const o of r.observations){
      expect(archive.has(o.path)).toBe(true);
      const raw=get(o);
      expect(raw).toBeDefined();
      expect(o.sourceId).toBe("source:"+raw.url);
      expect(ids.has(o.id)).toBe(false);ids.add(o.id);
    }
    for(const x of r.claims){
      expect(ids.has(x.id)).toBe(false);ids.add(x.id);
      expect(x.scope.year).toBe(2027);
      expect(x.observationIds.length).toBeGreaterThan(0);
      expect(x.observationIds.every(id=>r.observations.some(o=>o.id===id))).toBe(true);
      expect(x.verificationState).toBe("curated-historical-not-fresh");
    }
    for(const e of r.decision.editorialRefs){
      expect(archive.has(e.path)).toBe(true);
      expect(get(e)).toBeDefined();
    }
    expect(eventHistory(db,r.candidateKey).heldCandidate).toEqual(r);
  }
  expect(exportEvidence(db,"held-candidates")).toEqual(db.heldCandidates);
  expect(databaseSummary(db).heldCandidateDecisions).toBe(19);
});
test("programme, conference, booking dates, wrong venue anchors and scope holds remain distinct",()=>{
  const claim=(key,field,relation)=>db.heldCandidates.find(r=>r.candidateKey===key).claims.find(c=>c.field===field&&(!relation||c.relation===relation));
  expect(claim("peckham-carboot","firstDate","contradicts").normalizedValue).toBe("2027-02-21");
  expect(claim("bfi-flare","programmeYear","contradicts").normalizedValue).toBe(2026);
  expect(claim("bfi-flare","programmeLaunch").scope.kind).toBe("announcement");
  expect(claim("hali-london","fairDates").normalizedValue).toEqual({from:"2027-10-21",through:"2027-10-24"});
  expect(claim("hali-london","conferenceDates").scope.kind).toBe("conference");
  expect(claim("nest-burns-ceilidh","availableShows","qualifies").normalizedValue).toHaveLength(2);
  expect(claim("nest-burns-family-ceilidh","admission").normalizedValue).toBeNull();
});

 test("all 114 held candidate field slots have explicit historical dispositions without publication",()=>{
  const fields=["dates","hours","venue","borough","publicEligibility","admission"];
  const aliases=["dates","programmeDates","fairDates","firstDate","returnWindow","seasonBounds","recurrence"];
  const added=db.heldCandidates.flatMap(r=>r.claims.filter(c=>c.id.endsWith(":v2")));
  expect(added).toHaveLength(63);
  expect(added.filter(c=>c.relation==="does-not-establish"&&c.normalizedValue===null)).toHaveLength(58);
  expect(added.filter(c=>c.relation==="qualifies"&&c.normalizedValue!==null)).toHaveLength(5);
  for(const r of db.heldCandidates){
   for(const field of fields)expect(r.claims.some(c=>(field==="dates"?aliases:[field]).includes(c.field))).toBe(true);
   expect(r.productionIds).toEqual([]);expect(r.decision.status).toBe("held");
   expect(r.decision.review).toBeTruthy();
  }
 });
