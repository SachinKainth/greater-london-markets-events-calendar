"""Build-only Code-Point Open GB postcode shards. Never publishes assets."""
import argparse
import collections
import csv
import datetime
import gzip
import hashlib
import io
import json
import math
import re
import tempfile
import zipfile
from pathlib import Path
from pyproj import Transformer, __version__ as pyproj_version, proj_version_str

POSTCODE = re.compile(r"^(?:GIR0AA|[A-PR-UWYZ][A-HK-Y]?\d[A-Z\d]?\d[ABD-HJLNP-UW-Z]{2})$")
MEMBER = re.compile(r"(?:^|/)data/csv/[a-z]{1,2}\.csv$", re.I)
QUALITY = {10, 20, 30, 40, 50, 60, 90}
USABLE = {10, 20, 30}
COUNTRIES = {"E92000001", "S92000003", "W92000004"}
SOURCE_URL = "https://api.os.uk/downloads/v1/products/CodePointOpen/downloads?area=GB&format=CSV&redirect="
TRANSFORM = Transformer.from_crs("EPSG:27700", "EPSG:4326", always_xy=True)
MAX_EXPANDED = 500 * 1024 * 1024

def packed(value):
    return (json.dumps(value, separators=(",", ":"), sort_keys=True, ensure_ascii=False) + "\n").encode()

def sha256(path):
    digest = hashlib.sha256()
    with path.open("rb") as handle:
        for block in iter(lambda: handle.read(1024 * 1024), b""):
            digest.update(block)
    return digest.hexdigest()

def build(archive, destination, version, fixture=False):
    if datetime.date.fromisoformat(version).isoformat() != version:
        raise ValueError("Invalid snapshot version")
    if destination.exists():
        raise ValueError("Output directory must be new")
    units = collections.defaultdict(dict)
    counts = collections.Counter()
    with zipfile.ZipFile(archive) as z:
        members = [x for x in z.infolist() if not x.is_dir() and MEMBER.search(x.filename)]
        licences = [x for x in z.infolist() if not x.is_dir() and Path(x.filename).name.lower() == "licence.txt"]
        if not members or len(licences) != 1 or licences[0].file_size > 65536:
            raise ValueError("Expected Code-Point CSV files and a single licence.txt")
        if sum(x.file_size for x in members) > MAX_EXPANDED:
            raise ValueError("Unexpected expanded archive size")
        licence = z.read(licences[0]).decode("utf-8-sig", errors="replace")
        if not licence.strip():
            raise ValueError("Empty source licence")
        for member in sorted(members, key=lambda x: x.filename):
            with z.open(member) as raw, io.TextIOWrapper(raw, encoding="utf-8-sig", newline="") as handle:
                for line, row in enumerate(csv.reader(handle), 1):
                    if len(row) != 10:
                        raise ValueError(f"Unexpected field count in {member.filename}:{line}")
                    code = re.sub(r"\s+", "", row[0]).upper()
                    pqi, east, north = map(int, row[1:4])
                    if not POSTCODE.fullmatch(code) or code.startswith("BT") or pqi not in QUALITY or row[4] not in COUNTRIES:
                        raise ValueError(f"Invalid postcode, quality or country in {member.filename}:{line}")
                    outward, inward = code[:-3], code[-3:]
                    if inward in units[outward]:
                        raise ValueError(f"Duplicate postcode in {member.filename}:{line}")
                    point = None
                    if pqi in USABLE:
                        if not (0 < east <= 700000 and 0 < north <= 1300000):
                            raise ValueError(f"Invalid BNG point in {member.filename}:{line}")
                        lon, lat = TRANSFORM.transform(east, north, errcheck=True)
                        if not (math.isfinite(lat) and math.isfinite(lon) and 49 <= lat <= 61.5 and -9.5 <= lon <= 2.5):
                            raise ValueError("Transformed location outside GB bounds")
                        point = [round(lat, 6), round(lon, 6)]
                    units[outward][inward] = point
                    counts[pqi] += 1
    total = sum(counts.values())
    if not fixture and (total < 1_000_000 or len(units) < 1000):
        raise ValueError("Incomplete GB source")
    folder = destination / version
    folder.mkdir(parents=True)
    sizes, compressed = [], []
    for outward, records in sorted(units.items()):
        payload = packed({"schemaVersion": 1, "release": version, "outward": outward, "units": records})
        (folder / (outward + ".json")).write_bytes(payload)
        sizes.append(len(payload))
        compressed.append(len(gzip.compress(payload, mtime=0)))
    manifest = packed({"schemaVersion": 1, "release": version, "outwardCodes": sorted(units)})
    (destination / "manifest.json").write_bytes(manifest)
    return {"schemaVersion": 1, "scope": "synthetic" if fixture else "GB build-only pilot",
            "snapshotIngestedOn": version, "sourceUrl": SOURCE_URL, "sourceSha256": sha256(archive),
            "sourceLicenceText": licence, "csvFiles": len(members), "postcodeUnits": total,
            "qualityCounts": dict(sorted(counts.items())), "usableUnits": sum(counts[q] for q in USABLE),
            "nullUnits": sum(counts[q] for q in QUALITY - USABLE), "shards": len(sizes),
            "totalBytes": sum(sizes) + len(manifest), "largestShardBytes": max(sizes),
            "estimatedGzipBytes": sum(compressed) + len(gzip.compress(manifest, mtime=0)),
            "pyprojVersion": pyproj_version, "projVersion": proj_version_str,
            "transform": TRANSFORM.description, "transformAccuracyMetres": TRANSFORM.accuracy}

def self_test():
    with tempfile.TemporaryDirectory() as tmp:
        root = Path(tmp)
        archive = root / "fixture.zip"
        row = '"SO16 0AS",10,437292,115542,"E92000001","E19000002","E18000009","E10000014","E07000093","E05012936"\n'
        null = '"SO16 0AT",90,0,0,"E92000001","","","","",""\n'
        def write(rows):
            with zipfile.ZipFile(archive, "w") as z:
                z.writestr("Data/CSV/so.csv", rows)
                z.writestr("Doc/licence.txt", "Synthetic test only")
        write(row + null)
        report = build(archive, root / "out", "2026-12-10", fixture=True)
        shard = json.loads((root / "out/2026-12-10/SO16.json").read_text())
        lat, lon = shard["units"]["0AS"]
        assert 50.9 < lat < 51.0 and -1.5 < lon < -1.4
        assert shard["units"]["0AT"] is None
        assert report["postcodeUnits"] == 2 and report["nullUnits"] == 1
        for name, bad in [("duplicate", row + row), ("quality", row.replace(",10,", ",99,")), ("fields", "invalid\n")]:
            write(bad)
            try:
                build(archive, root / name, "2026-12-10", fixture=True)
            except ValueError:
                pass
            else:
                raise AssertionError("Expected rejection: " + name)
        print("Code-Point build fixture passed")

def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--self-test", action="store_true")
    parser.add_argument("--archive", type=Path)
    parser.add_argument("--output", type=Path)
    parser.add_argument("--report", type=Path)
    args = parser.parse_args()
    if args.self_test:
        self_test()
    if args.archive:
        if not args.output or not args.report:
            parser.error("--archive requires --output and --report")
        result = build(args.archive, args.output, datetime.datetime.now(datetime.timezone.utc).date().isoformat())
        args.report.write_bytes(packed(result))
        print(json.dumps({k:v for k,v in result.items() if k != "sourceLicenceText"}))
    elif not args.self_test:
        parser.error("Select --self-test or --archive")

if __name__ == "__main__":
    main()
