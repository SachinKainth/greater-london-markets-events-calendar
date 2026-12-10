"""Offline archive regression tests using the same staged candidate fixture."""
import stat
import unittest
import warnings
import zipfile
from pathlib import Path
import test_postcode_candidate as fixture
from package_postcode_snapshot import package, restore
from stage_postcodes import digest

class ArchiveTests(unittest.TestCase):
    def setUp(self):
        candidate = fixture.CandidateTests()
        candidate.setUp()
        self.addCleanup(candidate.doCleanups)
        self.snapshot = candidate.snapshot
        self.expected = candidate.lock["provenanceSha256"]
        self.root = self.snapshot.parent
        self.archive = self.root / "archive.zip"
        self.report = package(self.snapshot, self.expected, self.archive)

    def test_repeat_and_restore(self):
        other = self.root / "repeat.zip"
        self.assertEqual(package(self.snapshot, self.expected, other), self.report)
        dest = self.root / "restored"
        report = restore(self.archive, self.report["archiveSha256"], self.expected, dest)
        self.assertEqual(report["provenanceSha256"], self.expected)
        for path in self.snapshot.rglob("*"):
            if path.is_file():
                self.assertEqual(path.read_bytes(), (dest / path.relative_to(self.snapshot)).read_bytes())
        with self.assertRaises(ValueError):
            restore(self.archive, self.report["archiveSha256"], self.expected, dest)
        with self.assertRaises(ValueError):
            package(self.snapshot, self.expected, self.archive)

    def test_wrong_digests(self):
        for archive_sha, expected in [("0"*64, self.expected), (self.report["archiveSha256"], "0"*64)]:
            dest = self.root / "rejected"
            with self.assertRaises(ValueError):
                restore(self.archive, archive_sha, expected, dest)
            self.assertFalse(dest.exists())

    def test_unsafe_members_even_with_matching_archive_hash(self):
        cases = [("../outside.json", None), ("/absolute.json", None),
                 ("2026-12-10/../manifest.json", None), ("manifest.json", None),
                 ("2026-12-10/W3.json", stat.S_IFLNK | 0o777),
                 ("unexpected.txt", None)]
        for i, (name, mode) in enumerate(cases):
            with self.subTest(name=name):
                attack = self.root / ("attack-" + str(i) + ".zip")
                attack.write_bytes(self.archive.read_bytes())
                with warnings.catch_warnings():
                    warnings.simplefilter("ignore", UserWarning)
                    with zipfile.ZipFile(attack, "a") as z:
                        member = zipfile.ZipInfo(name)
                        if mode is not None:
                            member.create_system = 3
                            member.external_attr = mode << 16
                        z.writestr(member, "unsafe")
                dest = self.root / ("rejected-" + str(i))
                with self.assertRaises(ValueError):
                    restore(attack, digest(attack), self.expected, dest)
                self.assertFalse(dest.exists())
        self.assertFalse((self.root / "outside.json").exists())

    def test_valid_member_with_modified_content(self):
        attack = self.root / "tampered.zip"
        with zipfile.ZipFile(self.archive) as source, zipfile.ZipFile(attack, "w") as target:
            for entry in source.infolist():
                target.writestr(entry, b"{}" if entry.filename.endswith("/SW1A.json") else source.read(entry))
        dest = self.root / "rejected"
        with self.assertRaises(ValueError):
            restore(attack, digest(attack), self.expected, dest)
        self.assertFalse(dest.exists())

if __name__ == "__main__":
    unittest.main()
