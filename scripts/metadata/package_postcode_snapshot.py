"""Package and restore an approved-digest snapshot locally; never upload or deploy."""
import argparse
import hashlib
import json
import re
import shutil
import stat
import tempfile
import zipfile
from pathlib import Path
from verify_postcode_snapshot import verify_snapshot
from stage_postcodes import MAX_FILES, MAX_TOTAL, SHA, digest

MEMBER = re.compile(r"^(?:manifest\.json|licence\.txt|provenance\.json|\d{4}-\d{2}-\d{2}/[A-Z0-9]{2,4}\.json)$")

def package(snapshot, expected, archive):
    verify_snapshot(snapshot, expected)
    if archive.exists() or archive.is_symlink() or archive.resolve().is_relative_to(snapshot.resolve()):
        raise ValueError("Archive must be new and outside the snapshot")
    with tempfile.TemporaryDirectory(dir=archive.parent) as tmp:
        output = Path(tmp) / "snapshot.zip"
        with zipfile.ZipFile(output, "w", compression=zipfile.ZIP_DEFLATED, compresslevel=9) as z:
            for path in sorted(snapshot.rglob("*")):
                if not path.is_file():
                    continue
                name = path.relative_to(snapshot).as_posix()
                if not MEMBER.fullmatch(name):
                    raise ValueError("Unexpected archive member")
                info = zipfile.ZipInfo(name, (1980, 1, 1, 0, 0, 0))
                info.create_system = 3
                info.external_attr = (stat.S_IFREG | 0o644) << 16
                z.writestr(info, path.read_bytes(), compress_type=zipfile.ZIP_DEFLATED, compresslevel=9)
        output.rename(archive)
    return {"archiveSha256": digest(archive), "archiveBytes": archive.stat().st_size,
            "provenanceSha256": expected}

def restore(archive, archive_sha, expected, destination):
    if not SHA.fullmatch(archive_sha) or digest(archive) != archive_sha:
        raise ValueError("Archive digest mismatch")
    if destination.exists() or destination.is_symlink():
        raise ValueError("Restore destination must be new")
    with tempfile.TemporaryDirectory(dir=destination.parent) as tmp:
        root = Path(tmp) / "snapshot"
        root.mkdir()
        with zipfile.ZipFile(archive) as z:
            members = z.infolist()
            if not members or len(members) > MAX_FILES or sum(m.file_size for m in members) > MAX_TOTAL:
                raise ValueError("Archive exceeds snapshot budget")
            seen = set()
            for m in members:
                name = m.filename
                mode = m.external_attr >> 16
                if (not MEMBER.fullmatch(name) or name in seen or m.is_dir()
                        or stat.S_IFMT(mode) not in (0, stat.S_IFREG) or m.flag_bits & 1):
                    raise ValueError("Unsafe or duplicate archive member")
                seen.add(name)
                target = root / name
                target.parent.mkdir(parents=True, exist_ok=True)
                with z.open(m) as src, target.open("xb") as dst:
                    shutil.copyfileobj(src, dst)
        result = verify_snapshot(root, expected)
        root.rename(destination)
    return result

if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    sub = parser.add_subparsers(dest="command", required=True)
    p = sub.add_parser("package")
    p.add_argument("--snapshot", required=True, type=Path)
    p.add_argument("--expected-sha256", required=True)
    p.add_argument("--archive", required=True, type=Path)
    q = sub.add_parser("restore")
    q.add_argument("--archive", required=True, type=Path)
    q.add_argument("--archive-sha256", required=True)
    q.add_argument("--expected-sha256", required=True)
    q.add_argument("--destination", required=True, type=Path)
    args = parser.parse_args()
    if args.command == "package":
        result = package(args.snapshot, args.expected_sha256, args.archive)
    else:
        result = restore(args.archive, args.archive_sha256, args.expected_sha256, args.destination)
    print(json.dumps(result, sort_keys=True))
