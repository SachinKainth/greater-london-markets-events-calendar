"""Assemble a disposable site preview; never deploy or enable postcode lookup."""
import argparse
import json
import shutil
import tempfile
from pathlib import Path
from isolate_postcode_snapshot import isolate
from verify_postcode_snapshot import verify_snapshot

PUBLIC_FILES = ("index.html", "favicon.png")
PUBLIC_DIRS = ("config", "css", "data", "js")
MAX_SITE_FILES = 19000
MAX_SITE_BYTES = 900_000_000
MAX_FILE_BYTES = 25 * 1024 * 1024

def copy_public_files(repo, site):
    site.mkdir()
    for name in (*PUBLIC_FILES, *PUBLIC_DIRS):
        source = repo / name
        if source.is_symlink() or any(p.is_symlink() for p in source.rglob("*")):
            raise ValueError("Unsafe site input: " + name)
        if name in PUBLIC_FILES:
            shutil.copy2(source, site / name)
        else:
            shutil.copytree(source, site / name)

def assemble(repo, snapshot, expected, destination):
    repo = repo.resolve()
    destination = destination.resolve()
    if destination.exists() or destination.is_relative_to(repo):
        raise ValueError("Use a fresh destination outside the checkout")
    identity = verify_snapshot(snapshot, expected)
    with tempfile.TemporaryDirectory(dir=destination.parent) as tmp:
        site = Path(tmp) / "site"
        copy_public_files(repo, site)
        root = site / "data" / "postcodes"
        root.mkdir()
        isolated = isolate(snapshot, root, expected)
        assert verify_snapshot(isolated, expected) == identity
        files = [p for p in site.rglob("*") if p.is_file()]
        sizes = [p.stat().st_size for p in files]
        if len(files) > MAX_SITE_FILES or sum(sizes) > MAX_SITE_BYTES or max(sizes) > MAX_FILE_BYTES:
            raise ValueError("Combined preview exceeds project hosting budget")
        report = {"schemaVersion": 1, "mode": "dry-run only", "snapshotId": identity["snapshotId"],
                  "files": len(files), "bytes": sum(sizes), "largestFileBytes": max(sizes),
                  "snapshotRelativePath": isolated.relative_to(site).as_posix()}
        site.rename(destination)
    return report

if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--repo", required=True, type=Path)
    parser.add_argument("--snapshot", required=True, type=Path)
    parser.add_argument("--expected-sha256", required=True)
    parser.add_argument("--destination", required=True, type=Path)
    parser.add_argument("--report", required=True, type=Path)
    args = parser.parse_args()
    result = assemble(args.repo, args.snapshot, args.expected_sha256, args.destination)
    args.report.write_text(json.dumps(result, indent=2) + "\n", encoding="utf-8")
    print(json.dumps(result))
