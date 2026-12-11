"""Extract review-only Historic England NHLE point candidates by explicit list ID.

The listed asset is not necessarily the event footprint or visitor entrance.
Never modify production event data.
"""
import argparse
import hashlib
import json
import math
from datetime import datetime, timezone
from pathlib import Path
from urllib.parse import urlencode, urlsplit
from urllib.request import urlopen

LAYER = "https://services-eu1.arcgis.com/ZOdPfBS3aqqDYPUQ/ArcGIS/rest/services/National_Heritage_List_for_England_NHLE_v02_VIEW/FeatureServer/0"
LICENCE = "https://historicengland.org.uk/terms/website-terms-conditions/open-data-hub/"
MAX_BYTES = 2_000_000
TARGETS = {
    1066949: ("Covent Garden Market Building", ["coventGardenEastColonnadeMarket"]),
    1211481: ("National Maritime Museum", ["nmmLunarNewYear", "nmmOutAtSea"]),
    1268256: ("Alexandra Palace including former Alexandra Palace Station to North",
              ["freshArtFair", "mindBodySoulExperience", "londonFestivalRailwayModelling"]),
    1385543: ("Dulwich Picture Gallery and Mausoleum", ["slcDulwich"]),
}

def get(url):
    with urlopen(url, timeout=25) as response:
        target = urlsplit(response.geturl())
        if target.scheme != "https" or target.hostname != urlsplit(LAYER).hostname:
            raise ValueError("Unexpected redirect")
        raw = response.read(MAX_BYTES + 1)
    if len(raw) > MAX_BYTES:
        raise ValueError("Response too large")
    data = json.loads(raw)
    if not isinstance(data, dict) or "error" in data:
        raise ValueError("Invalid ArcGIS response")
    return data, hashlib.sha256(raw).hexdigest()

def validate_layer(data):
    if data.get("name") != "Listed Building points":
        raise ValueError("Wrong layer name")
    if data.get("geometryType") not in ("esriGeometryPoint", "esriGeometryMultipoint"):
        raise ValueError("Unexpected geometry type")
    if "ogl" not in data.get("copyrightText", "").casefold():
        raise ValueError("Layer no longer explicitly identifies OGL")

def points(geometry, geometry_type):
    if geometry_type == "esriGeometryMultipoint":
        values = geometry.get("points")
    elif geometry_type == "esriGeometryPoint":
        values = [[geometry.get("x"), geometry.get("y")]]
    else:
        raise ValueError("Unexpected geometry type")
    if not isinstance(values, list) or not values:
        raise ValueError("No points")
    for pair in values:
        if not isinstance(pair, list) or len(pair) != 2:
            raise ValueError("Invalid coordinate dimensions")
        if any(type(x) not in (int, float) or not math.isfinite(x) for x in pair):
            raise ValueError("Invalid coordinate")
        x, y = pair
        if not (-0.6 <= x <= 0.4 and 51.2 <= y <= 51.8):
            raise ValueError("Outside London sanity bounds")
    return values

def validate(data):
    if data.get("exceededTransferLimit"):
        raise ValueError("Truncated result")
    crs = data.get("spatialReference", {})
    if crs.get("wkid") != 4326 and crs.get("latestWkid") != 4326:
        raise ValueError("Unexpected CRS")
    features = data.get("features")
    if not isinstance(features, list):
        raise ValueError("Missing features")
    rows = []
    seen = set()
    for feature in features:
        attrs = feature["attributes"]
        ident = attrs["ListEntry"]
        if type(ident) is not int or ident not in TARGETS or ident in seen:
            raise ValueError("Unexpected or duplicate listed asset")
        seen.add(ident)
        name, events = TARGETS[ident]
        if attrs["Name"].casefold().strip() != name.casefold():
            raise ValueError("Unexpected asset name for " + str(ident))
        rows.append({"listEntry": ident, "name": attrs["Name"],
                     "candidateEventIds": events,
                     "listingUrl": "https://historicengland.org.uk/listing/the-list/list-entry/" + str(ident),
                     "sourcePointsLonLat": points(feature["geometry"], data["geometryType"]),
                     "decision": "review-only; verify event-specific footprint and point semantics"})
    if seen != set(TARGETS):
        raise ValueError("Missing requested listed assets")
    return sorted(rows, key=lambda row: row["listEntry"])

def self_test():
    import copy
    layer = {"name": "Listed Building points", "geometryType": "esriGeometryMultipoint",
             "copyrightText": "Released under OGL"}
    validate_layer(layer)
    fixture = {"geometryType": "esriGeometryMultipoint", "spatialReference": {"wkid": 4326},
               "features": [{"attributes": {"ListEntry": ident, "Name": name},
                             "geometry": {"points": [[-0.1, 51.5], [-0.11, 51.51]]}}
                            for ident, (name, _) in TARGETS.items()]}
    assert len(validate(fixture)) == 4
    assert len(validate(fixture)[0]["sourcePointsLonLat"]) == 2
    mutations = [
        lambda d: d.update(exceededTransferLimit=True),
        lambda d: d.update(spatialReference={"wkid": 27700}),
        lambda d: d["features"].pop(),
        lambda d: d["features"].append(copy.deepcopy(d["features"][0])),
        lambda d: d["features"][0]["attributes"].update(Name="Wrong asset"),
        lambda d: d["features"][0]["geometry"].update(points=[[0, 0]]),
        lambda d: d["features"][0]["geometry"].update(points=[]),
        lambda d: d["features"][0]["geometry"].update(points=[[True, 51.5]]),
    ]
    for change in mutations:
        bad = copy.deepcopy(fixture)
        change(bad)
        try:
            validate(bad)
        except ValueError:
            continue
        raise AssertionError("Invalid fixture accepted")
    try:
        validate_layer({**layer, "copyrightText": ""})
    except ValueError:
        pass
    else:
        raise AssertionError("Unlicensed layer accepted")
    print("NHLE synthetic validation tests passed")

def main():
    p = argparse.ArgumentParser(description=__doc__)
    p.add_argument("--self-test", action="store_true")
    p.add_argument("--output", type=Path)
    a = p.parse_args()
    if a.self_test:
        self_test()
        return
    if not a.output:
        p.error("--output is required")
    now = datetime.now(timezone.utc).isoformat()
    query = LAYER + "/query?" + urlencode({
        "where": "ListEntry IN (" + ",".join(str(i) for i in sorted(TARGETS)) + ")",
        "outFields": "ListEntry,Name,OBJECTID", "returnGeometry": "true",
        "outSR": "4326", "f": "json"})
    report = {"status": "review-only", "generatedAt": now, "licenceUrl": LICENCE,
              "attribution": "© Historic England 2026. Contains Ordnance Survey data © Crown copyright and database right 2026.",
              "observations": [], "candidates": [],
              "decision": "No production coordinate approval. Verify the dataset date and event-specific footprint before promotion."}
    def retrieve(url, field):
        at = datetime.now(timezone.utc).isoformat()
        obs = {"url": url, "consultedAt": at, "consultedOn": at[:10], "field": field,
               "sourceRole": "official Historic England spatial dataset"}
        report["observations"].append(obs)
        try:
            data, digest = get(url)
            obs.update(outcome="retrieved-json", sha256=digest, observedValue={
                "name": data.get("name"), "geometryType": data.get("geometryType"),
                "copyrightText": data.get("copyrightText"),
                "featureCount": len(data["features"]) if isinstance(data.get("features"), list) else None})
            return data
        except (OSError, ValueError, TypeError) as exc:
            obs.update(outcome="retrieval-failed", observedValue=None, error=str(exc)[:1000])
            raise
    try:
        layer = retrieve(LAYER + "?f=json", "layer metadata")
        validate_layer(layer)
        result = retrieve(query, "coordinate candidates")
        report["candidates"] = validate(result)
        report["layerCopyright"] = layer.get("copyrightText")
    except (OSError, ValueError, TypeError, KeyError) as exc:
        report["status"] = "incomplete"
        report["error"] = str(exc)[:1000]
    a.output.write_text(json.dumps(report, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
    print(json.dumps({"status": report["status"], "candidateCount": len(report["candidates"])}))
    if report["status"] != "review-only":
        raise SystemExit(1)

if __name__ == "__main__":
    main()
