# 2027 cutover automation — preparation and safeguards

> **Historical record — retired.** The 2027 one-off cutover is superseded by runtime London-date calendar selection (#1111). Do not execute these procedures, recreate their workflows, or rearm the dedicated watchdog. See #1109 for retirement and retained evidence.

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

## Protected merge readiness — 2026-12-12

Owner enabled auto-merge and configured temporary repository-scoped ADMIN_TOKEN. Read-only audit #658, run 48981186983, artifact 16619568021, ZIP SHA256 9e59f23483e87e832ef31c17984e7d0d05fbc1e85d8ec7093c18a00acb66b352 confirmed repository ruleset 28251953, active default-branch target, deletion/non-fast-forward protections, zero bypass actors; classic protection 404; auto-merge and squash true.

#659 merged as 89b673519c34d3023aa6e3710f1d2203b072c032. One-time mutation run 48982146883, job 150657251844, artifact 16620590764, GitHub-reported ZIP SHA256 24c39bbc227e5603c4da2590917866a27fbe7303f11b4eb82350fecac23bb8c2, status success, changed true, effectiveOnMain true. Required checks build-test-lint and annual-metadata-provenance now enforced, bound to verified GitHub Actions integration 15368, strict up-to-date policy true, existing deletion/non_fast_forward preserved, bypass count zero. Retire one-time write workflow and script; historical source retained in #659. Conditional browser and cutover planner checks are not universally required; cutover-specific orchestration must independently require their exact successful results before merging. No automation identity or email configured yet. ADMIN_TOKEN remains temporary and must be revoked after administrative tasks; never use it for unattended cutover.

## Ledger integrity and storage rehearsal (#676)

The release ledger is persisted outside main on the dedicated state branch. Before any read or write is accepted, the storage adapter verifies the Git blob SHA, bounded JSON content, and complete replay of allowlisted state transitions. Production storage requires baseline artifact identities and exact candidate heads. Replay detects inconsistent state but is not a cryptographic signature against a privileged writer rewriting coherent history.

The ordinary CI coverage report includes the ledger, replay validator, store and controller. Ledger, replay validator, store and controller must each meet 100% statements, branches, functions and lines. CI run 48993933111 measured 100% for all four files with 231 suites and 1,452 tests passing; these thresholds protect against regression, not a guarantee of correct live orchestration.

The trusted-main **Annual cutover storage integration drill** (`.github/workflows/cutover-storage-drill.yml`) runs on relevant main changes or manual dispatch. It uses a repository-scoped workflow token with contents write permission and a unique orphan branch `ops/cutover-storage-drill-<run-id>-<attempt>` containing synthetic state only. It never initializes the production ledger or changes calendar configuration. It verifies initial read, compare-and-swap, stale identity rejection, a deliberately lost successful PUT response, restart readback and cleanup of its own branch after ancestry verification. Its sanitized report is retained as the `cutover-storage-drill` artifact. A failed drill may leave its uniquely named orphan branch for diagnosis; inspect its exact identity and contents before cleanup. Never delete or reset the production state branch. The drill is not a substitute for a dedicated App credential test or end-to-end release rehearsal.
