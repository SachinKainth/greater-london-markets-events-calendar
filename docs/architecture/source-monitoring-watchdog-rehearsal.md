# Isolated source-monitoring watchdog runtime rehearsal (#739)

The dedicated `scripts/evidence/source-monitoring-watchdog-sandbox.wrangler.jsonc` targets `calendar-source-monitoring-watchdog-sandbox`, not the live calendar, live monitoring watchdog or annual cutover watchdog. It is scheduled-only, disabled by default, and has no public routes, assets or persistent bindings.

The Worker exercises the actual independent watchdog composition, shared journal validators, scheduled-workflow reader, policy and health signal adapter. All GitHub responses are synthetic and served in memory; the only external calls are to two dedicated sandbox Healthchecks checks. Never supply a real GitHub token, production check URLs or cutover credentials.

## Runtime scenarios

| Scenario | Expected health | Expected heartbeat |
| --- | --- | --- |
| healthy | UP | UP |
| loaded | UP | UP |
| missed | DOWN | UP |
| cancelled | DOWN | UP |
| invalid-journal | DOWN | UP |
| stalled | DOWN | UP |
| signal-unavailable | No signal | No signal; invocation fails |

Loaded uses 1,000 synthetic request reservations and 730 finished-run histories. These are illustrative stress fixtures, not a full year of genuine matched source activity and not a maximum-capacity proof. CPU measurements include synthetic fixture construction and hashing; they do not establish production network performance.

## Before running

Review the exact merged main commit, account-wide free-tier headroom and dedicated Worker target. The credential-free **Source monitoring watchdog bundle preflight** GitHub Actions workflow (`.github/workflows/source-monitoring-watchdog-bundle.yml`) runs on relevant PRs and main changes, or manually from main. It verifies both exact disabled configurations (including names, entrypoints, compatibility flags, private scheduling, and the absence of additional bindings), then runs pinned Wrangler 4.173.1 with `deploy --dry-run --config` and separate temporary output directories. It retains a 14-day JSON report with the exact commit, Wrangler version and nonempty bundle-module byte counts; no Cloudflare or Healthchecks secrets are provided and no Worker is deployed. See [Wrangler bundling documentation](https://developers.cloudflare.com/workers/wrangler/bundling/).

Use the successful main-run evidence and inspect any compatibility warnings before proceeding. This preflight proves bundling only: it does not execute the Worker, measure hosted CPU, establish actual resource use, or authorize deployment. If either bundle or configuration gate fails, stop and fix it rather than adding credentials or changing account limits.

## First hosted stage: CPU-only, without provider credentials

After a successful dry run at the exact merged revision, perform a separately approved, temporary rehearsal using the existing sandbox Worker name and configuration only. Verify the Workers Free plan, available Worker and Cron slots and measured account-wide request/log headroom immediately before any deployment. Never deploy over an existing Worker, attach routes, enable previews, add paid bindings or supply real GitHub/Healthchecks secrets. Leave the committed configuration disabled.

The CPU-only mode must be explicitly selected with `SOURCE_MONITORING_SANDBOX_CPU_ONLY=true`, `SOURCE_MONITORING_SANDBOX_ENABLED=true` and `SOURCE_MONITORING_SANDBOX_CPU_START_UTC` set to a future quarter-hour-aligned canonical UTC ISO timestamp (for example, ending in `T20:00:00.000Z`). Set the timestamp far enough ahead for deployment and trigger propagation. The four 15-minute slots are healthy, loaded, healthy, loaded; scenario selection is automatic. The actual watchdog composition runs against synthetic GitHub responses and in-memory Healthchecks acknowledgements only: two mock signal posts per successful tick, zero external requests. Real provider secrets cause the rehearsal to fail closed. Malformed or late invocations cannot perform the sample work; before start and at/after the one-hour expiry the Worker returns disabled. Duplicate deliveries within a valid slot are not excluded, but have no external side effects; identify samples by scheduled time and version.

Collect the four expected invocation records, including the scheduled time, scenario/result console record, Worker version, provider-reported CPU/wall time, and outcome. Correlate the console and invocation logs using the same request ID. [Workers Logs](https://developers.cloudflare.com/workers/observability/logs/workers-logs/) rounds durations down to whole milliseconds; do not treat a displayed 10 ms as passing a 10 ms limit. Require all four expected successful samples and headroom below the free-plan limit (target no more than 8 ms reported per sample); missing or over-limit evidence blocks rollout. The loaded fixture is a stress sample, not a maximum-history proof. Expiry stops sample execution, not the Cron Trigger: remove the temporary sandbox Worker/trigger after retaining evidence, or disable its trigger while awaiting review. No real signal delivery, source requests, production state, or cutover resources are involved.

### Manual deployment and automatic Cron stop

The **Source monitoring CPU rehearsal (temporary sandbox)** workflow (`.github/workflows/source-monitoring-cpu-rehearsal.yml`) accepts only an owner-dispatched run from the exact reviewed main SHA. For `operation=run`, set `reviewed_sha` to the current reviewed commit, confirm the current Workers Free plan and account-wide quota/log headroom in the dashboard, then set `approve_sandbox=true`; leave `expected_version` blank. The GitHub job uses the existing Cloudflare deployment token only in control steps, never gives it to the Worker, and installs/bundles the pinned Wrangler version with no credentials before deploying. The exact disabled committed config is checked, a fresh complete small-account inventory must show the target absent and a Cron slot available, and a temporary generated config sets only the CPU mode/window variables (no new bindings). This intentionally fails closed if inventory is incomplete or plan/headroom cannot be attested; it is not proof of account-wide billing entitlement from a restricted token.

After the initial bundle dry run the control runs a **credential-free offline `wrangler --version` probe** with the same restricted subprocess environment and pinned npm arguments used by deployment. It refuses to deploy unless the exact version is confirmed; a failed probe requires no Cron stop because no upload has been attempted. A nonzero deploy exit or unconfirmed structured output produces only a fixed failure category and bounded exit code in the sanitized artifact/log (cache, subprocess, authentication/permission, network, quota, configuration, or unclassified). Raw stdout, stderr, and provider responses are never retained. A failed deployment attempt without a version still requires manual account inspection; do not infer absence, retry blindly, or broaden token permissions merely from a generic result.

The job records the Wrangler deployment version, checks the active 100% version, disabled public/preview URLs and exact sandbox Cron schedule, retains a sanitized deployment artifact, waits until the one-hour sample window expires (with no credentials in the wait step), then clears and verifies only that version's Cron Trigger. It does **not** delete the Worker or read hosted CPU logs; the inactive Worker is preserved for log inspection. The automatic stop is best effort on workflow interruption: if canceled, check its actual state. For recovery, dispatch `operation=stop` from the exact reviewed main with explicit approval and `expected_version` equal to the recorded sandbox UUID. It refuses changed identity or unexpected schedules, and reports already stopped only after identity verification. If a partial deployment has no confirmed version record, inspect the isolated Worker manually before taking any action. No paid plan, real provider secret, production Worker, or annual-cutover resource is modified. Remove the disposable Worker only after reviewing logs.

Only after reviewing the CPU-only evidence proceed to the separately provisioned Healthchecks scenario rehearsal below. No deployed resource, scheduled run or hosted CPU measurement is claimed by the code change itself.

## Separate provider-signal rehearsal

Provision only two separately named temporary Healthchecks checks, with 15-minute period and suitable grace, if free-tier capacity is confirmed. Supply their ping URLs as local Worker secrets `SOURCE_MONITORING_SANDBOX_HEALTH_URL` and `SOURCE_MONITORING_SANDBOX_HEARTBEAT_URL`; never record the URLs in the repository. Explicitly set the sandbox enabled variable to true only for the reviewed rehearsal. Select one scenario at a time. Record the reviewed SHA, Worker version, actual CPU/wall time, invocation outcome and health/heartbeat transitions; verify email delivery separately. Restore healthy between failures to demonstrate actual recovery; do not force artificial success signals in production. Signal-unavailable injects a synthetic HTTP 503 and makes no provider calls. Pause/delete the temporary checks and remove the sandbox Worker after retaining the evidence.

Hosted CPU/bundle compatibility, actual alert delivery, production read access, deployment exclusions and account-wide free-tier headroom remain unverified until separately demonstrated. If the free plan cannot support the runtime, optimize or redesign rather than upgrade automatically. No live activation, production state mutation or annual cutover change.
