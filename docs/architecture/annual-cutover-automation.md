# 2027 cutover automation — preparation and safeguards

Issue #38 is time-critical. Owner approved 1 January 2027 UK midnight, initial pinned postcode activation, verified dual-host release, automatic safe rollback and email for every terminal outcome. #652 owns future-year publication policy; no automatic 2028 decision.

## Planner tranche

`scripts/ci/cutoverPlan.js` is a read-only pure planner. The approved launch window is 00:00 UTC on 1 January 2027 until (exclusive) 00:00 UTC on 2 January; this 24-hour catch-up limit is a proposed operational default. Before the window, do nothing. After it, require explicit recovery approval. Partial/mismatched config, invalid clock, unapproved snapshot, missing target data or missing exact base SHA fail closed. A configured target is a no-op, not proof of a successful deployment. The plan only allows the year and postcode gate changes. It is not sufficient authorization to merge.

CI runs read-only simulations on real repository config/lock/data; normal data validation and full CI remain mandatory. No scheduled writer yet.

## Remaining orchestration prerequisites

- Repository metadata inspected 2026-12-12: `allow_auto_merge=false`, squash merge enabled, default branch main. Do not assume required checks, review requirements or non-bypass rules are configured. Audit branch rules and required check identities before enabling any unattended merge. No weakening of protections.
- Use a dedicated repository-scoped GitHub App installation token (preferred) or explicitly approved narrowly scoped alternative for creating/updating PRs and merging. GitHub's built-in token does not reliably trigger unattended PR CI and push deployment workflows. Official docs: https://docs.github.com/en/actions/concepts/security/github_token (consulted 2026-12-12). Never give the token to PR code, store in git or print it. Do not assume a credential exists.
- GitHub scheduled runs may be delayed, especially at the top of an hour: https://docs.github.com/en/actions/how-tos/troubleshoot-workflows (consulted 2026-12-12). Add bounded catch-up and an independent missed-run watchdog. Midnight is the target start, not guaranteed live completion.
- Establish a durable run ledger/identity (including failed/rolled-back terminal states so catch-up does not relaunch), serialize activation/rollback, capture exact known-good main configuration and both actual deployed identities, verify safe narrow diff and exact head/base, avoid duplicate PRs, require complete CI and approved preview. Never use a stale head or force-push main.
- Exact production verifier and chained privacy audit must pass, both hosts; no interpreting skipped/missing workflows as success. On failure after bounded grace, restore only cutover configuration through reviewed protected revert path, verify both hosts again, escalate if recovery blocked. No unsafe automatic reattempt after rollback.
- Configure an email provider and recipient via approved secret/settings mechanism; no address or provider guessed. Verify delivery and independent alerts for workflow failure/missed schedule. Test all injected failure paths before arming.
- Manual screen-reader verification remains #31. Record evidence, including the enabled hosted verification, at release; do not mark current disabled production as proof of enabled release.

No live calendar year or postcode configuration changed by this tranche.
