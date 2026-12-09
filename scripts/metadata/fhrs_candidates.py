"""Review-only FHRS candidate extraction; never modifies event data."""
import argparse
import hashlib
import json
import math
import re
import unicodedata
import urllib.request
import xml.etree.ElementTree as ET
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
SOURCES = {
    "E09000007": ("Camden", "https://ratings.food.gov.uk/api/open-data-files/FHRS506en-GB.xml"),
    "E09000030": ("Tower Hamlets", "https://ratings.food.gov.uk/api/open-data-files/FHRS530en-GB.xml"),
}
POSTCODE = re.compile(r"\b([A-Z]{1,2}\d[A-Z\d]?\s*\d[A-Z]{2})\b", re.I)
MAX_BYTES = 32 * 1024 * 1024

def norm(value):
    value = unicodedata.normalize("NFKD", value or "").casefold()
    value = "".join(c for c in value if not unicodedata.combining(c))
    return " ".join(re.findall(r"[a-z0-9]+", value))

def postcodes(value):
    return {re.sub(r"\s+", "", m.upper()) for m in POSTCODE.findall(value or "")}

def candidates(catalog, xml, borough, authority, url):
    if len(xml) > MAX_BYTES or b"<!DOCTYPE" in xml.upper():
        raise ValueError("Unexpected XML input")
    root = ET.fromstring(xml)
    establishments = root.findall(".//EstablishmentDetail")
    if not establishments:
        raise ValueError("No FHRS EstablishmentDetail elements")
    by_postcode = {}
    for row in establishments:
        get = lambda key: (row.findtext(key) or "").strip()
        if norm(get("LocalAuthorityName")) != norm(authority):
            continue
        name = get("BusinessName")
        if len(norm(name).split()) < 2:
            continue
        kind = norm(get("BusinessType"))
        if any(word in kind for word in ("mobile", "private", "home caterer")):
            continue
        address = [get("AddressLine" + str(n)) for n in range(1, 5)]
        address = [line for line in address if line]
        postcode = get("PostCode")
        codes = postcodes(postcode)
        identifier = get("FHRSID")
        if not address or len(codes) != 1 or not identifier.isdigit():
            continue
        try:
            lat = float(get("Geocode/Latitude"))
            lon = float(get("Geocode/Longitude"))
        except ValueError:
            continue
        if not (math.isfinite(lat) and math.isfinite(lon) and 51.2 <= lat <= 51.8 and -0.6 <= lon <= 0.4):
            continue
        entry = {"fhrsId": identifier, "businessName": name, "businessType": get("BusinessType"),
                 "address": address, "postcode": postcode, "point": {"latitude": lat, "longitude": lon}}
        by_postcode.setdefault(next(iter(codes)), []).append(entry)

    result = []
    eligible = 0
    for event_id, event in sorted(catalog.items()):
        g = event.get("geography") or {}
        location = event.get("location") or ""
        b = g.get("borough") or {}
        codes = postcodes(location)
        if (g.get("location") != location or b.get("id") != borough or
            b.get("verification") != "verified" or g.get("boroughs") or
            g.get("coordinates") or len(codes) != 1 or " or " in location.casefold()):
            continue
        eligible += 1
        names = [" " + norm(location) + " ", " " + norm(event.get("name")) + " "]
        matches = []
        for entry in by_postcode.get(next(iter(codes)), []):
            needle = " " + norm(entry["businessName"]) + " "
            if any(needle in haystack for haystack in names):
                matches.append(entry)
        if matches:
            result.append({"eventId": event_id, "location": location, "boroughId": borough,
                           "status": "review-only", "sourceUrl": url,
                           "candidates": sorted(matches, key=lambda x: x["fhrsId"])})
    return {"establishments": len(establishments), "eligibleCatalogueRecords": eligible,
            "records": result}

def download(url):
    req = urllib.request.Request(url, headers={"User-Agent": "LondonCalendarMetadataResearch/1.0"})
    with urllib.request.urlopen(req, timeout=45) as response:
        if not response.geturl().startswith("https://ratings.food.gov.uk/"):
            raise ValueError("Unexpected FHRS redirect")
        raw = response.read(MAX_BYTES + 1)
        if len(raw) > MAX_BYTES:
            raise ValueError("FHRS extract exceeds size limit")
        return raw

def self_test():
    event = {"name": "Example Hall Fair", "location": "Example Hall, London NW1 1AA",
             "geography": {"location": "Example Hall, London NW1 1AA",
                           "borough": {"id": "E09000007", "verification": "verified"}}}
    def row(identifier, name, postcode, kind="Other catering premises", lat="51.5"):
        return f"""<EstablishmentDetail><FHRSID>{identifier}</FHRSID><BusinessName>{name}</BusinessName>
        <LocalAuthorityName>Camden</LocalAuthorityName><BusinessType>{kind}</BusinessType>
        <AddressLine1>Example Hall</AddressLine1><PostCode>{postcode}</PostCode>
        <Geocode><Latitude>{lat}</Latitude><Longitude>-0.12</Longitude></Geocode></EstablishmentDetail>"""
    xml = ("<FHRSEstablishment><EstablishmentCollection>" +
           row(1, "Example Hall", "NW1 1AA") + row(2, "Example Hall", "NW1 1AB") +
           row(3, "Example Hall", "NW1 1AA", "Mobile caterer") +
           row(4, "Example Hall", "NW1 1AA", lat="NaN") +
           row(5, "Other Hall", "NW1 1AA") +
           row(6, "Example Hall", "NW1 1AA") +
           "</EstablishmentCollection></FHRSEstablishment>").encode()
    catalog = {"good": event, "wrong-location": {**event, "location": "Other venue NW1 1AA"},
               "already-known": {**event, "geography": {**event["geography"], "coordinates": {"latitude": 51.5}}}}
    out = candidates(catalog, xml, "E09000007", "Camden", "https://example.com")
    assert out["eligibleCatalogueRecords"] == 1
    assert len(out["records"]) == 1
    assert [c["fhrsId"] for c in out["records"][0]["candidates"]] == ["1", "6"]
    assert out["records"][0]["status"] == "review-only"
    assert "coordinates" not in catalog["good"]["geography"]
    print("FHRS candidate fixture passed")

def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--self-test", action="store_true")
    parser.add_argument("--download", action="store_true")
    parser.add_argument("--output", type=Path)
    args = parser.parse_args()
    if args.self_test:
        self_test()
    if not args.download:
        if not args.self_test:
            parser.error("Select --self-test or --download")
        return
    if not args.output:
        parser.error("--download requires --output")
    catalog = json.loads((ROOT / "data/event-catalog.json").read_text(encoding="utf-8"))
    report = {"schemaVersion": 1, "status": "review-only", "sources": [], "errors": [],
              "licence": "https://ratings.food.gov.uk/terms-and-conditions"}
    for borough, (authority, url) in SOURCES.items():
        try:
            raw = download(url)
            result = candidates(catalog, raw, borough, authority, url)
            report["sources"].append({"boroughId": borough, "authority": authority, "url": url,
                                      "sha256": hashlib.sha256(raw).hexdigest(), **result})
        except (OSError, ValueError, ET.ParseError) as exc:
            report["errors"].append({"boroughId": borough, "url": url, "error": str(exc)})
    args.output.parent.mkdir(parents=True, exist_ok=True)
    args.output.write_text(json.dumps(report, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
    print(json.dumps({"sources": len(report["sources"]), "errors": report["errors"],
                      "candidateRecords": sum(len(s["records"]) for s in report["sources"])}))
    if report["errors"]:
        raise SystemExit(1)

if __name__ == "__main__":
    main()
