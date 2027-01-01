// Shared claim classification and source-reference shape for the two provenance gates.
// These are deliberately not the stricter semantic dataset validators.
export const metadataFields=Object.freeze(["borough","boroughs","coordinates","admission"]);
export const metadataValue=(record,field)=>field==="admission"?record?.admission:record?.geography?.[field];
export const isVerifiedMetadata=(value,field)=>field==="admission"?value?.evidence?.verification==="verified"&&["free","paid"].includes(value.status):field==="boroughs"?Array.isArray(value)&&value.some(b=>b?.verification==="verified"):value?.verification==="verified";
export const hasDatedMetadataSource=source=>typeof source?.url==="string"&&/^https?:\/\/[^\s]+$/.test(source.url)&&/^\d{4}-\d{2}-\d{2}$/.test(source.reviewedOn??"");
