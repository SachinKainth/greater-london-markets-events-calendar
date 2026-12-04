# Effective-subject frozen schedule comparison

This additive view joins the original frozen fact comparison to the reviewed fact-level identity crosswalk (#249). It preserves original subject IDs, historical dispositions, source, consultation and archive pointers alongside effective identities and original comparison outcomes. It does not overwrite the original comparator, baseline, archived claims, production calendar or publication decisions.

Run from the repository root:

```sh
node scripts/validate-effective-facts.js
node scripts/validate-effective-facts.js json > /tmp/effective-facts.json
node scripts/validate-effective-facts.js csv > /tmp/effective-facts.csv
```

Only explicit fact-level production mappings can unlock previously unlinked comparisons. The same conservative date, recurrence and hours checks apply. Conflicts, unresolved source facts, metadata and non-visitor facts keep their original classifications. Held candidates are not compared against production. Stored comparisons against another identity require manual review. Reviewed shared-context facts leave the identity queue but are not compared to individual production events. Their original multi-event links and context kind remain visible. Unassigned and unreviewed ambiguous identities remain queued; a match is not fresh verification, proof of public eligibility or full-field validation.

The summary includes transition counts and the remaining comparison-blocking attribution queue. Continue reviewing remaining identities and discrepancies before #48 is complete. No hosted preview or active-year change.
