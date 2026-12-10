"""Verify and stage generated GB postcode assets; never deploy or modify the checkout."""
import argparse
import hashlib
import json
import math
import re
import tempfile
import shutil
from pathlib import Path
from datetime import date

OUTWARD = re.compile(r"^(?:GIR|[A-PR-UWYZ][A-HK-Y]?\d[A-Z\d]?)$")
INWARD = re.compile(r"^\d[ABD-HJLNP-UW-Z]{2}$")
SHA = re.compile(r"^[0-9a-f]{64}$")
# Conservative project budget, below both hosting providers' limits.
MAX_FILES = 4000
MAX_TOTAL = 100_000_000
MAX_SHARD = 250_000

def read_json(path):
    return json.loads(path.read_text(encoding="utf-8"))

def digest(path):
    return hashlib.sha256(path.read_bytes()).hexdigest()

def validate(source, report):
    manifest_path = source / "manifest.json"
    manifest = read_json(manifest_path)
    version = manifest["release"]
    if date.fromisoformat(version).isoformat() != version or version != report["snapshotIngestedOn"]:
        raise ValueError("Snapshot version mismatch")
    codes = manifest["outwardCodes"]
    if (manifest.get("schemaVersion") != 1 or not isinstance(codes, list) or not codes
            or any(not isinstance(c, str) or not OUTWARD.fullmatch(c) or c.startswith("BT") for c in codes)
            or sorted(set(codes)) != codes):
        raise ValueError("Invalid or unsupported outward codes")
    if len(codes) != report["shards"] or len(codes) + 3 > MAX_FILES:
        raise ValueError("Shard count mismatch or budget exceeded")
    expected = {"manifest.json", *(version + "/" + c + ".json" for c in codes)}
    actual = {p.relative_to(source).as_posix() for p in source.rglob("*") if p.is_file()}
    if actual != expected or any(p.is_symlink() for p in source.rglob("*")):
        raise ValueError("Unexpected, missing or symlinked asset")
    files = {"manifest.json": digest(manifest_path)}
    total = manifest_path.stat().st_size
    usable = nulls = 0
    largest = 0
    for code in codes:
        relative = version + "/" + code + ".json"
        path = source / relative
        size = path.stat().st_size
        if size > MAX_SHARD:
            raise ValueError("Shard exceeds project budget")
        total += size
        largest = max(largest, size)
        shard = read_json(path)
        if (shard.get("schemaVersion") != 1 or shard.get("release") != version
                or shard.get("outward") != code or not isinstance(shard.get("units"), dict) or not shard["units"]):
            raise ValueError("Malformed shard: " + code)
        for inward, point in shard["units"].items():
            if not INWARD.fullmatch(inward):
                raise ValueError("Invalid inward code")
            if point is None:
                nulls += 1
                continue
            if (not isinstance(point, list) or len(point) != 2
                    or any(type(v) not in (int, float) or not math.isfinite(v) for v in point)
                    or not (49 <= point[0] <= 61.5 and -9.5 <= point[1] <= 2.5)):
                raise ValueError("Invalid GB point")
            usable += 1
        files[relative] = digest(path)
    if (total != report["totalBytes"] or total > MAX_TOTAL or largest != report["largestShardBytes"]
            or usable != report["usableUnits"] or nulls != report["nullUnits"]
            or usable + nulls != report["postcodeUnits"]):
        raise ValueError("Generated bundle does not match build report or budget")
    if (not SHA.fullmatch(report["sourceSha256"]) or not SHA.fullmatch(report["gridSha256"])
            or not 0 <= report["transformAccuracyMetres"] <= 2
            or not report["sourceLicenceText"].strip()):
        raise ValueError("Missing source, grid or licence provenance")
    return {"schemaVersion": 1, "scope": "Great Britain only; release candidate, not deployed",
            "release": version, "sourceSha256": report["sourceSha256"], "gridSha256": report["gridSha256"],
            "transformAccuracyMetres": report["transformAccuracyMetres"], "postcodeUnits": usable + nulls,
            "usableUnits": usable, "nullUnits": nulls, "assetBytesBeforeMetadata": total,
            "shards": len(codes), "files": files}

def stage(source, report, destination):
    if destination.exists():
        raise ValueError("Staging directory must be new")
    provenance = validate(source, report)
    shutil.copytree(source, destination)
    licence_path = destination / "licence.txt"
    licence_path.write_text(report["sourceLicenceText"], encoding="utf-8")
    provenance["files"]["licence.txt"] = digest(licence_path)
    (destination / "provenance.json").write_text(json.dumps(provenance, sort_keys=True, indent=2) + "\n", encoding="utf-8")
    if sum(p.stat().st_size for p in destination.rglob("*") if p.is_file()) > MAX_TOTAL:
        raise ValueError("Staged bundle exceeds project budget")
    return {k: v for k, v in provenance.items() if k != "files"}

def self_test():
    with tempfile.TemporaryDirectory() as tmp:
        root = Path(tmp)
        src = root / "source"
        version = "2026-12-10"
        (src / version).mkdir(parents=True)
        m = src / "manifest.json"
        m.write_text(json.dumps({"schemaVersion": 1, "release": version, "outwardCodes": ["SW1A"]}), encoding="utf-8")
        s = src / version / "SW1A.json"
        s.write_text(json.dumps({"schemaVersion": 1, "release": version, "outward": "SW1A",
                                "units": {"1AA": [51.5, -0.1], "2AA": None}}), encoding="utf-8")
        report = {"snapshotIngestedOn": version, "shards": 1, "totalBytes": m.stat().st_size + s.stat().st_size,
                  "largestShardBytes": s.stat().st_size, "postcodeUnits": 2, "usableUnits": 1, "nullUnits": 1,
                  "sourceSha256": "a" * 64, "gridSha256": "b" * 64, "transformAccuracyMetres": 1,
                  "sourceLicenceText": "Synthetic test copyright notice"}
        result = stage(src, report, root / "staged")
        assert result["postcodeUnits"] == 2
        assert (root / "staged" / "licence.txt").read_text() == report["sourceLicenceText"]
        assert read_json(root / "staged" / "provenance.json")["files"][version + "/SW1A.json"] == digest(s)
        for bad in [{**report, "usableUnits": 2}, {**report, "transformAccuracyMetres": -1},
                    {**report, "sourceSha256": "invalid"}]:
            try:
                validate(src, bad)
            except ValueError:
                pass
            else:
                raise AssertionError("Invalid build report accepted")
        (src / "extra.json").write_text("{}")
        try:
            validate(src, report)
        except ValueError:
            pass
        else:
            raise AssertionError("Unexpected asset accepted")
    print("Postcode staging fixture passed")

if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--self-test", action="store_true")
    parser.add_argument("--source", type=Path)
    parser.add_argument("--report", type=Path)
    parser.add_argument("--destination", type=Path)
    args = parser.parse_args()
    if args.self_test:
        self_test()
    if args.source:
        if not args.report or not args.destination:
            parser.error("--source requires --report and --destination")
        print(json.dumps(stage(args.source, read_json(args.report), args.destination)))
    elif not args.self_test:
        parser.error("Select --self-test or --source")
