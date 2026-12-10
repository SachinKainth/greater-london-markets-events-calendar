"""Review-only council street-market records; do not automatically assign points."""
import argparse
import hashlib
import json
import urllib.request
from datetime import datetime, timezone
from pathlib import Path

BASE = "https://opendata.camden.gov.uk"
META = BASE + "/api/views/ikye-tidm"
DATA = BASE + "/resource/ikye-tidm.json?$limit=1000"

def fetch(url):
    with urllib.request.urlopen(url, timeout=45) as response:
        if not response.geturl().startswith(BASE + "/"):
            raise ValueError("Unexpected redirect")
        raw = response.read(10_000_001)
    if len(raw) > 10_000_000:
        raise ValueError("Response too large")
    return json.loads(raw), hashlib.sha256(raw).hexdigest()

def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--output", type=Path, required=True)
    args = parser.parse_args()
    metadata, metadata_sha = fetch(META)
    if metadata.get("id") != "ikye-tidm" or "markets" not in metadata.get("name", "").casefold():
        raise ValueError("Unexpected dataset")
    records, data_sha = fetch(DATA)
    if not isinstance(records, list) or not records or len(records) >= 1000:
        raise ValueError("Empty or potentially truncated data")
    columns = [{"name": c.get("name"), "field": c.get("fieldName"),
                "type": c.get("dataTypeName")} for c in metadata.get("columns", [])]
    # Keep only public location/geometry fields, not personal or trader information.
    fields = {c["field"] for c in columns if c["field"] and
              any(word in c["field"].lower() for word in ("location", "latitude", "longitude", "easting", "northing", "geometry", "point", "market", "postcode", "street"))}
    filtered = [{k: v for k, v in row.items() if k in fields} for row in records]
    report = {"schemaVersion": 1, "status": "review-only",
              "generatedAt": datetime.now(timezone.utc).isoformat(),
              "metadataUrl": META, "metadataSha256": metadata_sha,
              "dataUrl": DATA, "dataSha256": data_sha,
              "licenceMetadata": metadata.get("licenseId"),
              "licencePortal": BASE + "/",
              "columns": columns, "count": len(records), "records": filtered}
    args.output.write_text(json.dumps(report, indent=2) + "\n", encoding="utf-8")
    print(json.dumps({k: v for k, v in report.items() if k != "records"}))
    for row in filtered:
        print(json.dumps(row))

if __name__ == "__main__":
    main()
