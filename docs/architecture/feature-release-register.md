# Feature release register

Initial inventory, 1 January 2027. This is a read-only release checklist, not an activation mechanism. A merged change is not proof of deployment or visitor availability. Unknowns must remain explicit.

| Feature / owner | Implementation | Release / activation | Gate and next action |
| --- | --- | --- | --- |
| 2027 calendar (#38, #1103) | Merged | Both hosts verified at 09:29 UTC according to #1109 | 2027 is a published calendar; runtime year selection under #759 (hosted verification pending) |
| Postcode radius (#31, #803) | Merged | Enabled on main; pinned approved release | `config/postcode.config.js`: POSTCODE_RELEASE.enabled=true; verify both hosts and privacy checks after changes |
| Subscription feed (#744, #951, #991) | Feed generator implemented | Endpoint and client compatibility not independently verified in this inventory; visitor link outstanding | Verify canonical calendar.ics, test client subscriptions, add accessible link; coordinate multi-year scope |
| Source monitoring (#739, #989, #1083) | Partial implementation, offline controller merged | Parked, unarmed | Source clearance and cost/safety acceptance outstanding; no activation until reprioritized |
| Multi-year calendar (#652, #759) | Runtime year selection and year links implemented | Pending build and hosted verification | Verify both hosts and date-boundary/navigation tests; add future calendars through reviewed content updates |
| Annual cutover (#1109) | Dedicated repository workflows, scripts, tests and ACTIVE_YEAR removed in #1109 cleanup | No activation workflow; dedicated external resources still to reconcile | Preserve history and shared CI/rollback; verify external resource retirement under #1109 |

## Maintenance

Update this register in the PR that changes a release gate or feature status. Link exact commit and hosted verification evidence when claiming release. For external settings record dated evidence or unknown; never infer activation from CI. Each temporary flag should have an owner issue and removal condition. Roll back ordinary releases using the reviewed previous known-good configuration/artifact; never rearm the retired annual workflow.

This initial inventory is not exhaustive: open branches, workflow inventory, external settings and automatic reconciliation remain outstanding under #993. Prefer a small deterministic CI check over new scheduled infrastructure. No new services or recurring costs.
