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
