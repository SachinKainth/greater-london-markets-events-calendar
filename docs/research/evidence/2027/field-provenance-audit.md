# Field provenance audit

The 799 comparison-blocking identity gaps are closed, but field decisions still require review. The frozen register has 328 production identities, 622 explicit occurrences (six fields each), and 161 normal rules (seven fields each), or 4,859 field slots.

Run `node scripts/audit-field-provenance.js summary` for counts by event, field and scope; use `json`, `csv`, or `gaps` for detailed records. Each slot preserves its existing decision status, decision IDs, selected values, claim IDs, exact original source/observation links where possible, original consultation metadata, and candidate atomic field leads. The join requires matching archive, source ID and observation pointer; a Markdown line reference or URL alone never invents a consultation date. Missing/unknown/held/mixed decisions remain distinct. Multiple values and conflicts remain visible.

Atomic field leads are event-and-field matches, NOT proof of applicability to a specific date or weekday; source conflict/difference leads are not automatically reconciled. Context-only and shared-context facts do not become individual event field claims. A selected value is historical, not necessarily correct or freshly verified. The generated report provides an actionable queue for subsequent field-level review, not a declaration of completion. No production or archive changes.

Issue #48 remains open.
