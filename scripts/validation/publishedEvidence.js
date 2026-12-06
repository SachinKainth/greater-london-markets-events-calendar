// Additional structural checks for the current published evidence store.
// Do not retroactively impose modern metadata on incomplete archive records.
import {validDate,validUrl} from "./primitives.js";
const statuses=["supported","disputed","not-established","editorial-classification"];
const text=v=>typeof v==="string"&&v.trim().length>0;

export function validatePublishedObservation(o) {
  if(!o || typeof o!=="object") return "observation object";
  if(!validUrl(o.url)) return "URL";
  if(o.sourceId!=="source:"+o.url) return "source ID";
  if(!validDate(o.consultedOn)) return "consultation date";
  for(const field of ["publicationDate","sourceLastUpdated"]) {
    if(o[field]!==undefined && o[field]!==null && !validDate(o[field])) return field;
    if(o[field] && o[field]>o.consultedOn) return field+" after consultation";
  }
  if(!text(o.id)||!text(o.publisher)||!text(o.role)||!text(o.locator)||!text(o.facts)||!text(o.outcome)) return "required metadata";
  if(o.timePrecision!=="date") return "time precision";
  return null;
}
export function validateReviewMetadata(c,observations) {
  if(c.reviewedOn!==undefined && !validDate(c.reviewedOn)) return "review date";
  if(c.nextReviewTrigger!==undefined && !text(c.nextReviewTrigger)) return "review trigger";
  if(c.reviewHistory===undefined) return null;
  if(!Array.isArray(c.reviewHistory)) return "review history";
  for(const h of c.reviewHistory) {
    if(!h || !validDate(h.reviewedOn) || !statuses.includes(h.status) ||
      !text(h.rationale) || !Array.isArray(h.observationIds) || !h.observationIds.length ||
      !h.observationIds.every(id=>observations.has(id)) ||
      (c.reviewedOn && h.reviewedOn>c.reviewedOn)) return "historical review";
  }
  return null;
}
