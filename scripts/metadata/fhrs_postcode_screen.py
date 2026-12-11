"""Screen public venue coordinates against an immutable postcode reference.

Research only. A near match is a warning, never proof of coordinate origin;
a distant match is not verification. No visitor postcodes or writes to catalogue.
"""
import argparse
import hashlib
import json
import math
import re
import tempfile
from pathlib import Path

from consume_postcode_release import REPO, download, release_identity, validate_release
from package_postcode_snapshot import restore

POSTCODE = re.compile(r"(?<![A-Z0-9])([A-Z]{1,2}[0-9][A-Z0-9]?\s*[0-9][A-Z]{2})(?![A-Z0-9])", re.I)
WARNING_METRES = 5.0

def codes(value):
    return sorted({re.sub(r"\s+", "", match.upper()) for match in POSTCODE.findall(value or "")})

def valid(point):
    return isinstance(point, (list, tuple)) and len(point) == 2 and all(
        type(n) in (int, float) and math.isfinite(n) for n in point
    ) and -90 <= point[0] <= 90 and -180 <= point[1] <= 180

def distance(a, b):
    p, q = map(math.radians, (a[0], b[0]))
    h = math.sin((p-q)/2)**2 + math.cos(p)*math.cos(q)*math.sin(math.radians(a[1]-b[1])/2)**2
    return 6371008.8 * 2 * math.asin(math.sqrt(min(1, max(0, h))))

def point(record):
    return [record.get("latitude"), record.get("longitude")] if isinstance(record, dict) else None

def compare(coordinates, postcodes, lookup):
    if not valid(coordinates):
        return {"status": "no-valid-venue-point"}
    if len(postcodes) != 1:
        return {"status": "missing-or-ambiguous-postcode", "postcodes": postcodes}
    postcode = postcodes[0]
    ref = lookup(postcode)
    if not valid(ref):
        return {"status": "postcode-reference-unavailable", "postcode": postcode}
    metres = distance(coordinates, ref)
    return {"status": "near-postcode-reference" if metres <= WARNING_METRES else "not-near-reference",
            "postcode": postcode, "candidateLatLon": coordinates, "postcodeLatLon": ref,
            "distanceMetres": round(metres, 3)}

def screen(catalogue, targeted, lookup):
    candidates = []
    seen = set()
    for source in targeted["sources"]:
        for row in source["records"]:
            key = (source["boroughId"], row["fhrsId"])
            if key in seen:
                raise ValueError("Duplicate FHRS candidate")
            seen.add(key)
            candidates.append({"boroughId": key[0], "fhrsId": key[1],
                               "sourceUrl": source["url"], "sourceSha256": source["sha256"],
                               **compare(point(row.get("point")), codes(row.get("postcode")), lookup)})
    existing = []
    for event_id, row in sorted(catalogue.items()):
        g = row.get("geography") or {}
        c = g.get("coordinates") or {}
        source = c.get("source") or {}
        if c.get("verification") != "verified":
            continue
        if "ratings.food.gov.uk/" not in str(source.get("url", "")).lower() and "fhrs" not in str(source.get("method", "")).lower():
            continue
        existing.append({"eventId": event_id, "location": row.get("location"),
                         "sourceUrl": source.get("url"),
                         **compare(point(c), codes(row.get("location")), lookup)})
    return {"targetedCandidates": candidates, "existingVerifiedFhrsCatalogueDefaults": existing}

def self_test():
    lookup = lambda pc: {"SE109NF": [51.480285, -.00602], "N155BT": [51.583495, -.072754]}.get(pc)
    assert compare([51.480289, -.0060251], ["SE109NF"], lookup)["status"] == "near-postcode-reference"
    assert compare([51.5832637, -.0727846], ["N155BT"], lookup)["status"] == "not-near-reference"
    assert compare(None, ["SE109NF"], lookup)["status"] == "no-valid-venue-point"
    assert compare([True, 0], ["SE109NF"], lookup)["status"] == "no-valid-venue-point"
    assert compare([51.5, 0], [], lookup)["status"] == "missing-or-ambiguous-postcode"
    assert compare([51.5, 0], ["SE109NF", "N155BT"], lookup)["status"] == "missing-or-ambiguous-postcode"
    assert compare([51.5, 0], ["ZZ99ZZ"], lookup)["status"] == "postcode-reference-unavailable"
    assert codes("Park Row, London SE10 9NF") == ["SE109NF"]
    assert codes("SE10 9NF or SE109NF") == ["SE109NF"]
    assert codes("London") == []
    # Exercise the actual file-to-run adapter, not only the comparison logic.
    with tempfile.TemporaryDirectory() as tmp:
        root = Path(tmp)
        lock_path = root / "lock.json"
        catalogue_path = root / "catalogue.json"
        targeted_path = root / "targeted.json"
        lock_path.write_text('{"schemaVersion": 1, "scope": "GB"}', encoding="utf-8")
        def fake_run(lock, catalogue, targeted):
            assert lock == {"schemaVersion": 1, "scope": "GB"}
            assert catalogue == catalogue_path
            assert targeted == targeted_path
            return {"ok": True}
        assert run_from_files(lock_path, catalogue_path, targeted_path, execute=fake_run) == {"ok": True}
        lock_path.write_text("[]", encoding="utf-8")
        try:
            run_from_files(lock_path, catalogue_path, targeted_path, execute=fake_run)
        except ValueError:
            pass
        else:
            raise AssertionError("Accepted non-object lock")
    print("FHRS postcode screening fixtures passed")

def run(lock, catalogue_path, targeted_path):
    tag, _ = release_identity(lock)
    metadata_url = "https://api.github.com/repos/" + REPO + "/releases/tags/" + tag
    metadata = json.loads(download(metadata_url, 2_000_000))
    url, size = validate_release(lock, metadata)
    if metadata.get("id") != lock["releaseId"] or size != lock["archiveBytes"]:
        raise ValueError("Immutable release identity mismatch")
    raw = download(url, size)
    if len(raw) != size:
        raise ValueError("Archive length mismatch")
    targeted_bytes = targeted_path.read_bytes()
    catalogue_bytes = catalogue_path.read_bytes()
    with tempfile.TemporaryDirectory() as tmp:
        root = Path(tmp)
        archive = root / "release.zip"
        archive.write_bytes(raw)
        snapshot = root / "snapshot"
        restore(archive, lock["archiveSha256"], lock["provenanceSha256"], snapshot)
        manifest = json.loads((snapshot / "manifest.json").read_text())
        release = manifest["release"]
        allowed = set(manifest["outwardCodes"])
        cache = {}
        def lookup(code):
            outward, inward = code[:-3], code[-3:]
            if outward not in allowed:
                return None
            if outward not in cache:
                cache[outward] = json.loads((snapshot / release / (outward + ".json")).read_text())
            return cache[outward]["units"].get(inward)
        report = screen(json.loads(catalogue_bytes), json.loads(targeted_bytes), lookup)
    return {"schemaVersion": 1, "status": "review-only", "warningThresholdMetres": WARNING_METRES,
            "releaseId": lock["releaseId"], "archiveSha256": lock["archiveSha256"],
            "provenanceSha256": lock["provenanceSha256"], "sourceUrl": url,
            "targetedInputSha256": hashlib.sha256(targeted_bytes).hexdigest(),
            "catalogueInputSha256": hashlib.sha256(catalogue_bytes).hexdigest(),
            "limitations": ["Near match is a warning, not proof of postcode-derived geocoding.",
                            "Not-near is not verification; no automatic promotion or demotion.",
                            "Catalogue defaults only; date-specific overrides and non-FHRS provenance not covered.",
                            "Only explicit public venue postcodes; no visitor inputs or postcode substitutions."],
            **report}

def run_from_files(lock_path, catalogue_path, targeted_path, execute=run):
    lock = json.loads(lock_path.read_text(encoding="utf-8"))
    if not isinstance(lock, dict):
        raise ValueError("Expected postcode release lock object")
    return execute(lock, catalogue_path, targeted_path)

def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--self-test", action="store_true")
    for arg in ("lock", "catalogue", "targeted", "output"):
        parser.add_argument("--"+arg, type=Path)
    a = parser.parse_args()
    if a.self_test:
        self_test()
    if a.output:
        if not all((a.lock, a.catalogue, a.targeted)):
            parser.error("Live mode requires all input paths")
        report = run_from_files(a.lock, a.catalogue, a.targeted)
        a.output.write_text(json.dumps(report, indent=2, ensure_ascii=False)+"\n")
        print(json.dumps({k: len(report[k]) for k in ("targetedCandidates", "existingVerifiedFhrsCatalogueDefaults")}))
    elif not a.self_test:
        parser.error("Provide --output or --self-test")

if __name__ == "__main__":
    main()
