"""Verify an immutable staged postcode snapshot; no download or deployment."""
import argparse
import hashlib
import json
import tempfile
from pathlib import Path
from stage_postcodes import MAX_FILES, MAX_TOTAL, MAX_SHARD, SHA, OUTWARD, digest, read_json, stage
from datetime import date

def verify_snapshot(root, expected=None):
    if root.is_symlink() or not root.is_dir():
        raise ValueError("Expected a real snapshot directory")
    paths = list(root.rglob("*"))
    if any(p.is_symlink() or not (p.is_dir() or p.is_file()) for p in paths):
        raise ValueError("Symlinks or special files are not allowed")
    files = {p.relative_to(root).as_posix(): p for p in paths if p.is_file()}
    if len(files) > MAX_FILES or sum(p.stat().st_size for p in files.values()) > MAX_TOTAL:
        raise ValueError("Snapshot exceeds project budget")
    provenance_path = files["provenance.json"]
    identity = digest(provenance_path)
    if expected is not None and (not SHA.fullmatch(expected) or identity != expected):
        raise ValueError("Snapshot identity differs from reviewed digest")
    provenance = read_json(provenance_path)
    version = provenance["release"]
    if provenance["schemaVersion"] != 1 or date.fromisoformat(version).isoformat() != version:
        raise ValueError("Invalid provenance version")
    if not all(SHA.fullmatch(provenance[key]) for key in ("sourceSha256", "gridSha256")):
        raise ValueError("Missing source/grid digest")
    manifest = read_json(files["manifest.json"])
    codes = manifest["outwardCodes"]
    if (manifest["schemaVersion"] != 1 or manifest["release"] != version or not codes
            or not isinstance(codes, list) or any(not isinstance(c,str) or not OUTWARD.fullmatch(c)
                                                or c.startswith("BT") for c in codes)
            or codes != sorted(set(codes)) or len(codes) != provenance["shards"]):
        raise ValueError("Manifest does not describe a supported snapshot")
    expected_files = {"manifest.json", "licence.txt", *(version + "/" + code + ".json" for code in codes)}
    digests = provenance["files"]
    if set(digests) != expected_files or set(files) != expected_files | {"provenance.json"}:
        raise ValueError("Unexpected or missing snapshot assets")
    if not files["licence.txt"].read_text(encoding="utf-8").strip():
        raise ValueError("Missing licence")
    for name, sha in digests.items():
        if not SHA.fullmatch(sha) or digest(files[name]) != sha:
            raise ValueError("Asset checksum mismatch: " + name)
        if name.startswith(version + "/") and files[name].stat().st_size > MAX_SHARD:
            raise ValueError("Shard exceeds project budget")
    if sum(files[name].stat().st_size for name in expected_files - {"licence.txt"}) != provenance["assetBytesBeforeMetadata"]:
        raise ValueError("Snapshot asset size mismatch")
    return {"schemaVersion": 1, "snapshotId": "sha256:" + identity, "provenanceSha256": identity,
            "release": version, "sourceSha256": provenance["sourceSha256"],
            "gridSha256": provenance["gridSha256"], "files": len(files),
            "bytes": sum(p.stat().st_size for p in files.values())}

def self_test():
    with tempfile.TemporaryDirectory() as tmp:
        root = Path(tmp)
        source = root / "source"
        release = "2026-12-10"
        (source / release).mkdir(parents=True)
        manifest = source / "manifest.json"
        manifest.write_text(json.dumps({"schemaVersion": 1, "release": release, "outwardCodes": ["SW1A"]}))
        shard = source / release / "SW1A.json"
        def write_point(latitude):
            shard.write_text(json.dumps({"schemaVersion": 1, "release": release, "outward": "SW1A",
                                         "units": {"1AA": [latitude, -0.1]}}))
        write_point(51.5)
        def make_report():
            return {"snapshotIngestedOn": release, "shards": 1, "totalBytes": manifest.stat().st_size + shard.stat().st_size,
                    "largestShardBytes": shard.stat().st_size, "postcodeUnits": 1, "usableUnits": 1, "nullUnits": 0,
                    "sourceSha256": "a"*64, "gridSha256": "b"*64, "transformAccuracyMetres": 1,
                    "sourceLicenceText": "Synthetic licence"}
        a, b, c = (root / name for name in ("a","b","c"))
        stage(source, make_report(), a)
        stage(source, make_report(), b)
        approved = verify_snapshot(a)["provenanceSha256"]
        assert verify_snapshot(b, approved)["provenanceSha256"] == approved
        write_point(51.6)
        stage(source, make_report(), c)
        assert verify_snapshot(c)["provenanceSha256"] != approved
        def rejected(directory, expected):
            try:
                verify_snapshot(directory, expected)
            except (ValueError, KeyError):
                return
            raise AssertionError("Untrusted snapshot accepted")
        rejected(c, approved)
        (b / release / "SW1A.json").write_text("{}")
        rejected(b, approved)
        (a / "extra.json").write_text("{}")
        rejected(a, approved)
        (a / "extra.json").unlink()
        (a / "licence.txt").unlink()
        rejected(a, approved)
    print("Immutable snapshot fixture passed")

if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--self-test", action="store_true")
    parser.add_argument("--snapshot", type=Path)
    parser.add_argument("--expected-sha256")
    parser.add_argument("--report", type=Path)
    args = parser.parse_args()
    if args.self_test:
        self_test()
    if args.snapshot:
        report = verify_snapshot(args.snapshot, args.expected_sha256)
        payload = json.dumps(report, sort_keys=True, indent=2) + "\n"
        if args.report:
            args.report.write_text(payload, encoding="utf-8")
        print(payload)
    elif not args.self_test:
        parser.error("Select --self-test or --snapshot")
