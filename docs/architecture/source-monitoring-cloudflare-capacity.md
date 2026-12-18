# Source-monitoring Cloudflare capacity and deployment isolation

Issue #739 remains disabled pending isolation and zero-cost verification.

## Observed evidence

The [Cloudflare configuration audit run 33](https://github.com/SachinKainth/greater-london-markets-events-calendar/actions/runs/50379850105) completed successfully with the existing GitHub Actions secret. The calendar Worker is connected to the correct repository, production is main, and preview builds are enabled. The inspected branch-filter fields were absent. This is **not** evidence of exclusion.

Cloudflare's [Workers build branches documentation](https://developers.cloudflare.com/workers/ci-cd/builds/build-branches/) states that enabled previews run for non-production branches. The [Pages branch controls](https://developers.cloudflare.com/pages/configuration/branch-build-controls/) are not proof of a corresponding Workers feature. [Workers watch paths](https://developers.cloudflare.com/workers/ci-cd/builds/build-watch-paths/) can skip matching changes, but Cloudflare documents exceptions including zero-change pushes. Do not approve creation of an orphan journal branch solely on that basis.

Before any storage rehearsal or persistent operational journal activation, establish a supported exclusion or storage architecture that cannot trigger public builds. Options to evaluate are an isolated state repository with no deployment integration (requires a separately scoped storage credential and architecture change), or a temporary supervised preview pause for the drill only (does not solve persistent journal isolation). Preserve existing development previews; do not disable them unattended. Do not set SOURCE_MONITORING_DRILL_DEPLOY_EXCLUDED until the isolation is independently established.

## Inventory

The dedicated, main-only source-monitoring-cloudflare-capacity workflow uses the existing token for bounded GET requests to the documented [List Workers](https://developers.cloudflare.com/api/workers/methods/list/) and [Get schedules](https://developers.cloudflare.com/api/workers/scripts/schedules/methods/get/) endpoints. It reports only aggregate visible Worker and cron counts and conservative headroom after reserving two additional Workers and two Cron Triggers. It fails on incomplete pagination, malformed schedules or changed Worker identity sets. No production configuration, subscription or deployment is modified.

The [Workers Free limits](https://developers.cloudflare.com/workers/platform/limits/) currently include 100 Workers, five account-wide Cron Triggers, 100,000 daily requests, 10 ms CPU per Cron Trigger, and 50 external subrequests per invocation. Both sandbox and production candidates are budgeted conservatively until actual configuration is verified.

A successful inventory is not activation approval: separately verify the account plan, account-wide credential visibility (including any other Worker namespaces or resources), daily traffic headroom, actual sandbox CPU and signal delivery, billing exposure, and the other service quotas. Missing data or restricted-token results remain unknown. Retain the sanitized output and link recorded measurements in #739. No paid upgrades or fallbacks.

## Hosted inventory observation (18 December 2026)

[Capacity inventory run 2](https://github.com/SachinKainth/greater-london-markets-events-calendar/actions/runs/50390228841) passed after the optional pagination fix. The API returned 3 visible Workers and 2 Cron Triggers, with none of the two planned Worker names already present. Against the published free-plan limits this leaves 97 Worker slots and 3 Cron slots; reserving two of each leaves 95 Worker slots and one Cron slot. The observed response count is not proof that the token has account-wide visibility.

The main-only usage diagnostic separately reads subscription classification and seven complete UTC days of account-filtered invocation aggregates using the fixed read-only query from the [Workers GraphQL analytics tutorial](https://developers.cloudflare.com/analytics/graphql-api/tutorials/querying-workers-metrics/) and the [account subscriptions endpoint](https://developers.cloudflare.com/api/accounts/subscriptions/methods/get/). It allows at most eight API requests, no retries, no mutations, and emits only a coarse historical peak band and a boolean against a conservative 80,000/day planning threshold (192 invocations/day reserved for two 15-minute Workers). Subscription classification is deliberately conservative: missing or ambiguous Workers Free information is unknown, not free by default. Adaptive analytics can be estimated and is not billing-meter evidence or a guarantee of future headroom. Account scope, plan, measured execution and live activation remain separate gates. If the diagnostic is denied or incomplete, review dashboard evidence or separately scoped read-only permissions; never upgrade the plan to make a diagnostic pass.
