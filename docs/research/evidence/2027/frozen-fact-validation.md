# Frozen 2027 fact validation

This is a conservative, reproducible comparison of historical atomic facts to the immutable publication inventory. It is **not** a fresh verification, an automatic correction, or a complete claim-by-claim semantic audit.

Run from repository root:

```sh
node scripts/validate-frozen-facts.js
node scripts/validate-frozen-facts.js json > /tmp/frozen-facts.json
node scripts/validate-frozen-facts.js csv > /tmp/frozen-facts.csv
```

One row per atomic fact preserves ID, original source ID, consultation, archive, original subject links, value and scope. The report distinguishes:

- agreement: narrow matching date membership or numeric schedule fields; not proof of all dates, public access or source accuracy.
- prior-comparison: stored frozen target still matches.
- difference: exact comparable values differ; not automatically a production error.
- not-in-snapshot: a specified date or scoped time is absent from the comparable snapshot.
- manual-review: textual or qualified scopes, missing normal rule, catalogue defaults, and fields not represented by the comparator.
- unlinked / ambiguous-link: original observation has no unique production identity; never assign its first ID by inference.
- source-conflict / source-unresolved / non-visitor / metadata: retained, not silently accepted as current visitor facts.

Only exact ISO dates and narrowly scoped structured weekday hours or occurrence time overrides are automatically compared. No admission, address, public eligibility, recurring exclusions, seasonal bounds or catalogue default time claims are marked validated by this pass. A missing override is not evidence that the displayed calendar has no hours. All additional interpretation and fresh rechecks belong in subsequent work.

No production data or historical review files are modified.
