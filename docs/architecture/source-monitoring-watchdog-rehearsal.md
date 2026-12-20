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

Provision only two separately named temporary Healthchecks checks, with 15-minute period and suitable grace, if free-tier capacity is confirmed. Supply their ping URLs as local Worker secrets `SOURCE_MONITORING_SANDBOX_HEALTH_URL` and `SOURCE_MONITORING_SANDBOX_HEARTBEAT_URL`; never record the URLs in the repository. Explicitly set the sandbox enabled variable to true only for the reviewed rehearsal. Select one scenario at a time. Record the reviewed SHA, Worker version, actual CPU/wall time, invocation outcome and health/heartbeat transitions; verify email delivery separately. Restore healthy between failures to demonstrate actual recovery; do not force artificial success signals in production. Signal-unavailable injects a synthetic HTTP 503 and makes no provider calls. Pause/delete the temporary checks and remove the sandbox Worker after retaining the evidence.

Hosted CPU/bundle compatibility, actual alert delivery, production read access, deployment exclusions and account-wide free-tier headroom remain unverified until separately demonstrated. If the free plan cannot support the runtime, optimize or redesign rather than upgrade automatically. No live activation, production state mutation or annual cutover change.
