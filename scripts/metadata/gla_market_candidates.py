"""Review-only GLA street-market geometry inventory. Never edits event data."""
import argparse
import hashlib
import json
import urllib.request
from datetime import datetime, timezone
from pathlib import Path
from urllib.parse import urlencode

LAYER = "https://gis.london.gov.uk/arcgis/rest/services/apps/cultural_infrastructure_map_context_layers/MapServer/27"
MAX_BYTES = 20_000_000

def get(url):
    with urllib.request.urlopen(url, timeout=60) as response:
        if not response.geturl().startswith("https://gis.london.gov.uk/"):
            raise ValueError("Unexpected redirect")
        raw = response.read(MAX_BYTES + 1)
    if len(raw) > MAX_BYTES:
        raise ValueError("Response too large")
    data = json.loads(raw)
    if "error" in data:
        raise ValueError(str(data["error"]))
    return data, hashlib.sha256(raw).hexdigest()

def validate(layer, result):
    if layer.get("name", "").casefold() != "street markets":
        raise ValueError("Wrong layer")
    if result.get("exceededTransferLimit"):
        raise ValueError("Incomplete result; pagination required")
    features = result.get("features")
    if not isinstance(features, list) or not features:
        raise ValueError("Missing features")
    if result.get("spatialReference", {}).get("wkid") != 4326:
        raise ValueError("Unexpected output CRS")
    return [{"name": f.get("attributes", {}).get("market_name"),
             "attributes": f.get("attributes"), "geometry": f.get("geometry")}
            for f in features]

def main():
    p = argparse.ArgumentParser(description=__doc__)
    p.add_argument("--output", required=True, type=Path)
    a = p.parse_args()
    observations = []
    def retrieve(url, field):
        observed_at = datetime.now(timezone.utc).isoformat()
        try:
            data, sha = get(url)
            observations.append({"url": url, "consultedAt": observed_at, "consultedOn": observed_at[:10], "field": field, "sourceRole": "official GLA GIS", "outcome": "retrieved-json", "sha256": sha, "observedValue": {"name": data.get("name"), "geometryType": data.get("geometryType"), "copyrightText": data.get("copyrightText"), "featureCount": len(data["features"]) if isinstance(data.get("features"), list) else None}})
            return data, sha
        except (OSError, ValueError, KeyError) as exc:
            observations.append({"url": url, "consultedAt": observed_at, "consultedOn": observed_at[:10], "field": field, "sourceRole": "official GLA GIS", "outcome": "retrieval-failed", "observedValue": None, "error": str(exc)[:1000]})
            return None, None
    layer, layer_sha = retrieve(LAYER + "?f=json", "layer metadata")
    query = LAYER + "/query?" + urlencode({"where": "1=1", "outFields": "*",
                "returnGeometry": "true", "outSR": "4326", "f": "json"})
    result, sha = retrieve(query, "coordinate dataset")
    if layer is None or result is None:
        report = {"status": "retrieval-incomplete", "observations": observations, "features": [], "decision": "No coordinate promotion; retain retrieval failures."}
        a.output.write_text(json.dumps(report, indent=2) + "\n", encoding="utf-8")
        print(json.dumps(report))
        return
    try:
        features = validate(layer, result)
    except (ValueError, KeyError, TypeError) as exc:
        report = {"status": "validation-failed", "observations": observations, "features": [], "error": str(exc), "decision": "No coordinate promotion; dataset did not pass validation."}
        a.output.write_text(json.dumps(report, indent=2) + "\n", encoding="utf-8")
        print(json.dumps(report))
        return
    report = {"status": "review-only", "generatedAt": datetime.now(timezone.utc).isoformat(),
              "layerUrl": LAYER, "layerSha256": layer_sha, "queryUrl": query,
              "querySha256": sha, "geometryType": result.get("geometryType"),
              "spatialReference": result["spatialReference"],
              "copyrightText": layer.get("copyrightText"), "description": layer.get("description"),
              "observations": observations,
              "decision": "Review only; layer-specific reuse licence and venue identity must be established before coordinate promotion.",
              "features": features}
    a.output.write_text(json.dumps(report, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
    print(json.dumps({"count": len(features), "geometryType": report["geometryType"],
                      "sha256": sha, "copyrightText": report["copyrightText"]}))
    for feature in features:
        geom = feature["geometry"] or {}
        print(json.dumps({"name": feature["name"], "point": {k: geom[k] for k in ("x", "y") if k in geom}}))

if __name__ == "__main__":
    main()
