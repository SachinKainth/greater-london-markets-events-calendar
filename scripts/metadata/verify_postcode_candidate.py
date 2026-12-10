"""Check a build-only candidate against a previously recorded identity."""
import argparse
import json
from pathlib import Path
from verify_postcode_snapshot import verify_snapshot

def verify(lock, report, snapshot):
    if lock.get("schemaVersion") != 1 or lock.get("status") != "candidate-only" or lock.get("scope") != "GB":
        raise ValueError("Expected a GB build-only candidate lock")
    for field in ("sourceSha256", "gridSha256", "pyprojVersion", "projVersion",
                  "postcodeUnits", "usableUnits", "nullUnits", "shards"):
        if lock[field] != report[field]:
            raise ValueError("Candidate build mismatch: " + field)
    if lock["ingestedOn"] != report["snapshotIngestedOn"] or lock["sourceUrl"] != report["sourceUrl"]:
        raise ValueError("Candidate date or source mismatch")
    result = verify_snapshot(snapshot, lock["provenanceSha256"])
    for key in ("sourceSha256", "gridSha256"):
        if result[key] != lock[key]:
            raise ValueError("Candidate snapshot mismatch: " + key)
    if result["release"] != lock["ingestedOn"]:
        raise ValueError("Candidate snapshot date mismatch")
    return {**result, "status": "candidate-only", "evidenceRun": lock["evidenceRun"]}

if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--lock", required=True, type=Path)
    parser.add_argument("--build-report", required=True, type=Path)
    parser.add_argument("--snapshot", required=True, type=Path)
    args = parser.parse_args()
    print(json.dumps(verify(json.loads(args.lock.read_text()), json.loads(args.build_report.read_text()), args.snapshot)))
