# Source registry and observation roles

The generated registry unifies exact URL identities without stripping query strings, and retains separately structured observations, curated claim references, held-candidate references and all indexed Markdown URL occurrences. Markdown links are not promoted to observations. Original consultation precision, retrieval outcomes and missing metadata remain visible. Manual source-role review covers 36 archived observations across Acton and parallel rechecks and Brixton/programme triggers; roles are scoped to the particular archived topic, not a blanket authority decision. No source was freshly retrieved. Further manual role and authority review is outstanding.

Run `node scripts/evidence/sourceRegistryReport.js` or `--csv sources`, `--csv observations`, `--csv markdown-leads`, `--csv source-gaps`.

## Completed historical role-review milestone (4 December 2026)

All 932 structured historical observations now have individually reviewed roles, as asserted by `tests/sourceRegistry2027.test.js`. The original 36-observation statement above describes the initial pilot only. This does not establish that every URL-only lead has been consulted, or that every historical outcome or consultation timestamp is independently corroborated. Preserve missing metadata and review material claim gaps rather than inventing it.

For the current cross-workstream counts and mutually exclusive field-slot review priorities, run `node scripts/evidence/closeoutReport.js`; use `node scripts/evidence/closeoutReport.js csv` for the queue. CI emits the exact summary as `EVIDENCE_CLOSEOUT_CHECKPOINT`. Priority is a triage aid, not a factual verification decision or an estimate of research effort.
