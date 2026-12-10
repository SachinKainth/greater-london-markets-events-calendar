"""Copy a reviewed snapshot into an isolated static asset path; never deploy."""
import argparse
import shutil
import tempfile
from pathlib import Path
from verify_postcode_snapshot import verify_snapshot

def isolate(source, root, expected):
    report = verify_snapshot(source, expected)
    if root.is_symlink() or not root.is_dir():
        raise ValueError("Asset root must be an existing real directory")
    parent = root / "snapshots"
    if parent.is_symlink():
        raise ValueError("Unsafe snapshot directory")
    parent.mkdir(exist_ok=True)
    destination = parent / report["provenanceSha256"]
    if destination.exists() or destination.is_symlink():
        raise ValueError("Snapshot destination already exists; never overwrite")
    # Copy and verify in a temporary directory before exposing the final path.
    with tempfile.TemporaryDirectory(dir=parent) as temporary:
        staged = Path(temporary) / "payload"
        shutil.copytree(source, staged)
        verify_snapshot(staged, expected)
        staged.rename(destination)
    return destination

if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--source", required=True, type=Path)
    parser.add_argument("--root", required=True, type=Path)
    parser.add_argument("--expected-sha256", required=True)
    args = parser.parse_args()
    print(isolate(args.source, args.root, args.expected_sha256))
