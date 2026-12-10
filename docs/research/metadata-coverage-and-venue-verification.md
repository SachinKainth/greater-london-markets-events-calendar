# Metadata coverage and venue verification (#31)

Run `npm run report:metadata` to produce both annual reports as JSON. Use `npm run --silent report:metadata > metadata-coverage.json` for a machine-readable export.

The catalogue count measures shared event records. Annual occurrence coverage uses the production resolver, including recurring rules, exclusions and date overrides. The annual series breakdown separates all, partial and no coverage. These are coverage metrics, not proof of the completeness of each distributed event's venue list. The missing queue groups actual missing fields by event identity and effective location, with first/last dates and occurrence count.

## Coordinate policy

- Prefer a venue-published point or explicitly licensed public spatial data for the matched building or entrance. Compare event organiser's location against the spatial record and existing borough; retain source URL, review date, attribution, method and precision.
- Historic England's NHLE open GIS is a candidate source (Open Government Licence). Heritage Gateway research records have separate conditions; do not assume those records share the open GIS licence.
- FSA open data is a candidate for named premises, not automatic proof of the market's event footprint. Validate the exact venue identity and address, not just a nearby food business.
- A UK postcode centroid is not a verified venue or entrance. Do not substitute one for missing venue data. The current radius resolver intentionally excludes postcode-centroid and approximate event points.
- A distributed event needs separately evidenced location points and appropriate matching semantics; do not assign a single arbitrary representative point. Multiple boroughs alone do not imply an accurate radius match.
- Do not save visitor postcode inputs or geocode every venue in the visitor's browser. Research/static metadata is independent of the explicitly submitted visitor postcode lookup.
- For residential studios, use only event organisers' intentionally published visitor locations and respect publication windows. Do not infer private addresses.
- Unknowns remain visible through other search filters. No coordinates were promoted in this batch.

The four unresolved 2027 venue-list cases and proposed review dates are in `docs/research/evidence/metadata/2026-12-09-borough-closeout-23.json`. The dates are a research queue, not promises that a programme will be published by then.

## Bulk source assessment (9 December 2026)

- FSA FHRS open-data catalogue https://data.food.gov.uk/catalog/datasets/38dd8d6a-5ab1-4f50-b753-ab33288e3200 identifies OGL v3 licensing. Download page https://ratings.food.gov.uk/open-data and API https://api1-ratings.food.gov.uk/ confirm geocoded business records are available. Candidate generation should join normalised name/address/borough and reject missing coordinates, ambiguous businesses, nearby stalls or temporary premises that do not represent the event venue. Manual source reconciliation still required before promotion.
- Hackney street markets dataset https://www.data.gov.uk/dataset/983648e9-7500-4f7b-9183-d9c808ea7d70 is listed under OGL but its old planning-evidence vintage requires current operator/council corroboration. Do not promote historic locations unverified.
- GLA ArcGIS cultural infrastructure context layer https://gis.london.gov.uk/arcgis/rest/services/apps/cultural_infrastructure_map_context_layers/MapServer/layers surfaced a Street markets layer in search, but the endpoint could not be opened during review. Geometry, date, point meaning and layer-specific reuse terms still need verification. Do not assume context-layer attribution applies to the market layer.
- Next step: download licensed source extracts in a controlled research environment; generate review-only candidates with stable source IDs and exact source locations, then validate against organiser sources. No coordinates were promoted by this source assessment.

## FHRS coordinate candidate extraction pilot (9 December 2026)

The research-only Python utility `scripts/metadata/fhrs_candidates.py` reads the shared catalogue and official FHRS daily XML extracts, initially Camden and Tower Hamlets. It only considers a single independently verified borough, explicit full venue postcode, missing coordinates and a whole-word business name of at least two tokens matching the event location or name. Mobile caterers and private/home establishments are excluded where identified; incomplete address, ID or coordinate data is rejected. Results are **review candidates, not verified venue points**. Several plausible premises at the same location are retained as alternatives; no automatic write to the catalogue. Food premises points do not necessarily represent the event footprint. The report records the download URL, source hash, authority, FHRS ID and original point; a human must still check the premises name/address, event organiser and licensing before promotion. No food hygiene rating is included.

Run `python scripts/metadata/fhrs_candidates.py --self-test` for a synthetic fixture and `python scripts/metadata/fhrs_candidates.py --download --output /tmp/fhrs-candidates.json` to perform the two-authority pilot. Windows users can choose an output path. The independent research workflow runs both on matching PRs and manually, retaining only the candidate JSON as an artifact, not full authority extracts. Local research environment DNS blocked the official host; no successful live extraction is claimed until CI produces the report. FSA terms: https://ratings.food.gov.uk/terms-and-conditions; daily downloads: https://ratings.food.gov.uk/open-data. Broader rollout awaits pilot results and manual review.

## London-wide extension after successful pilot (9 December 2026)

Pilot artifact 16343089409 (run 48425365541) processed Camden (4,311 premises, 23 eligible records) and Tower Hamlets (3,177 premises, eight eligible records) with zero source errors and two review candidates: Calthorpe Community Garden (FHRS 1975772) and Stepney City Farm (FHRS 1637155). The candidate report was downloaded and inspected. Extend via the official daily download directory, matching all 33 independently named London authorities to exactly one HTTPS English XML link, refusing ambiguous/missing links and duplicate URLs. Download with at most four concurrent requests; retain source hashes and an explicit error list. `--all-authorities` enables this research pass; the default command remains the two-authority pilot. No catalogue promotion occurs in this utility.

## Expanded venue-name candidate pass (9 December 2026)

Strict London-wide report run 48426412113 produced 16 candidate event records across all 33 authorities without extraction errors. The new `--expanded` option retains strict matches and permits the exact, distinctive leading venue-name phrase to occur in a premises business name or address line, still requiring the same explicit full postcode and independently verified borough. Each candidate records `matchReason`; bare street names, generic venue phrases, numerical street-address prefixes and postcode-only matching are not added by this expansion. Expanded matches are lower-confidence review candidates, not publication decisions. Multiple premises alternatives and source hashes remain intact. No event coordinates are written. Default CLI remains strict; the research CI runs the expanded mode. Live results pending.

## Expanded FHRS candidate closeout (10 December 2026)

Artifact 16346557487 (run 48430571931) was re-read. All 37 records have an explicit disposition in `docs/research/evidence/metadata/2026-12-10-fhrs-expanded-closeout-52.json`: four accepted in batch 50, 33 deferred with prior evidence or current reasons. Nine Excel London records share the same hospitality point; the venue's own travel information distinguishes entrances about 600 m apart, larger than the minimum radius, so a single unverified catering point is not adopted. Other unresolved candidates require exact hall, entrance, outdoor event footprint or market location. This closes the expanded FHRS report, not the whole coordinate research task. Admission rechecks recorded without promoting unconfirmed 2027 prices. No catalogue changes.

## Unified provenance and research PR requirements

The append-only metadata ledger remains canonical in its present location pending #287. The existing event/source history commands now include recorded metadata evidence (without copying or recertifying it):

```sh
node scripts/evidence/report.js --event southHarrowIndoorMarket
node scripts/evidence/report.js --source https://ratings.food.gov.uk/business/1913684
node scripts/evidence/report.js --metadata-audit
```

The audit lists exact URL references and records with an explicit event identity but missing a URL or batch date. A URL reference is not proof of consultation: existing records vary in granularity; failed retrievals, candidates and deferred decisions are not verified facts. Preserve original field-specific dates, scope, JSON pointers, alternatives and uncertainties. No old ledger is rewritten. This first audit is a report, not a proof of exhaustive historical lookup capture.

For every new research PR: record each relevant consulted source (exact URL, date, field, outcome, observed value or failure, source role/authority, decision and scope); for bulk data include dataset identifier/version, licence, checksum and relevant record IDs where available. A proposed fact must be traceable to supporting evidence before merge, with separate corroborating/conflicting/failed references. Do not invent unrecorded history, or store visitor-entered postcodes. Retrospective disposition of the legacy gaps and a strict per-new-claim CI gate remain follow-up work on #31/#287; preserve the #48 pause and original historical references.
