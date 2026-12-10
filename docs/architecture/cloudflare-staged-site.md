# Cloudflare Workers staged public assets (#31)

The shared GitHub Pages staging implementation can also prepare an isolated asset directory and a generated Wrangler configuration for Workers Builds. The checked-in root Wrangler configuration is deliberately unchanged until the dashboard migration is verified.

## Validation and rollout

1. From the repository root run `python3 scripts/metadata/test_stage_cloudflare_site.py` and `python3 scripts/metadata/stage_cloudflare_site.py check`. The latter prepares the real site without contacting Cloudflare. With postcode lookup disabled, it must not fetch a release.
2. Inspect the current Worker settings and save the existing build, deploy and preview commands for rollback. Confirm Python 3 and Wrangler are available in the build image, and confirm that the installed Wrangler supports `preview --config` (or preserve the existing non-production command if it differs).
3. In Workers & Pages → greater-london-markets-events-calendar → Settings → Build, first configure the non-production Preview command to `python3 scripts/metadata/stage_cloudflare_site.py preview`. Leave production unchanged during this test. Trigger a non-production build and verify its Preview URL, calendar navigation, build SHA, and that README, scripts and research docs are not served. Confirm postcode controls remain disabled.
4. After successful preview and approval, configure the production Deploy command to `python3 scripts/metadata/stage_cloudflare_site.py deploy`. Rebuild main and repeat the same smoke checks. Restore the previous dashboard commands if the deployment fails.
5. Do not activate postcode search until an approved immutable GB release and matching published lock have passed the separate release, staging and browser gates.

Official Workers Builds settings: https://developers.cloudflare.com/workers/ci-cd/builds/configuration/

This handoff is not a deployment or dashboard change. The temporary generated config points at the verified site, not the checkout; production and preview commands have distinct explicit modes. The temporary directory is removed after completion.
