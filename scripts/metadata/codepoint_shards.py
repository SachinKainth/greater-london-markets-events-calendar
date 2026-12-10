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
from pyproj import datadir, network, __version__ as pyproj_version, proj_version_str
from pyproj.transformer import TransformerGroup

POSTCODE = re.compile(r"^(?:GIR0AA|[A-PR-UWYZ][A-HK-Y]?\d[A-Z\d]?\d[ABD-HJLNP-UW-Z]{2})$")
MEMBER = re.compile(r"(?:^|/)data/csv/[a-z]{1,2}\.csv$", re.I)
QUALITY = {10, 20, 30, 40, 50, 60, 90}
USABLE = {10, 20, 30}
COUNTRIES = {"E92000001", "S92000003", "W92000004"}
SOURCE_URL = "https://api.os.uk/downloads/v1/products/CodePointOpen/downloads?area=GB&format=CSV&redirect="
GRID = "uk_os_OSTN15_NTv2_OSGBtoETRS.tif"
GRID_URL = "https://cdn.proj.org/" + GRID
MAX_EXPANDED = 500 * 1024 * 1024

def packed(value):
    return (json.dumps(value, separators=(",", ":"), sort_keys=True, ensure_ascii=False) + "\n").encode()

def sha256(path):
    digest = hashlib.sha256()
    with path.open("rb") as handle:
        for block in iter(lambda: handle.read(1024 * 1024), b""):
            digest.update(block)
    return digest.hexdigest()

def select_transform():
    # Never allow network grids or a silent lower-accuracy fallback in a build.
    network.set_network_enabled(False)
    group = TransformerGroup("EPSG:27700", "EPSG:4326", always_xy=True, allow_ballpark=False)
    if not group.best_available or not group.transformers:
        raise ValueError("Best available British National Grid transformation requires OSTN15")
    transformer = group.transformers[0]
    if GRID not in transformer.definition or not (0 <= transformer.accuracy <= 2):
        raise ValueError("Expected OSTN15 transformation with stated accuracy no worse than 2 m")
    locations = [Path(directory) / GRID for directory in
                 [*datadir.get_data_dir().split(__import__("os").pathsep), datadir.get_user_data_dir()]]
    grid = next((path for path in locations if path.is_file()), None)
    if grid is None:
        raise ValueError("Cannot establish local OSTN15 grid provenance")
    return transformer, sha256(grid)

def decode_licence(raw):
    try:
        return raw.decode("utf-8-sig")
    except UnicodeDecodeError:
        # Some official archives carry Windows-1252 copyright notices.
        return raw.decode("cp1252")

def build(archive, destination, version, fixture=False, expected_source=None, expected_grid=None):
    if datetime.date.fromisoformat(version).isoformat() != version:
        raise ValueError("Invalid snapshot version")
    if destination.exists():
        raise ValueError("Output directory must be new")
    source_hash = sha256(archive)
    if expected_source is not None and source_hash != expected_source:
        raise ValueError("Source archive digest does not match pinned input")
    transform, grid_hash = select_transform()
    if expected_grid is not None and grid_hash != expected_grid:
        raise ValueError("Transformation grid digest does not match pinned input")
    units = collections.defaultdict(dict)
    counts = collections.Counter()
    with zipfile.ZipFile(archive) as z:
        members = [x for x in z.infolist() if not x.is_dir() and MEMBER.search(x.filename)]
        licences = [x for x in z.infolist() if not x.is_dir() and Path(x.filename).name.lower() == "licence.txt"]
        if not members or len(licences) != 1 or licences[0].file_size > 65536:
            raise ValueError("Expected Code-Point CSV files and a single licence.txt")
        if sum(x.file_size for x in members) > MAX_EXPANDED:
            raise ValueError("Unexpected expanded archive size")
        licence = decode_licence(z.read(licences[0]))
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
                        lon, lat = transform.transform(east, north, errcheck=True)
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
            "snapshotIngestedOn": version, "sourceUrl": SOURCE_URL, "sourceSha256": source_hash,
            "sourceLicenceText": licence, "csvFiles": len(members), "postcodeUnits": total,
            "qualityCounts": dict(sorted(counts.items())), "usableUnits": sum(counts[q] for q in USABLE),
            "nullUnits": sum(counts[q] for q in QUALITY - USABLE), "shards": len(sizes),
            "totalBytes": sum(sizes) + len(manifest), "largestShardBytes": max(sizes),
            "estimatedGzipBytes": sum(compressed) + len(gzip.compress(manifest, mtime=0)),
            "pyprojVersion": pyproj_version, "projVersion": proj_version_str,
            "transform": transform.description, "transformDefinition": transform.definition,
            "transformAccuracyMetres": transform.accuracy, "gridUrl": GRID_URL, "gridSha256": grid_hash}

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
        repeated = build(archive, root / "repeat", "2026-12-10", fixture=True,
                         expected_source=report["sourceSha256"], expected_grid=report["gridSha256"])
        assert repeated == report
        assert (root / "repeat/2026-12-10/SO16.json").read_bytes() == (root / "out/2026-12-10/SO16.json").read_bytes()
        for key in ("expected_source", "expected_grid"):
            try:
                build(archive, root / ("bad-" + key), "2026-12-10", fixture=True, **{key:"0"*64})
            except ValueError:
                assert not (root / ("bad-" + key)).exists()
            else:
                raise AssertionError("Expected pinned digest rejection")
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
        assert report["transformAccuracyMetres"] <= 2 and report["transformAccuracyMetres"] >= 0
        assert GRID in report["transformDefinition"] and len(report["gridSha256"]) == 64
        assert decode_licence(b"Copyright \xa9") == "Copyright ©"
        print("Code-Point build fixture passed")

def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--self-test", action="store_true")
    parser.add_argument("--archive", type=Path)
    parser.add_argument("--output", type=Path)
    parser.add_argument("--report", type=Path)
    parser.add_argument("--ingested-on")
    parser.add_argument("--expected-source-sha256")
    parser.add_argument("--expected-grid-sha256")
    args = parser.parse_args()
    pins = (args.ingested_on, args.expected_source_sha256, args.expected_grid_sha256)
    if any(pins) and (not all(pins) or not args.archive):
        parser.error("Pinned mode requires archive, ingestion date and both digests")
    if all(pins) and any(not re.fullmatch(r"[0-9a-f]{64}", value) for value in pins[1:]):
        parser.error("Expected lowercase SHA-256 digests")
    if args.self_test:
        self_test()
    if args.archive:
        if not args.output or not args.report:
            parser.error("--archive requires --output and --report")
        result = build(args.archive, args.output, args.ingested_on or datetime.datetime.now(datetime.timezone.utc).date().isoformat(),
                       expected_source=args.expected_source_sha256, expected_grid=args.expected_grid_sha256)
        args.report.write_bytes(packed(result))
        print(json.dumps({k:v for k,v in result.items() if k != "sourceLicenceText"}))
    elif not args.self_test:
        parser.error("Select --self-test or --archive")

if __name__ == "__main__":
    main()
