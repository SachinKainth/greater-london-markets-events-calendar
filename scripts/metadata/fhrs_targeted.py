"""Review-only lookup of selected public venue records. No automatic promotion."""
import argparse
import hashlib
import json
import math
import time
from urllib.error import HTTPError, URLError
import xml.etree.ElementTree as ET
from pathlib import Path
from datetime import datetime, timezone
from concurrent.futures import ThreadPoolExecutor
from fhrs_candidates import AUTHORITIES, DIRECTORY, discover_sources, download, norm, MAX_BYTES

TARGETS = {
    "E09000011": {
        "1845945": "National Maritime Museum - Parkside Shake Bar",
        "1852859": "National Maritime Museum - Ocean Court Cafe",
    },
    "E09000012": {
        "469632": "Abney Public Hall",
        "1691749": "Netil Market",
        "1845139": "Netil Market",
        "1172571": "Netil Market",
    },
    "E09000007": {
        "964217": "Hampstead Community Centre",
        "1858013": "Hampstead Community Centre",
        "1768428": "Camden Lock Place Market",
        "1989689": "Camden Lock Place Market",
        "1989690": "Camden Lock Place Market",
        "1556625": "Camden Lock Place Market",
    },
    "E09000019": {
        "1456328": "Nags Head Covered Market",
        "1788548": "Nags Head Covered Market",
        "1439877": "Nags Head Covered Market",
        "1745251": "Nags Head Covered Market",
    },
    "E09000014": {
        "1839439": "Seven Sisters Market indoor premises",
        "1895480": "Seven Sisters Market outdoor premises",
    },
    "E09000015": {
        "1913684": "South Harrow Market",
        "1279006": "South Harrow Market",
        "1717838": "South Harrow Market",
        "1958181": "South Harrow Market",
    },
    "E09000013": {
        "346164": "Shepherd's Bush Market",
        "1276166": "Shepherd's Bush Market",
        "345777": "Shepherd's Bush Market",
    },
    "E09000033": {"412360": "Alfies Antique Market"},
    "E09000002": {"1700568": "Barking Learning Centre", "1407649": "Barking Learning Centre"},
    "E09000028": {
        "1983610": "Dulwich Picture Gallery - combined cafe and canteen",
        "1784720": "Deal Porter Square",
        "1983620": "Deal Porter Square",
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

def download_with_retry(url, fetch=download, sleep=time.sleep):
    """Retry transient transport failures, not invalid data or permanent HTTP errors."""
    for attempt in range(3):
        try:
            return fetch(url)
        except HTTPError as exc:
            if exc.code not in (429, 500, 502, 503, 504) or attempt == 2:
                raise
        except (URLError, TimeoutError):
            if attempt == 2:
                raise
        delay = 5 * (2 ** attempt)
        print(f"Transient FHRS download failure for {url}; retry in {delay}s", flush=True)
        sleep(delay)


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
    attempts = []
    delays = []
    def transient(url):
        attempts.append(url)
        if len(attempts) < 3:
            raise HTTPError(url, 504, "Gateway timeout", {}, None)
        return raw
    assert download_with_retry("https://ratings.food.gov.uk/test", transient, delays.append) == raw
    assert len(attempts) == 3 and delays == [5, 10]
    for code, expected_delays in [(404, []), (503, [5, 10])]:
        delays.clear()
        def failing(url):
            raise HTTPError(url, code, "Fixture error", {}, None)
        try:
            download_with_retry("https://ratings.food.gov.uk/test", failing, delays.append)
        except HTTPError as exc:
            assert exc.code == code and delays == expected_delays
        else:
            raise AssertionError("Accepted failed download")
    print("Targeted FHRS fixture passed")

def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--self-test", action="store_true")
    parser.add_argument("--output", type=Path)
    parser.add_argument("--borough", action="append", choices=sorted(TARGETS),
                        help="Limit lookup to these boroughs; omit for all targets")
    args = parser.parse_args()
    if args.self_test:
        self_test()
    if not args.output:
        if not args.self_test:
            parser.error("Provide --output or --self-test")
        return
    selected = sorted(set(args.borough or TARGETS))
    sources = discover_sources(download_with_retry(DIRECTORY).decode("utf-8"),
                               {key: AUTHORITIES[key] for key in selected})
    def run(item):
        borough, (authority, url) = item
        raw = download_with_retry(url)
        return {"boroughId": borough, "authority": authority, "url": url,
                "sha256": hashlib.sha256(raw).hexdigest(), **extract(raw, authority, TARGETS[borough])}
    with ThreadPoolExecutor(max_workers=2) as pool:
        results = list(pool.map(run, sorted(sources.items())))
    report = {"schemaVersion": 1, "status": "review-only",
              "generatedAt": datetime.now(timezone.utc).isoformat(),
              "licence": "https://ratings.food.gov.uk/terms-and-conditions", "sources": results}
    args.output.write_text(json.dumps(report, indent=2) + "\n", encoding="utf-8")
    print(json.dumps(report, ensure_ascii=False))

if __name__ == "__main__":
    main()
