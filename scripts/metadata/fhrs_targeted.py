"""Review-only lookup of selected public venue records. No automatic promotion."""
import argparse
import hashlib
import json
import math
import xml.etree.ElementTree as ET
from pathlib import Path
from datetime import datetime, timezone
from concurrent.futures import ThreadPoolExecutor
from fhrs_candidates import AUTHORITIES, DIRECTORY, discover_sources, download, norm, MAX_BYTES

TARGETS = {
    "E09000012": {
        "469632": "Abney Public Hall",
        "1691749": "Netil Market",
        "1845139": "Netil Market",
        "1172571": "Netil Market",
    },
    "E09000007": {
        "964217": "Hampstead Community Centre",
        "1858013": "Hampstead Community Centre",
    },
    "E09000019": {
        "1456328": "Nags Head Covered Market",
        "1788548": "Nags Head Covered Market",
        "1439877": "Nags Head Covered Market",
        "1745251": "Nags Head Covered Market",
    },
    "E09000033": {"412360": "Alfies Antique Market"},
    "E09000002": {"1700568": "Barking Learning Centre", "1407649": "Barking Learning Centre"},
    "E09000028": {
        "421390": "Glaziers Hall",
        "1980008": "Rye Lane Indoor Market",
        "1796394": "Rye Lane Indoor Market",
        "1874313": "Rye Lane Indoor Market",
        "1759855": "Rye Lane Indoor Market",
        "1856512": "The Blue Market",
        "1857596": "The Blue Market",
    },
}

def extract(raw, authority, wanted):
    if len(raw) > MAX_BYTES or b"<!DOCTYPE" in raw.upper():
        raise ValueError("Unexpected XML")
    rows = ET.fromstring(raw).findall(".//EstablishmentDetail")
    if not rows:
        raise ValueError("Missing establishment data")
    found = {}
    for row in rows:
        get = lambda key: (row.findtext(key) or "").strip()
        identifier = get("FHRSID")
        if identifier not in wanted:
            continue
        if identifier in found or norm(get("LocalAuthorityName")) != norm(authority):
            raise ValueError("Duplicate ID or authority mismatch")
        try:
            lat, lon = float(get("Geocode/Latitude")), float(get("Geocode/Longitude"))
            point = {"latitude": lat, "longitude": lon} if (math.isfinite(lat) and math.isfinite(lon)
                       and 51.2 <= lat <= 51.8 and -0.6 <= lon <= 0.4) else None
        except ValueError:
            point = None
        found[identifier] = {
            "fhrsId": identifier, "candidateVenue": wanted[identifier],
            "businessName": get("BusinessName"), "businessType": get("BusinessType"),
            "address": [get("AddressLine" + str(n)) for n in range(1, 5) if get("AddressLine" + str(n))],
            "postcode": get("PostCode"), "ratingDate": get("RatingDate"),
            "point": point, "status": "review-only",
        }
    return {"records": list(found.values()), "missingIds": sorted(set(wanted) - set(found))}

def self_test():
    raw = b"""<root><EstablishmentDetail><FHRSID>1</FHRSID><BusinessName>Example Hall</BusinessName>
    <LocalAuthorityName>Hackney</LocalAuthorityName><AddressLine1>Example Hall</AddressLine1>
    <Geocode><Latitude>51.5</Latitude><Longitude>-0.1</Longitude></Geocode>
    </EstablishmentDetail></root>"""
    report = extract(raw, "Hackney", {"1": "Example Hall", "2": "Missing"})
    assert report["records"][0]["point"] == {"latitude": 51.5, "longitude": -0.1}
    assert report["records"][0]["status"] == "review-only"
    assert report["missingIds"] == ["2"]
    assert extract(raw.replace(b"51.5", b"NaN"), "Hackney", {"1": "Example"})["records"][0]["point"] is None
    try:
        extract(raw, "Camden", {"1": "Example"})
    except ValueError:
        pass
    else:
        raise AssertionError("Accepted wrong authority")
    print("Targeted FHRS fixture passed")

def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--self-test", action="store_true")
    parser.add_argument("--output", type=Path)
    args = parser.parse_args()
    if args.self_test:
        self_test()
    if not args.output:
        if not args.self_test:
            parser.error("Provide --output or --self-test")
        return
    sources = discover_sources(download(DIRECTORY).decode("utf-8"),
                               {key: AUTHORITIES[key] for key in TARGETS})
    def run(item):
        borough, (authority, url) = item
        raw = download(url)
        return {"boroughId": borough, "authority": authority, "url": url,
                "sha256": hashlib.sha256(raw).hexdigest(), **extract(raw, authority, TARGETS[borough])}
    with ThreadPoolExecutor(max_workers=4) as pool:
        results = list(pool.map(run, sorted(sources.items())))
    report = {"schemaVersion": 1, "status": "review-only",
              "generatedAt": datetime.now(timezone.utc).isoformat(),
              "licence": "https://ratings.food.gov.uk/terms-and-conditions", "sources": results}
    args.output.write_text(json.dumps(report, indent=2) + "\n", encoding="utf-8")
    print(json.dumps(report, ensure_ascii=False))

if __name__ == "__main__":
    main()
