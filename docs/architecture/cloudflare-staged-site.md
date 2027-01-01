# Cloudflare Workers staged public assets (#31)

> **Current status (1 January 2027, #1116):** Both staging command migrations were completed and verified (see [hosted evidence](cloudflare-hosted-evidence.md)). The one-time [preview migration workflow](https://github.com/SachinKainth/greater-london-markets-events-calendar/blob/940d40888916aa2b447eb7b27a181ac2d3592dce/.github/workflows/cloudflare-preview-command-migration.yml) and [production migration workflow](https://github.com/SachinKainth/greater-london-markets-events-calendar/blob/940d40888916aa2b447eb7b27a181ac2d3592dce/.github/workflows/cloudflare-production-command-migration.yml) are retired; those commands are already configured. Do not rerun the migration or restore checkout-root asset serving. Keep `scripts/metadata/stage_cloudflare_site.py`, regular deployment builds and the read-only `cloudflare-build-config-audit.yml` and `verify-hosted-staged-calendar.yml` workflows. The handoff below records the original migration steps, not outstanding work.

The shared GitHub Pages staging implementation can also prepare an isolated asset directory and a generated Wrangler configuration for Workers Builds. The checked-in root Wrangler configuration is deliberately unchanged until the dashboard migration is verified.

## Validation and rollout

1. From the repository root run `python3 scripts/metadata/test_stage_cloudflare_site.py` and `python3 scripts/metadata/stage_cloudflare_site.py check`. The latter prepares the real site without contacting Cloudflare. With postcode lookup disabled, it must not fetch a release.
2. Inspect the current Worker settings and save the existing build, deploy and preview commands for rollback. Confirm Python 3 and Wrangler are available in the build image, and confirm that the installed Wrangler supports `preview --config` (or preserve the existing non-production command if it differs).
3. In Workers & Pages → greater-london-markets-events-calendar → Settings → Build, first configure the non-production Preview command to `python3 scripts/metadata/stage_cloudflare_site.py preview`. Leave production unchanged during this test. Trigger a non-production build and verify its Preview URL, calendar navigation, build SHA, and that README, scripts and research docs are not served. Confirm postcode controls remain disabled.
4. After successful preview and approval, configure the production Deploy command to `python3 scripts/metadata/stage_cloudflare_site.py deploy`. Rebuild main and repeat the same smoke checks. Restore the previous dashboard commands if the deployment fails.
5. Do not activate postcode search until an approved immutable GB release and matching published lock have passed the separate release, staging and browser gates.

Official Workers Builds settings: https://developers.cloudflare.com/workers/ci-cd/builds/configuration/

This handoff is not a deployment or dashboard change. The temporary generated config points at the verified site, not the checkout; production and preview commands have distinct explicit modes. The temporary directory is removed after completion.

## Actual hosted static postcode verification

Use the **Hosted static postcode preview verification** Actions workflow, distinct from the earlier provider CORS probe. It accepts only a non-production project Workers preview URL, an exact deployed 40-character commit SHA, and an explicit expected gate (`disabled` or `enabled`).

1. Complete the staged Preview command migration above. Deploy a disabled preview and run this workflow in `disabled` mode. The browser verifies the build SHA, calendar, disabled gate, absence of a published postcode snapshot, and non-public path restrictions.
2. Only after the disabled preview passes and the hosting privacy/logging review is recorded, use a dedicated non-production preview branch to select the approved snapshot. Do not change `main` or the production gate. Run the same workflow in `enabled` mode with that preview's exact commit SHA.
3. The enabled probe exercises the real hosted static manifest and shard using a fixed public example postcode, the postcode controls, radius/borough/admission intersection, validation, clearing, accessibility and mobile overflow. It captures only the outward-district request paths and result counts; no visitor postcode or returned coordinates are persisted. No response overrides are used.
4. Retain the resulting JSON audit artifact, host configuration and privacy review before considering a separate production activation PR. The preview workflow itself does not deploy, change dashboard settings or certify host log retention. GitHub Pages deployment verification and rollback remain separate.

The workflow requires a manually supplied preview URL and SHA; a green unit-test run does not establish hosted success.
