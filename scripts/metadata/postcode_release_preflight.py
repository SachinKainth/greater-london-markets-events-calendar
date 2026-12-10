"""Read-only release readiness diagnostic. Never create a release, change settings or enable lookup."""
import argparse
import json
import os
import re
import subprocess
from pathlib import Path

REPO = "SachinKainth/greater-london-markets-events-calendar"
SHA = re.compile(r"^[0-9a-f]{64}$")

def get(endpoint):
    result = subprocess.run(["gh", "api", "--method", "GET", endpoint],
                            capture_output=True, text=True, timeout=35, check=False)
    if result.returncode:
        status = re.search(r"HTTP (\d{3})", result.stderr)
        return int(status.group(1)) if status else None, None
    try:
        return 200, json.loads(result.stdout)
    except ValueError:
        return None, None

def assert_draft_setting(owner_confirmed, fetch=get):
    """Draft only. Never use this assertion to approve a published snapshot."""
    if owner_confirmed is not True:
        raise ValueError("Repository owner must explicitly confirm the setting")
    status, data = fetch("repos/" + REPO + "/immutable-releases")
    if status == 200 and isinstance(data, dict) and data.get("enabled") is True:
        return "API confirmed enabled"
    if status == 403:
        return "Administration-read unavailable (403); owner attested enabled; draft only"
    raise ValueError("Immutability disabled or not verifiable; refuse draft")

def inspect(lock, fetch=get):
    digest = lock.get("provenanceSha256")
    if lock.get("status") != "candidate-only" or lock.get("scope") != "GB" or not isinstance(digest, str) or not SHA.fullmatch(digest):
        raise ValueError("Expected locked GB candidate")
    tag = "postcode-gb-" + digest
    root = "repos/" + REPO
    setting_status, setting = fetch(root + "/immutable-releases")
    enabled = (setting.get("enabled") if setting_status == 200 and isinstance(setting, dict) else None)
    if type(enabled) is not bool:
        enabled = None
    release_status, release = fetch(root + "/releases/tags/" + tag)
    tag_status, tag_record = fetch(root + "/git/ref/tags/" + tag)
    published = (release_status == 200 and isinstance(release, dict) and
                 release.get("tag_name") == tag and release.get("draft") is False)
    release_state = ("published" if published else "draft" if release_status == 200 and isinstance(release, dict)
                     and release.get("tag_name") == tag and release.get("draft") is True
                     else "not-visible" if release_status == 404 else "unknown")
    tag_state = ("present" if tag_status == 200 and isinstance(tag_record, dict)
                 and tag_record.get("ref") == "refs/tags/" + tag
                 else "not-visible" if tag_status == 404 else "unknown")
    blockers = []
    if enabled is not True:
        blockers.append("release immutability disabled" if enabled is False else "release immutability not confirmed")
    if release_state != "not-visible" or tag_state != "not-visible":
        blockers.append("inspect existing or indeterminate release/tag before preparation")
    return {"schemaVersion": 1, "mode": "read-only diagnostic", "tag": tag,
            "settingHttpStatus": setting_status, "immutableReleasesEnabled": enabled,
            "releaseHttpStatus": release_status, "releaseState": release_state,
            "tagHttpStatus": tag_status, "tagState": tag_state,
            "releaseImmutable": release.get("immutable") if published else None,
            "blockers": blockers,
            "note": "404 means not visible to this read token, not proof that no private draft exists. Preparation workflow independently checks permissions, immutable settings and tag/release availability. This report does not authorize publication or enable the feature."}

if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--lock", type=Path)
    parser.add_argument("--output", type=Path)
    parser.add_argument("--assert-draft-setting", action="store_true")
    args = parser.parse_args()
    if args.assert_draft_setting:
        print(assert_draft_setting(os.environ.get("OWNER_CONFIRMED_IMMUTABILITY") == "true"))
        raise SystemExit(0)
    if not args.lock or not args.output:
        parser.error("--lock and --output are required for diagnostic mode")
    report = inspect(json.loads(args.lock.read_text(encoding="utf-8")))
    content = json.dumps(report, indent=2) + "\n"
    args.output.write_text(content, encoding="utf-8")
    print(content)
