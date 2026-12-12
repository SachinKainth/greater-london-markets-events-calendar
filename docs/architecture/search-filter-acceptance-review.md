# Issue #31 acceptance evidence review — 2026-12-11

Status: **not ready to close**. This is an evidence review, not a hosted release approval. No event data, active year, hosting settings or feature flag changed.

## Pinned evidence

| Evidence | Run / artifact | SHA-256 (downloaded ZIP) |
|---|---|---|
| Final provenance and metadata audit, PR #633 head 594e91d3bd20f9d1945e1b3b8d80ad8e19f1e3f9 | [48891745355](https://github.com/SachinKainth/greater-london-markets-events-calendar/actions/runs/48891745355) / 16578291547 | ce7b7a4f01fb1f73a77b88c74483a03475b09a1faf6dc38849ca0470dce86f7a |
| Local real-data Chromium search and fixture postcode UI, PR #625 | [48887959111](https://github.com/SachinKainth/greater-london-markets-events-calendar/actions/runs/48887959111) / 16574268664 | 384bc6ea362bc2f9404b92d23af863d39bf55acc2437d081665dfe55ce188f7d |
| Local published-snapshot verification, PR #559 head 854d0153dc8c676c6d234b5920f37eed1e64e4f7 | [48661057070](https://github.com/SachinKainth/greater-london-markets-events-calendar/actions/runs/48661057070) / 16461694398 | e91c59b69d29247dab2419f4c8a9a01a88900973a8c3d40e49664afd3cc3ba27 |

ZIP digests recomputed from downloaded bytes and matched GitHub's artifact digests. Member digests: final metadata-provenance-audit.json `9e38baefa324fb99cf5f51fad480638d9ce00c0721805cb81a2001700f97c91a`; search report.json `a1bbc334b0c6ebf870db9a21e83d162b6562e92173f4a41621f9c3d6ed14a1b9`; published release-verification.json `be9c987752948a140187179499ebb0d531addba9023483233ed8e578856bbdd9`, ui.json `6e0a6c3cc76efcd9edb7ec38e1444510a3f1d0587118bf46b622e400d570a099`, browser.json `6e3cd140aab45b1bf8657ecec779230430d16571cfc7c25a0bfbf9202f2e232d`. Artifacts expire; regenerate reports using repository workflows when needed. Hashes identify historical bytes, not a new independent source consultation.

PR #633 CI job 150359787659 logged 219/219 suites and 1,212/1,212 tests passed. The browser reports are from earlier commits; their measured timings/counts are historical, not current-host assertions.

## Acceptance criteria mapping

| # | Criterion (issue #31 order) | Repository evidence and status |
|---|---|---|
| 1 | Prompt search across supported year | calendarSearch.test.js, filterControls.test.js, occurrenceIndex.js; local Chromium 2026/2027 desktop/mobile, sampled search updates 9–198 ms; no latency SLA or hosted performance claimed. Local evidence. |
| 2 | Combined search/filter groups | filterState.js, geographyFilter.test.js, admissionFilter.test.js; common index and AND matching. Local evidence; hosted radius pending. |
| 3 | Multi-borough OR | geographyFilter.test.js, multiBoroughMetadata.test.js, filterControls.test.js; canonical 33 identifiers. Local evidence. |
| 4 | UK postcode and radius | Static lookup and distance implemented, actual immutable GB snapshot exercised locally. **Public gate off.** Owner clarified 2026-12-12 that Greater London event discovery, not UK-wide postcode coverage, is required. The verified GB snapshot exceeds the needed coverage; Northern Ireland is out of scope and is explicitly reported unsupported. Hosted enabled verification remains pending. |
| 5 | Borough/radius intersection and disclosure | geographyFilter.test.js, local real-snapshot ui.json; hosted gate pending. |
| 6 | Postcode normalization/errors | postcodeLookup.test.js, staticPostcodeLookup.test.js, postcodeControls.test.js; local real-snapshot invalid, absent, null and unsupported cases pass; hosted pending. |
| 7 | Missing coordinate handling | geographyFilter.test.js, local search report coverage text; no invented distance. 2026 has no verified coordinates, so no strict radius matches; 2027 partial. Follow-up #628. |
| 8 | Geocoding provenance and privacy | postcode-published-release.md, postcode-published-lock.json; immutable published release 477335493; local real-snapshot checks confirm outward district requests only and no external request or URL/storage persistence. Actual host routing/log retention and rollout pending. |
| 9 | Radius bounds and miles | geographyFilter.js: 0.25–50 miles, great-circle straight-line distance. Local evidence. |
| 10 | Free/paid/range + AND filters | admissionFilter.test.js, calendarSearch.test.js; local postcode/browser combinations; hosted radius pending. |
| 11 | Unknown distinct from zero | admissionFilter.test.js, filterControls.test.js; unknown option separate. Local evidence. |
| 12 | Inclusive/open bounds, possible overlap, validation | admissionFilter.test.js, filterControls.test.js, calendarSearch.test.js; local evidence. |
| 13 | Admission presentation, eligibility, source links/fees | admissionFilter.test.js, admissionValidation.test.js, calendarSearch.test.js; price certainty and source links covered, explicit eligibility and charge data; review final rendered details during hosted acceptance. |
| 14 | Date/name/location results | occurrenceIndex.js, calendarSearch.test.js and browser result counts; local evidence; final live visual check pending. |
| 15 | Result navigation | local browser month/today links and deep-link state; verify actual result-to-entry/detail interaction on final host, rather than equating navigation tests with this acceptance criterion. |
| 16 | Empty results/reset | calendarSearch.test.js and local browser empty query/reset cases. Local evidence. |
| 17 | Keyboard/screen reader/mobile | local desktop/mobile Chromium, zero reported axe violations and overflow in search report; real snapshot zero serious/critical axe issues. Axe is not a manual screen-reader test; perform final keyboard and screen-reader smoke check. |
| 18 | Not colour-only | labelled filter controls in filterControls.test.js, browser accessibility evidence; final visual check pending. |
| Handoff | Date shortcuts, custom inclusive ranges, organiser/venue/neighbourhood search | filterControls.test.js, occurrenceIndex.js indexes name/location/organiser/borough/neighbourhood where present. No invented metadata. Local evidence; verify final hosted interaction and multi-day date semantics. |

## Research closeout

Final artifact confirms 2,331/2,331 event-linked queued references dispositioned, zero manual references, 73/73 direct-source gaps reviewed, no stale reviews, one irrecoverable historical detail. 162 ledger files, 1,782 entries, 1,363 exact URLs and 3,760 source references. Zero admission targets without a closeout history in the 2027 priority report. This is documentation reconciliation, not universal verification. Coverage: 24,991/25,003 borough, 7,804/25,003 coordinate, 20,948/25,003 admission occurrences in 2027. 2026: 141 borough, 0 coordinates, 45 admission out of 141. Residual work #536, #628, #629.

## Remaining release sequence

- Run **Hosted static postcode preview verification** in disabled mode on a confirmed non-production staged preview at exact deployed SHA. Historical review superseded by the successful PR #639 disabled hosted run; see cloudflare-hosted-evidence.md. Recheck after logging mitigation.
- Confirm Cloudflare preview command and public allowlist, host privacy/logging/retention (including network identifiers). See cloudflare-staged-site.md.
- After disabled preview and privacy review pass, approve dedicated enabled preview; run hosted workflow against actual immutable snapshot; test final controls and date/navigation/accessibility gaps. Geographical scope resolved by owner on 2026-12-12: existing GB coverage is sufficient for Greater London event discovery.
- Separate reviewed production activation PR and GitHub Pages / Cloudflare verification, including rollback to disabled gate. No automatic year change.
- Record live evidence and final criterion decisions in #31 before closing. Missing coordinate and tariff work remains tracked separately.

The manual live workflow requires dispatch; temporary diagnostic PRs have successfully exercised the same script on fresh Cloudflare previews without dispatch. Do not substitute local or mocked tests for hosted verification.

## Production and final acceptance update — 2026-12-12

- Exact hosted production checks passed on commit 06736506406582edb9ea047a1497174e9fda2676 (run 48961441008). The chained Cloudflare audit [48961686049](https://github.com/SachinKainth/greater-london-markets-events-calendar/actions/runs/48961686049), job 150592115436, artifact 16611796018, GitHub-reported ZIP SHA-256 a21aadec8211a93a2419a3c519af427cff631d0617dbdc29210ecaed49262e95, passed public identity before and after settings readback with the same exact commit; current Worker API returned explicit disabled observability/logs/traces/Logpush and zero destinations/tail consumers. Legacy observability null is recorded, not used as proof. Provider infrastructure logging and retention are outside this gate. Both live hosts remain 2026 with postcode disabled.
- Criterion 15: results are actual calendar entries, not a separate result list. PR #654 adds a first-match jump for active filters, revealing a lazy regular market group synchronously and focusing the exact occurrence. Initial browser run 48961607786 failed because a card had not materialised at the time of assertion; the revised implementation and test require exact occurrence focus rather than an asynchronous text match. Recheck CI before merging; do not claim this regression passed yet.
- Enabled preview evidence is historical, not current production activation; see cloudflare-hosted-evidence.md. Owner agreed to coordinate the live activation with the January 2027 cutover (#38), with automated verification, safe rollback and success/failure email. Manual screen-reader smoke checks and final enabled production acceptance remain outstanding. Metadata gaps remain tracked separately.
