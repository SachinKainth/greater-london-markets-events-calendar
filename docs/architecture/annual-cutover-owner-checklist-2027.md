# Owner setup checklist — 2027 cutover (issue #38)

**Keep CUTOVER_ARMED absent until the final approval gate.** The following is an actionable sequence, not confirmation that any credentials, provider or monitoring service have been configured. Start with the App; later steps depend on live evidence from it.

## 1. Dedicated GitHub App

- [ ] Open GitHub Settings → Developer settings → GitHub Apps. Create a dedicated private App; disable webhook delivery if unused. Repository permissions: Contents read/write, Pull requests read/write, Actions read/write, Checks read, Metadata read. No administration or bypass access.
- [ ] Install on only SachinKainth/greater-london-markets-events-calendar. Generate private key. In this repository's Settings → Secrets and variables → Actions, add variable CUTOVER_APP_CLIENT_ID and secret CUTOVER_APP_PRIVATE_KEY. Do not paste the private key into chat or commit it.
- [ ] Determine the numeric bot user ID (not the App ID); set CUTOVER_APP_ACTOR_ID. Confirm against the actual authenticated workflow actor during the rehearsal.
- [ ] Run Annual cutover GitHub App preflight, then Annual cutover dedicated App rehearsal after #696 merges. Record exact run and artifact evidence. If a check fails, investigate before continuing.

## 2. Protected isolated merge rehearsal

- [ ] Approve an isolated protected target and verify that no deployment integration can publish from it. Follow annual-cutover-protected-merge-rehearsal.md; do not merge a synthetic test into production main.
- [ ] Exercise real App PR creation, required-check rejection, squash merge after checks, stale head rejection and lost-response readback. Document the protection policy and any difference from production.

## 3. Email and independent monitoring

- [ ] Choose delivery provider/gateway and independent watchdog host. Gateway must implement documented persistent idempotency-key contract; provider acceptance does not establish inbox delivery.
- [ ] Configure variable CUTOVER_EMAIL_ENDPOINT and secrets CUTOVER_EMAIL_TOKEN, CUTOVER_EMAIL_RECIPIENT. Never disclose credentials or email recipient in public repository logs.
- [ ] Confirm real inbox delivery, repeat identical idempotency key and verify no duplicate, simulate failure and lost acknowledgement.
- [ ] Provision independent read-only GitHub access and watchdog schedule, outside GitHub Actions. Confirm independent alert delivery when the primary sender, controller or GitHub scheduling fails. Do not give watchdog write privileges.

## 4. State and final readiness

- [ ] After #695/#696 merge and successful owner-reviewed rehearsal, run Annual cutover state initialization on main with exact confirmation initialize-calendar-2027. Verify canonical revision zero; if branch already exists, inspect instead of resetting.
- [ ] Record live baseline, candidate preview, immutable postcode lock, required-check identities, deployment/evidence, notification and watchdog results; confirm all outstanding audit gaps closed. Verify current 2026 configuration, no unrelated concurrent main mutation, and manual recovery instructions.
- [ ] Only after explicit approval, set CUTOVER_ARMED to calendar-2027. Keep approved activation window and bounded catch-up intact. Remove arming after the release/recovery is complete.

No personal credentials are required in chat. The owner chooses providers, hosts, rehearsal target and final arming; these are not assumed. This checklist supplements annual-cutover-2027-runbook.md and the acceptance audit. 
