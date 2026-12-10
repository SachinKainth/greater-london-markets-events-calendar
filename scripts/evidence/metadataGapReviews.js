import {readFileSync,readdirSync} from "node:fs";
import {join} from "node:path";
const directory="docs/research/evidence/metadata-audits";
const key=r=>JSON.stringify([r.path,r.pointer]);
const sameIds=(a,b)=>JSON.stringify([...a].sort())===JSON.stringify([...b].sort());
const historicalGaps=new Set(["historical-lookup-detail-not-recoverable-from-record","historical-candidate-id-only"]);
export function readGapReviews(root){
 return readdirSync(join(root,directory)).filter(n=>n.endsWith(".json")).sort().flatMap(n=>{
  const path=directory+"/"+n;
  const data=JSON.parse(readFileSync(join(root,path),"utf8"));
  return (data.reviews??[]).map((r,i)=>({...r,reviewRef:{path,pointer:"/reviews/"+i},reviewedOn:data.reviewedOn}));
 });
}
export function summarizeGapReviews(gaps,reviews){
 const byKey=new Map();
 for(const review of reviews){
  const k=key(review.original);
  const prior=byKey.get(k);
  if(prior&&(!review.supersedes||!prior.reviewRef||key(review.supersedes)!==key(prior.reviewRef)||!sameIds(prior.eventIds,review.eventIds)))throw Error("Duplicate original gap review without matching supersession "+k);
  if(!prior&&review.supersedes)throw Error("Superseded gap review not found "+k);
  byKey.set(k,review);
 }
 const reviewed=[],unreviewed=[],stale=[];
 for(const gap of gaps){
  const r=byKey.get(key(gap));
  if(!r){unreviewed.push(gap);continue;}
  byKey.delete(key(gap));
  if(!sameIds(gap.eventIds,r.eventIds)){stale.push({gap,review:r,reason:"event-identity-changed"});unreviewed.push(gap);continue;}
  reviewed.push({gap,review:r,historicalLookupIncomplete:historicalGaps.has(r.disposition)});
 }
 for(const review of byKey.values())stale.push({review,reason:"original-no-longer-in-raw-gap-list"});
 const byDisposition={};
 for(const x of reviewed)byDisposition[x.review.disposition]=(byDisposition[x.review.disposition]??0)+1;
 return {rawGaps:gaps.length,reviewed:reviewed.length,unreviewed:unreviewed.length,
  linkedOrDispositioned:reviewed.filter(x=>!x.historicalLookupIncomplete).length,
  historicalLookupIncomplete:reviewed.filter(x=>x.historicalLookupIncomplete).length,
  byDisposition,reviewedRecords:reviewed,unreviewedRecords:unreviewed,stale,
  note:"Review dispositions are documentation, not external recertification. Pinned historical references remain distinct from current live values. Raw source gaps remain visible."};
}
export function eventGapReviews(reviews,ids){
 const keys=new Set(ids);
 return reviews.filter(r=>r.eventIds.some(id=>keys.has(id)));
}
export function sourceGapReviews(reviews,source){
 const url=source.startsWith("source:")?source.slice(7):source;
 return reviews.filter(r=>r.recoveredBulkEvidence?.sourceUrl===url||r.recoveredBulkEvidence?.recordUrls?.includes(url)||r.recoveredBulkEvidence?.licence===url);
}
