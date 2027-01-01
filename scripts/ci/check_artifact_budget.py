"""Refuse oversized or unsafe CI report trees before artifact upload."""
import argparse
import os
import stat
from pathlib import Path

MIB = 1024 * 1024
MAX_PATH_BYTES = 1024

# Paths must match the corresponding upload-artifact inputs in CI.
# Count directories and hidden entries too, conservatively.
PROFILES = {
    "audit": (("evidence-audit",), 32 * MIB, 128),
    "coverage": (("coverage/lcov-report", "coverage/coverage-summary.json"), 32 * MIB, 10000),
}


def measure(root, paths, byte_limit, entry_limit):
    total_bytes = entries = files = 0

    def visit(path):
        nonlocal total_bytes, entries, files
        entries += 1
        if entries > entry_limit:
            raise ValueError(f"Entry limit exceeded ({entry_limit})")
        if len(os.fsencode(path.relative_to(root))) > MAX_PATH_BYTES:
            raise ValueError("Artifact path exceeds length limit")
        info = path.lstat()
        if stat.S_ISDIR(info.st_mode):
            # Reject symlinks using lstat before traversing a directory.
            with os.scandir(path) as children:
                for child in children:
                    visit(Path(child.path))
        elif stat.S_ISREG(info.st_mode):
            files += 1
            total_bytes += info.st_size
            if total_bytes > byte_limit:
                raise ValueError(f"Raw byte limit exceeded ({byte_limit})")
        else:
            raise ValueError(f"Unsafe artifact entry: {path.relative_to(root)}")

    for name in paths:
        path = root / name
        # The upload roots are constants, but their ancestors may be links.
        for parent in path.relative_to(root).parents:
            if parent != Path(".") and not stat.S_ISDIR((root / parent).lstat().st_mode):
                raise ValueError(f"Unsafe artifact parent: {parent}")
        previous_files = files
        visit(path)
        if previous_files == files:
            raise ValueError(f"Empty artifact input: {name}")
    return {"files": files, "entries": entries, "rawBytes": total_bytes}


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("profile", choices=PROFILES)
    args = parser.parse_args()
    paths, byte_limit, entry_limit = PROFILES[args.profile]
    try:
        result = measure(Path.cwd(), paths, byte_limit, entry_limit)
    except (OSError, ValueError) as error:
        parser.exit(1, f"Artifact budget refused: {error}\n")
    print(f"Artifact budget {args.profile}: {result}; "
          f"limits: {byte_limit} raw bytes, {entry_limit} entries")


if __name__ == "__main__":
    main()
