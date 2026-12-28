# Source-monitoring operator inspection (#739)

This tool is read-only. It does not initialize operational state, change a journal, release a lease, reconcile a notification, publish evidence, create a PR, send mail or authorize recovery. The annual cutover is not involved.

## One command for inspection

Use a clean, reviewed checkout and Node.js 24 with locked dependencies installed. Set these environment variables in the local shell (never commit them or paste secrets into chat):

- `SOURCE_MONITORING_OPERATOR_READ_TOKEN`: calendar repository-scoped Contents/Actions/Metadata read-only credential, distinct from private state credentials.
- `SOURCE_MONITORING_OPERATOR_TARGET`: explicitly `private-state` or the exact existing isolated drill branch `ops/source-monitoring-storage-drill-<run>-<attempt>`. The retired public `production` target is rejected before network access. Missing branches fail closed; no fallback.
- For `private-state` only, `SOURCE_MONITORING_OPERATOR_STATE_READ_TOKEN`: distinct private-state repository-scoped Contents/Metadata read-only credential; `SOURCE_MONITORING_PRIVATE_STATE_REPOSITORY_ID` and `SOURCE_MONITORING_PRIVATE_STATE_REQUEST_LIMIT`: independently reviewed numeric ID and bounded request limit (1–1000). No credential provisioning or readiness/activation is implied by inspection.
- `SOURCE_MONITORING_OPERATOR_REQUIRED_CHECKS_JSON`: independently reviewed required check names as a JSON array, needed only for proposal inspection modes.

Run `node scripts/evidence/inspect-source-monitoring.js status` first. The command prints a bounded JSON inspection report, including the target and number of GitHub reads. A failure prints a generic error and exits nonzero.

| Mode | Purpose |
| --- | --- |
| status | Inventory all seven operational journals and unresolved conditions. |
| worker | Verify the exact held worker attempt has stopped, then recheck journal identities. |
| interrupted | Inspect interrupted run outcomes against pending and canonical evidence. |
| pending-rebase | Inspect a stale pending buffer and construct a reviewable rebase plan. |
| abandoned | Inspect an abandoned publication against independently verified PR facts. |
| lost-submission | Inspect an existing PR whose submission checkpoint was lost. |

Replace `status` with one specific mode only when its prerequisites apply. The detailed publication/evidence modes may need many GitHub reads; do not run in a recurring loop. The hard ceiling is 3,500 GETs per invocation, not a claim that this many requests are currently affordable within the credential's rate limit. The isolated drill status uses 14 reads. The prospective private-state status fixture uses 29 GETs including identity and branch guards; real provider usage and headroom remain unverified. Private requests are limited to the exact private repository/branch/journal paths; calendar evidence/worker reads are separately scoped and cannot read old public journals. The combined ceiling remains 3,500 GETs, with an additional private storage cap at most 1,000 requests. No other provider or source website is contacted.

## Recovery boundary

Retain the sanitized report and independently review its evidence. A matching snapshot or plan digest is not authorization. Stop scheduled/manual monitoring, independently confirm worker termination and exclude other operators before any separately approved recovery. The inspection command does not perform recovery; use the separately approved command below only after review. Do not edit journal JSON manually or fabricate approval evidence. Review account-wide free-tier capacity and actual runtime behavior before enabling the pilot. No live activation or annual cutover changes.

## Explicit recovery command

Use `node scripts/evidence/recover-source-monitoring.js <mode> <local-approval-json-path>` only after the applicable review and actual suspension of scheduled/manual monitoring. Set `SOURCE_MONITORING_OPERATOR_APPLY=true` and `SOURCE_MONITORING_ENABLED=false` in the local shell, with the same explicit target and read-only token used for inspection, and a distinct write credential. For the isolated drill only, use `SOURCE_MONITORING_OPERATOR_WRITE_TOKEN`. For the private target, require `SOURCE_MONITORING_PRIVATE_STATE_READY=true` only after independent review, and separate `SOURCE_MONITORING_OPERATOR_STATE_WRITE_TOKEN`, `SOURCE_MONITORING_OPERATOR_STATE_READ_TOKEN` and calendar read token. Local flags are attestations, not remote proof that GitHub activation is disabled. Verify remote suspension and exclude all competing workers/operators independently. The core recovery independently verifies the exact completed worker attempt. Do not enable the pilot through this command.

The approval file is an operator-reviewed JSON envelope with exactly `schemaVersion: 1`, `mode`, `target`, and `approval`, plus numeric `stateRepositoryId` for the private target (must match the independently reviewed ID returned by inspection). A legacy public or drill approval cannot authorize private recovery. The inner object must contain the actual inspected `snapshotDigest`, independently retained `evidenceDigest` and `evidenceRef`, and `exclusiveRecoveryConfirmed: true`. Additional fields are required as below; do not invent digests or reuse a review for a changed snapshot. Keep the file local; do not commit it or include credentials.

| Recovery mode | Additional approval fields | Permitted writes |
| --- | --- | --- |
| pre-retrieval | none | runs, lease |
| interrupted | inspectionDigest | runs, lease |
| finished | inspectionDigest | lease |
| unstarted | none | lease |
| pending-rebase | planDigest | pending |
| abandoned | planDigest | publication |
| lost-submission | planDigest | publication |
| confirmed-receipt | mainCommit, reviewId | reviews |
| missing-receipt | mainCommit, reviewId, providerId | provider, reviews |

For interrupted and finished modes, use the interrupted inspection evidence digest. Proposal modes use the corresponding reviewed plan digest and the independently reviewed required check names. Receipt modes require the original notification configuration (SOURCE_MONITORING_RESEND_TOKEN, SOURCE_MONITORING_EMAIL_FROM, SOURCE_MONITORING_EMAIL_TO) to verify the existing request fingerprint, not to send email. Missing receipt additionally requires a distinct SOURCE_MONITORING_OPERATOR_RESEND_LOOKUP_TOKEN and positive independently reviewed provider evidence; at most one GET of the exact approved provider ID is permitted. An absent record never authorizes a resend.

Each invocation permits only GETs to the existing inspection allowlist and at most one PUT per permitted journal, against the exact target. Calendar evidence reads use the separate calendar read credential; private journal reads use the state-read credential, and the approved private PUT plus its identity/branch preflight use the state-write credential. The combined storage request cap and 14-request prewrite headroom check are conservative checks, not a reservation of external quota. No PR creation, source retrieval, email sends, force-push or automatic retries. The 3,500 GitHub read ceiling is a hard safety cap, not verified quota headroom; large canonical snapshots may hit it and remain blocked. Reinspect after any failure or uncertain write, including a partial write; obtain fresh approval before retrying. After a publication hold, a separate reviewed invocation is required for reconciliation. Do not assume a successful command releases a lease. Hosted rehearsal and account-wide zero-cost verification are still required.
