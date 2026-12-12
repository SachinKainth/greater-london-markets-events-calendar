# Hosted staging and privacy review (#31)

Checked 2026-12-11 UTC. This is evidence of the disabled non-production preview, not production or enabled-postcode approval.

| Evidence | Run / artifact | GitHub-reported ZIP SHA-256 |
|---|---|---|
| Initial hosted failure, PR #635 | [48896837277](https://github.com/SachinKainth/greater-london-markets-events-calendar/actions/runs/48896837277) / 16580696130 | 157974f6629fb3ce1c8913e213236dd574cfade37ac853b7650565a82cf14415 |
| Read-only Cloudflare configuration audit | [48900437387](https://github.com/SachinKainth/greater-london-markets-events-calendar/actions/runs/48900437387) / 16584520166 | cbe4ab9a539ed32fdad175ca456a3cb4e3fa9f4e31b7fec10b34fc825974e61d |
| Preview-only migration | [48901439974](https://github.com/SachinKainth/greater-london-markets-events-calendar/actions/runs/48901439974) / 16584871183 | c6af1a5a5a5b442e1042a28b901c4c5e379af744a3e7b2151f3febf4fc11bd42 |
| Actual disabled hosted staged preview, PR #639 | [48901632397](https://github.com/SachinKainth/greater-london-markets-events-calendar/actions/runs/48901632397) / 16584951809 | e63caefe6c2156b0bb97257db69a4e0a91098ece607c38f4a7b6da1486eceb50 |

Values above are from GitHub artifact metadata and workflow logs, not independently recomputed ZIP hashes. Artifacts have limited retention.

- Initial preview returned development build identity and HTTP 200 for README, staging Python script and internal architecture file.
- API audit confirmed main branch, matching repository, previews enabled, empty build commands, production `npx wrangler deploy`, preview `npx wrangler preview`.
- Migration verified only preview base deploy command changed to `python3 scripts/metadata/stage_cloudflare_site.py preview`; production, repository and other preview settings unchanged. Rollback command: `npx wrangler preview` (would restore unsafe checkout-root asset serving, so do not use casually).
- Fresh preview of commit `5412418de073e1d8c59dc4fc740b303cf124e945` at 2026-12-11 23:57:28 UTC returned exact SHA, HTTP 200 homepage and build meta, HTTP 404 for README.md, scripts/metadata/stage_public_site.py and docs/architecture/postcode-published-lock.json. Both desktop and mobile passed disabled gate, snapshot absence, no external requests or page errors, serious/critical axe and overflow assertions. Active year 2026. This supersedes the disabled-preview blocker in the earlier acceptance review; it does not certify enabled mode.

## Host privacy evidence and limitations

The local immutable-snapshot tests establish browser-side full postcode processing and outward-district shard retrieval only. Hosting receives the district asset path when a shard is fetched, plus ordinary connection metadata (including visitor IP address). This is not anonymous or a zero-network lookup. A district and network identifier could be associated by a provider. Do not store full postcodes, coordinates, search strings or user identifiers in new application telemetry.

Official provider sources consulted 2026-12-11:

- Cloudflare static assets: https://developers.cloudflare.com/workers/static-assets/ — matched files are normally served without invoking Worker code. This project has an assets-only Wrangler config (no main script). This is not proof that Cloudflare infrastructure does not log HTTP traffic.
- Cloudflare Workers Logs: https://developers.cloudflare.com/workers/observability/logs/workers-logs/ — invocation logs can include request URLs and metadata; documented maximum Workers Logs retention seven days. The repository currently sets observability.enabled true. Invocation log retention does not establish retention for other platform logs or external exports.
- Cloudflare script settings API: https://developers.cloudflare.com/api/workers/legacy/scripts/settings/methods/get/ — read-only configuration inspection is possible; actual deployed observability/export settings still need review.
- GitHub Pages: https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages — explicitly logs and stores visitor IP addresses for security. No specific retention period is established by this page.
- GitHub privacy statement: https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement — provider may collect usage/network information. Do not assume that asset paths are excluded from provider logs.

Before approving enabled preview, confirm actual host settings and document the accepted residual district/IP disclosure and provider retention uncertainty; consider disabling application-level request logging for the staged assets-only deployment, without claiming this eliminates infrastructure logs. Do not activate production until privacy messaging accurately reflects the data flow. Owner clarified 2026-12-12 that nationwide coverage is not required for this Greater London site. The existing GB dataset is sufficient; Northern Ireland is out of scope. No enabled preview or production activation in this change.

## Runtime audit — 2026-12-12 UTC

[Run 48902632936](https://github.com/SachinKainth/greater-london-markets-events-calendar/actions/runs/48902632936), job 150397302034, artifact 16584354567, GitHub-reported ZIP digest dc195142daa9bdd9732efd7a575570da192b9eb33bc73fdf3e27a4a7c15c9199. At 00:01:57 UTC the deployed script settings reported observability enabled, logs enabled, invocation logs enabled, persistence true, sampling 1; traces disabled. No destination count returned. Production remains on its original command; preview base uses staging. These are production script settings, not preview-specific settings or evidence of actual log records.

Mitigation: generated staged Wrangler configuration sets observability.enabled false for the assets-only site. Root Wrangler configuration remains untouched; production will not use this setting until a separate approved migration. Test verifies generation and unchanged root config. Verify a fresh preview and its deployed configuration before claiming mitigation is effective. See https://developers.cloudflare.com/workers/wrangler/configuration/ and https://developers.cloudflare.com/workers/observability/logs/workers-logs/ (consulted 2026-12-12). Disabling Worker observability does not eliminate Cloudflare or GitHub infrastructure/security logs. No guaranteed provider retention interval established.

## Scope and user-facing disclosure — 2026-12-12

Owner confirmed in issue #31 discussion that neither nationwide UK nor full GB coverage is required for Greater London events. Retain the validated immutable GB release to support London and nearby origins; do not rebuild simply to narrow coverage. The existing `staticPostcodeLookup.js` presentation labels the field Great Britain postcode and states that full postcode matching occurs on-device, outward district and IP reach the host, full postcode and coordinates are not persisted by the calendar, and distance is straight-line. This is accurate for the designed static lookup; verify on the enabled host. No claim of anonymous requests or guaranteed provider retention. 

## Fresh disabled preview after logging mitigation — 2026-12-12

PR #642 head d763a9854bd06ea41bc3b4bcb4063304017a6add, [run 48903308213](https://github.com/SachinKainth/greater-london-markets-events-calendar/actions/runs/48903308213), artifact 16584908925, GitHub-reported ZIP digest 49880793ada3746fde06ffbdfeb218d7738d0648f46545e7b570351b85fc8747. Both desktop and mobile passed actual hosted staging checks at 00:09:39 UTC on deployment 88ef5d6a-d2d6-4afe-9093-4f9aee8c0c46. HTTP 200, exact SHA, restricted paths 404, disabled gate and snapshot absence, no external browser requests or errors and serious/critical axe checks. This proves the staged website remains functional after logging-minimisation generation, not the effective observability setting. GET-only audit of the exact diagnostic Preview and deployment is the next gate (official endpoints https://developers.cloudflare.com/api/workers/previews/methods/list/ and https://developers.cloudflare.com/api/workers/previews/deployments/methods/get/, consulted 2026-12-12). Do not conflate production script settings with Preview settings.

## Enabled hosted preview and release-independent CI — 2026-12-12

Independent settings audit [48904539589](https://github.com/SachinKainth/greater-london-markets-events-calendar/actions/runs/48904539589), artifact 16585222399, GitHub-reported ZIP SHA-256 f33ef4d4114a7ee2f7dc3b2a29cd0116a40a9a9cd4557586faf530b890633559: exact PR642 preview deployment readback confirmed observability/logs/traces/Logpush false, zero destinations and tail consumers. Production observability remains enabled. Provider infrastructure logging is not excluded.

PR #645, head d1a82635f2683a60af5ccfbce2b636ca03229143: actual hosted enabled [run 48904655499](https://github.com/SachinKainth/greater-london-markets-events-calendar/actions/runs/48904655499) at 00:20:51 UTC, desktop and mobile passed against the pinned immutable snapshot and 2027 data. Both returned 6420 within five miles, 1275 with Westminster, zero at quarter-mile and zero with free admission also selected. Two asset requests only; invalid and NI handling, clear/reset, privacy URL/storage, restricted paths, exact SHA, serious/critical axe and overflow checks passed. Public example SW1A 1AA only; no coordinates retained. CI & Deploy 48904655212 failed 2 tests (hardcoded disabled gate and 2026); local browser 48904655132 failed fixed-string fixture injection. These are real CI failures; do not treat PR645 as fully green. Correct release-dependent test assumptions without changing main configuration: validate enabled gate against approved lock, preserve disabled/malformed tests, load selected annual dataset and keep local browser baseline disabled/fixture enabled regardless of checkout flag. Re-run the enabled preview against these fixes before approval. No production activation or year change.
