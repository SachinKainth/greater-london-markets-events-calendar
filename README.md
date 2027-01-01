# Greater London Markets & Events Calendar

A static vanilla-JavaScript calendar for markets and public events across Greater London. The 2026 schedule is retained as the historical Acton and Chiswick record; the expanded geographic coverage begins with 2027.

Live application: https://sachinkainth.github.io/greater-london-markets-events-calendar/

## Architecture

The application separates shared calendar functionality from annual schedules:

- `config/published-years.js` lists the reviewed calendars available to visitors and subscribers; it does not select the current year.
- `js/core/` contains the year-independent calendar renderer, event engine, date utilities, DOM helpers and navigation.
- `data/event-catalog.json` is the canonical shared event catalogue and contains shared event defaults, including semantic categories, event-specific presentation classes, names, links and times. Categories describe what an event is; presentation classes independently control its colour.
- `data/YEAR/calendar.json` contains the canonical schedule, including recurring rules, individual dates and exceptions.
- `data/YEAR/holiday-review.json` contains generated review-only event IDs (not confirmed openings) and is required for calendars with normal schedules.
- `data/schemas/` contains portable JSON Schema contracts. `js/data/` contains only loading and compatibility adapters, never manually maintained event records.

Annual JSON is loaded directly from the selected year's folder. Only the chosen year is loaded for browsing. The old 2026/2027 JavaScript adapters remain solely for synchronous historical evidence tools and tests; new years do not need them.

## Repository layout and generated files

- `index.html`, `css/` and `js/` are the static application; `config/` holds shared publication and postcode settings. Edit published facts only in `data/`; keep research and provenance in the [evidence database](docs/research/evidence/2027/README.md) (tracked separately in #287).
- `scripts/` contains CLI validation/reporting tools; `scripts/validation/` enforces data contracts, `scripts/evidence/` handles research and source monitoring, `scripts/metadata/` handles postcode releases and site staging, and `scripts/ci/` contains CI helpers. `tests/` contains regression tests and deliberate test fixtures; `.github/workflows/` runs CI and ordinary hosting deployment.
- Generate the holiday review index from reviewed claims using the command in [Editing canonical data](#editing-canonical-data). The exact-byte regression test catches drift. Generate the subscription feed at staging time; do not commit a second copy.
- Both hosting targets use `scripts/metadata/stage_public_site.py` to stage the public assets and the pinned postcode release. Cloudflare staging uses the root `wrangler.jsonc` as a template. Build metadata replaces the development placeholder `js/build-meta.js` in the staged site. Do not edit deployed copies, commit build outputs, or maintain a second site tree.
- Keep the npm-generated `package-lock.json` with `package.json`; use `npm ci`. Coverage reports and research report exports are generated on demand. Immutable release references and historical audit evidence are not live configuration.

## Calendar years

Visitors can choose any published year from the year navigation or a bookmark such as `?year=2026`. With no valid explicit year, the site selects the current date's year in Europe/London. If that year's calendar is not available, it opens the latest published earlier year (or the earliest published future year if none are earlier). The static site needs no scheduled year switch, special deployment or PR at midnight. Today uses the London date and opens the current year if available.

To add a future year:

1. Create `data/YEAR/calendar.json` with `year` matching the folder name and the existing annual data contract. No JavaScript adapter is needed. If the calendar contains normal schedules, provide its generated `holiday-review.json` index (an empty array if no reviews are required).
2. Define evidence-supported dates, recurring schedules and exceptions, using annual overrides for year-specific differences.
3. Add tests and verify dates, exceptions and links. Future calendars may be partial; never imply unknown dates are confirmed.
4. Add the year to `PUBLISHED_YEARS` when reviewed and ready for ordinary publication. This is independent of the current date. Retain historical calendars and continue evidence maintenance.

The year selector preserves shareable search/category/borough/admission filters and clears the old year's absolute date range. In-memory postcode radius is intentionally not carried into a new page.

## Calendar subscription feed

The site publishes `calendar.ics`, an iCalendar subscription feed. It lists every occurrence from `PUBLISHED_YEARS`, including reviewed future years when published, but not draft folders. Each entry matches what the site shows for that date.

- Every entry is an all-day event (an agreed product choice). Short hours such as `10:00–16:00` appear in the title. Every hours text appears in the notes.
- Usual-schedule (normal) entries are titled `Usual: ...`, and their notes say they are not confirmed dates.
- Notes contain only the hours, the usual-schedule warning and the organiser link. Research and evidence fields are never published.
- An entry's UID is built from its event ID, date and session. It stays the same when an event is renamed, its hours change, or a usual-schedule date is confirmed. A moved date appears as a new entry and the old one is removed.

Compatibility with specific calendar applications (Google Calendar, Apple Calendar, Outlook), and their refresh behaviour, has not yet been verified with real subscriptions.

The feed is generated at deploy time by `scripts/metadata/stage_public_site.py`, which runs `node scripts/build-calendar-feed.mjs` and counts the feed in the site's file and byte budgets. It is not committed. To inspect it locally:

```bash
node scripts/build-calendar-feed.mjs /tmp/calendar.ics
```

## Shared defaults and annual overrides

Event descriptions are shared where they genuinely remain the same. An annual schedule can override individual properties without copying the whole definition.

A schedule can use:

- `overrides` for values that differ throughout a whole year.
- `overridesByMonth` for month-specific values, keyed by month number from `1` to `12`.

The shared catalogue can also define `overridesByMonth` when a seasonal value is genuinely common across years. An annual override takes precedence over the shared default; an annual month override takes precedence over both.

For example:

```json
{
  "sunday": 1,
  "eventId": "flowers",
  "overridesByMonth": {
    "1": {
      "time": "09:30–15:30",
      "link": "https://example.com/winter-market/",
      "appendDateToLink": false
    },
    "6": {
      "time": "09:00–16:00"
    }
  }
}
```

Only changed fields need to be specified. This allows event timings and links to vary by season or month without copying the whole event definition. A specific date can still be represented as an individual event when it has its own details.

## Annual data status

The 2026 dataset preserves the dates and recurrence rules from the original application, includes the four published Open Art Spaces dates and records the W4 Art & Design Winter Fair on 20–21 November.

The 2027 dataset is deliberately marked provisional. Its recurring pattern is carried forward from 2026, and individually announced events are added only when their dates and venues are published. The Open Art Show is represented by six individual dates, 4–9 February 2027. Confirmed Greater London additions include Local Makers Market dates, Adams Antiques Fairs, The Decorative Fair, London Art Fair, Affordable Art Fair, specialist art and antiques fairs, food festivals and the Spirit of Christmas Fair. The Food Market's Easter and post-Christmas closures follow the organiser's published policy.

Seasonal and special event dates must be verified against organiser information each year. In particular, don't assume all first-Sunday markets keep identical opening hours or schedules through the year.

## Running locally

This is a static site. From the repository root, start a local HTTP server, for example:

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000.

## Tests

Install dependencies with:

```bash
npm ci
```

Run the Jest suite:

```bash
npm test
```

Generate coverage:

```bash
npm run test:coverage
```

CI checks calendar rendering, event counts and deterministic URL generation. It does not make every historic event page a blocking live request: organisers and listing sites may retire date-specific pages after an event. Upcoming event pages and canonical organiser links should be checked separately before each annual release.

## Editing canonical data

Edit JSON files under `data/`, not JavaScript adapters. Keep stable IDs, array ordering, two-space indentation, UTF-8 and a final newline. Use null/absence only according to the domain contract; never infer missing admission, coordinates or holiday openings. Keep research evidence linked by stable identifiers in the separate evidence database (see #287); do not duplicate it in published records. Regenerate the 2027 review index using `node scripts/evidence/holidayReviewData.js --write` after reviewed claim dispositions change.

Run `npm run validate:data` for strict duplicate-key, loader parity and semantic checks. The independent Draft 2020-12 schema gate uses isolated, build-only Ajv 8.17.1 (no browser dependency). To run it locally in a POSIX shell:

```bash
export CALENDAR_SCHEMA_TOOLS="$(mktemp -d)"
npm install --prefix "$CALENDAR_SCHEMA_TOOLS" --ignore-scripts --no-audit --no-fund ajv@8.17.1
node scripts/validate-json-schema.mjs
```

The [historical data migration baseline](docs/architecture/data-migration-baseline.json) preserves the pinned pre/post-migration evidence. Its one-off verification workflows are retired; general schema, duplicate-key, loader parity and semantic validation remain permanent. Native JSON imports require modern browsers and a server that serves `.json` as `application/json`.
