# Feature release register

Initial inventory, 1 January 2027. This is a read-only release checklist, not an activation mechanism. A merged change is not proof of deployment or visitor availability. Unknowns must remain explicit.

| Feature / owner | Implementation | Release / activation | Gate and next action |
| --- | --- | --- | --- |
| 2027 calendar (#38, #1103) | Merged | Both hosts verified at 09:29 UTC according to #1109 | 2027 is a published calendar; runtime London-date default verified on both hosts at `3bf7053`; no annual activation gate (#759) |
| Postcode radius (#31, #803) | Merged | Enabled on both hosts at `3bf7053`; pinned approved release | `config/postcode.config.js`: POSTCODE_RELEASE.enabled=true; verify both hosts and privacy checks after changes |
| Subscription feed (#744, #951, #991) | Feed generator implemented | Endpoint and client compatibility not independently verified in this inventory; visitor link outstanding | Verify canonical calendar.ics, test client subscriptions, add accessible link; coordinate multi-year scope |
| Source monitoring (#739, #989, #1083) | Partial implementation, offline controller merged | Parked, unarmed | Source clearance and cost/safety acceptance outstanding; no activation until reprioritized |
| Multi-year calendar (#652, #759) | Runtime London-date selection and year navigation merged (#1111) | 2026 archive and 2027 current verified on both hosts; future-year publication supported, no future calendar yet published | Date-boundary tests and hosted verification passed; add future calendars through ordinary reviewed content updates |
| Annual cutover (#1109) | Retired by #1111 and #1112: dedicated workflows, scripts, tests and ACTIVE_YEAR removed | Retired; 2 Workers, 4 Healthchecks checks, 4 repository secrets, 4 variables, dedicated GitHub App access and rehearsal-only ruleset removed | Preserve historical evidence and normal protected CI/rollback; no annual activation or replacement controller |

## Retirement and deployment evidence — 1 January 2027

- Exact served revision: [3bf7053158197a877af828f31fba052e0f369ffd](https://github.com/SachinKainth/greater-london-markets-events-calendar/commit/3bf7053158197a877af828f31fba052e0f369ffd). [Normal CI and deployment](https://github.com/SachinKainth/greater-london-markets-events-calendar/actions/runs/53153198232) and [hosted verification](https://github.com/SachinKainth/greater-london-markets-events-calendar/actions/runs/53153198167) passed, including postcode gate on desktop and mobile. Direct browser checks confirmed both hosts offer 2027 by default and 2026 archive, with 12 months and 24,999/141 occurrences respectively; the Pages cache-related transient was rechecked after expiry.
- [Retirement evidence and owner-approved resource removal](https://github.com/SachinKainth/greater-london-markets-events-calendar/issues/1109#issuecomment-8284377628). Retain the historical rehearsal branch, state/evidence repositories and audit records. Main protection and source-monitoring controls remain unchanged.

## Maintenance

Update this register in the PR that changes a release gate or feature status. Link exact commit and hosted verification evidence when claiming release. For external settings record dated evidence or unknown; never infer activation from CI. Each temporary flag should have an owner issue and removal condition. Roll back ordinary releases using the reviewed previous known-good configuration/artifact; never rearm the retired annual workflow.

This initial inventory is not exhaustive: open branches, workflow inventory, external settings and automatic reconciliation remain outstanding under #993. Prefer a small deterministic CI check over new scheduled infrastructure. No new services or recurring costs.
