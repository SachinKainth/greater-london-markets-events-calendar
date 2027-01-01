"""Offline regression tests for fail-closed CI artifact budgets."""
import os
import tempfile
import unittest
from pathlib import Path

from check_artifact_budget import PROFILES, measure


class ArtifactBudgetTest(unittest.TestCase):
    def setUp(self):
        self.temp = tempfile.TemporaryDirectory()
        self.addCleanup(self.temp.cleanup)
        self.root = Path(self.temp.name)
        (self.root / "report").mkdir()
        (self.root / "report" / "data").write_bytes(b"abc")

    def test_exact_limits(self):
        self.assertEqual(measure(self.root, ("report",), 3, 2),
                         {"files": 1, "entries": 2, "rawBytes": 3})

    def test_excess_bytes(self):
        with self.assertRaisesRegex(ValueError, "Raw byte limit"):
            measure(self.root, ("report",), 2, 2)

    def test_excess_entries_including_hidden(self):
        (self.root / "report" / ".hidden").touch()
        with self.assertRaisesRegex(ValueError, "Entry limit"):
            measure(self.root, ("report",), 3, 2)

    def test_missing_and_empty(self):
        with self.assertRaises(OSError):
            measure(self.root, ("missing",), 3, 3)
        (self.root / "empty").mkdir()
        with self.assertRaisesRegex(ValueError, "Empty artifact input"):
            measure(self.root, ("report", "empty"), 3, 3)

    def test_file_symlink(self):
        (self.root / "report" / "unsafe").symlink_to(self.root / "report" / "data")
        with self.assertRaisesRegex(ValueError, "Unsafe artifact entry"):
            measure(self.root, ("report",), 3, 5)

    def test_directory_symlink(self):
        (self.root / "linked").symlink_to(self.root / "report", target_is_directory=True)
        with self.assertRaisesRegex(ValueError, "Unsafe artifact entry"):
            measure(self.root, ("linked",), 3, 5)
        with self.assertRaisesRegex(ValueError, "Unsafe artifact parent"):
            measure(self.root, ("linked/data",), 3, 5)

    @unittest.skipUnless(hasattr(os, "mkfifo"), "FIFO requires POSIX")
    def test_special_file(self):
        os.mkfifo(self.root / "report" / "fifo")
        with self.assertRaisesRegex(ValueError, "Unsafe artifact entry"):
            measure(self.root, ("report",), 3, 5)

    def test_path_length(self):
        parent = self.root / "report"
        for _ in range(5):
            parent /= "x" * 210
            parent.mkdir()
        with self.assertRaisesRegex(ValueError, "path exceeds length"):
            measure(self.root, ("report",), 3, 20)

    def test_coverage_paths_share_one_budget(self):
        paths, _, _ = PROFILES["coverage"]
        (self.root / paths[0]).mkdir(parents=True)
        (self.root / paths[0] / "index.html").write_bytes(b"abc")
        (self.root / paths[1]).write_bytes(b"def")
        self.assertEqual(measure(self.root, paths, 6, 3)["rawBytes"], 6)
        with self.assertRaisesRegex(ValueError, "Raw byte limit"):
            measure(self.root, paths, 5, 3)


if __name__ == "__main__":
    unittest.main()
