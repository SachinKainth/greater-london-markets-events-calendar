/** @jest-environment node */
import {readEvidenceDatabase} from "../scripts/evidence/database.js";
const db=readEvidenceDatabase(process.cwd());

test.each([
 {"reviewBatch":"02","batch":"collect-and-art-public-access-recheck","records":10,"statements":24},
 {"reviewBatch":"02","batch":"collect-future-icons-integration","records":18,"statements":36},
 {"reviewBatch":"02","batch":"community-cultural-festivals","records":16,"statements":68},
 {"reviewBatch":"02","batch":"february-source-rechecks","records":62,"statements":145},
 {"reviewBatch":"02","batch":"flea-winter-evidence","records":73,"statements":73},
 {"reviewBatch":"02","batch":"final-first-pass","records":19,"statements":56},
 {"reviewBatch":"02","batch":"food-drink-garden-shows","records":16,"statements":56},
 {"reviewBatch":"02","batch":"council-community-market-batch","records":19,"statements":68},
 {"reviewBatch":"02","batch":"farmers-market-operator-batch","records":9,"statements":51},
 {"reviewBatch":"03","batch":"january-local-markets-evidence","records":37,"statements":37},
 {"reviewBatch":"03","batch":"loanhood-parallel-rechecks","records":14,"statements":36},
 {"reviewBatch":"03","batch":"four-borough-street-market-batch","records":18,"statements":74},
 {"reviewBatch":"03","batch":"independent-market-batch","records":19,"statements":56},
 {"reviewBatch":"03","batch":"hobbies-motoring-wellbeing","records":20,"statements":49},
 {"reviewBatch":"03","batch":"imagine-public-installations","records":21,"statements":68},
 {"reviewBatch":"03","batch":"independent-spring-events","records":18,"statements":57},
 {"reviewBatch":"04","batch":"maltby-and-parallel-rechecks","records":29,"statements":83},
 {"reviewBatch":"04","batch":"market-and-fair-blocker-recheck","records":17,"statements":39},
 {"reviewBatch":"04","batch":"market-exceptions-and-specialisms","records":18,"statements":32},
 {"reviewBatch":"04","batch":"resolve-market-holds-one","records":18,"statements":39},
 {"reviewBatch":"04","batch":"resolve-market-holds-two","records":13,"statements":31},
 {"reviewBatch":"04","batch":"monthly-community-market-batch","records":28,"statements":72},
 {"reviewBatch":"04","batch":"monthly-market-batch","records":11,"statements":60},
 {"reviewBatch":"04","batch":"normal-schedule-pilot-evidence","records":45,"statements":45},
 {"reviewBatch":"04","batch":"normal-schedules-batch-two","records":25,"statements":116}
])("batch $reviewBatch $batch review covers all original records",({batch,records,statements})=>{const m=db.manifests.find(m=>m.archive.path.includes("2027-"+batch+"-"));const raw=m.claims.filter(c=>c.field.startsWith("unclassified"));const reviewed=db.historicalReviews.filter(r=>raw.some(c=>c.id===r.legacyClaimId));expect(raw).toHaveLength(records);expect(reviewed).toHaveLength(records);expect(reviewed.flatMap(r=>r.statements)).toHaveLength(statements);expect(reviewed.every(r=>r.statements.every(s=>s.disposition==="historical-statement-not-recertified"))).toBe(true);});

test.each([
 {"batch":"six-workstream-recheck-one","records":32,"statements":32},
 {"batch":"six-workstream-recheck-three","records":25,"statements":25},
 {"batch":"six-workstream-recheck-two","records":33,"statements":33},
 {"batch":"seven-sisters-holiday-recheck","records":31,"statements":31},
 {"batch":"six-workstream-recheck-five","records":32,"statements":32},
 {"batch":"six-workstream-recheck-four","records":36,"statements":36}
])("batch 05 $batch preserves all reviewed historical narratives and topics",({batch,records})=>{const m=db.manifests.find(m=>m.archive.path.includes("2027-"+batch+"-"));const raw=m.claims.filter(c=>c.field.startsWith("unclassified"));const reviewed=db.historicalReviews.filter(r=>raw.some(c=>c.id===r.legacyClaimId));expect(raw).toHaveLength(records);expect(reviewed).toHaveLength(records);for(const r of reviewed){const c=raw.find(c=>c.id===r.legacyClaimId);expect(r.statements).toHaveLength(1);expect(r.statements[0].historicalStatement).toBe(c.rawValue);expect(Array.isArray(r.statements[0].relatedFields)).toBe(true);expect(r.statements[0].disposition).toBe("historical-statement-not-recertified");}});
