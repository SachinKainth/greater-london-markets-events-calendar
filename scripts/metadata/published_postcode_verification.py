"""Verify the actual immutable published release and stage a disposable, disabled site."""
import argparse
import hashlib
import json
from pathlib import Path
from consume_postcode_release import REPO, consume, download, validate_release, release_identity
from verify_postcode_snapshot import verify_snapshot
from stage_public_site import CONFIG, measure_within_budget

def digest(data):
    return hashlib.sha256(data).hexdigest()

def verify(repo, lock, site):
    tag, _ = release_identity(lock)
    root = "https://github.com/" + REPO + "/releases/download/" + tag + "/"
    metadata_url = "https://api.github.com/repos/" + REPO + "/releases/tags/" + tag
    metadata = json.loads(download(metadata_url, 2_000_000))
    if metadata.get("id") != lock["releaseId"] or metadata.get("published_at") != lock["publishedAt"]:
        raise ValueError("Published release identity differs")
    archive_url, archive_size = validate_release(lock, metadata)
    if archive_size != lock["archiveBytes"]:
        raise ValueError("Archive byte length differs from independent report")
    verified = {}
    for name, key in (("archive-report.json", "archiveReportSha256"),
                      ("candidate-verification.json", "candidateVerificationSha256"),
                      ("licence.txt", "licenceSha256")):
        assets = [a for a in metadata.get("assets", []) if a.get("name") == name]
        if len(assets) != 1:
            raise ValueError("Missing or duplicate supporting asset " + name)
        asset = assets[0]
        if asset.get("state") != "uploaded" or asset.get("browser_download_url") != root + name or asset.get("digest") != "sha256:" + lock[key]:
            raise ValueError("Supporting asset metadata differs: " + name)
        payload = download(root + name, 100_000)
        if digest(payload) != lock[key] or len(payload) != asset.get("size"):
            raise ValueError("Supporting asset bytes differ: " + name)
        verified[name] = payload
    report = json.loads(verified["archive-report.json"])
    if any(report[k] != lock[k] for k in ("archiveSha256", "provenanceSha256", "archiveBytes")):
        raise ValueError("Archive report disagrees with reviewed lock")
    candidate = json.loads(verified["candidate-verification.json"])
    if any(candidate[k] != lock[k] for k in ("sourceSha256", "gridSha256", "provenanceSha256")):
        raise ValueError("Candidate report disagrees with reviewed lock")
    # Reuse the exact production consumer, including archive hash and restore checks.
    # Supply the verified metadata response; archive fetch remains real and bounded.
    def fetch(url, limit):
        if url == metadata_url:
            return json.dumps(metadata).encode()
        if url != archive_url:
            raise ValueError("Unexpected consumer request")
        return download(url, limit)
    staged = consume(repo, lock, site, fetch=fetch)
    snapshot = site / staged["snapshotRelativePath"]
    identity = verify_snapshot(snapshot, lock["provenanceSha256"])
    if any(identity[k] != lock[k] for k in ("sourceSha256", "gridSha256", "provenanceSha256")):
        raise ValueError("Restored snapshot disagrees with reviewed lock")
    if (snapshot / "licence.txt").read_bytes() != verified["licence.txt"]:
        raise ValueError("Standalone licence differs from archived licence")
    licence = verified["licence.txt"].decode("utf-8")
    if not all(text in licence for text in ("Crown copyright", "Royal Mail", "National Statistics", "2026")):
        raise ValueError("Expected original attribution notices missing")
    # Production may now enable the reviewed snapshot. Disable only this
    # disposable copy so the browser tests can exercise both gate states.
    config_path = site / "config/postcode.config.js"
    config = config_path.read_text(encoding="utf-8")
    match = CONFIG.fullmatch("\n".join(line for line in config.splitlines() if line.strip() and not line.lstrip().startswith("//")))
    if not match or json.loads(match.group(2)) != (lock["provenanceSha256"] if match.group(1) == "true" else None):
        raise ValueError("Unrecognised or mismatched postcode release configuration")
    config_path.write_text("export const POSTCODE_RELEASE = Object.freeze({enabled:false,snapshotSha256:null});\n", encoding="utf-8")
    staged.update(measure_within_budget(site))
    return {"schemaVersion": 1, "releaseId": lock["releaseId"], "tag": tag,
            "publishedAt": lock["publishedAt"], "immutable": True,
            "archiveSha256": lock["archiveSha256"], "archiveBytes": archive_size,
            "supportingAssetsVerified": sorted(verified), "licenceText": licence,
            "snapshot": identity, "site": staged, "publicGate": "disabled",
            "note": "Real published asset retrieval and local staging only, not deployment."}

if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--repo", type=Path, required=True)
    parser.add_argument("--lock", type=Path, required=True)
    parser.add_argument("--site", type=Path, required=True)
    parser.add_argument("--report", type=Path, required=True)
    args = parser.parse_args()
    result = verify(args.repo, json.loads(args.lock.read_text()), args.site)
    output = json.dumps(result, indent=2, sort_keys=True) + "\n"
    args.report.write_text(output, encoding="utf-8")
    print(output)
