"""Regression tests for candidate-only lock verification; no network."""
import json
import tempfile
import unittest
from pathlib import Path
from stage_postcodes import stage
from verify_postcode_snapshot import verify_snapshot
from verify_postcode_candidate import verify

class CandidateTests(unittest.TestCase):
    def setUp(self):
        self.tmp = tempfile.TemporaryDirectory()
        self.addCleanup(self.tmp.cleanup)
        root = Path(self.tmp.name)
        source = root / "source"
        date = "2026-12-10"
        (source / date).mkdir(parents=True)
        m = source / "manifest.json"
        m.write_text(json.dumps({"schemaVersion": 1, "release": date, "outwardCodes": ["SW1A"]}))
        s = source / date / "SW1A.json"
        s.write_text(json.dumps({"schemaVersion": 1, "release": date, "outward": "SW1A",
                                 "units": {"1AA": [51.5, -0.1], "2AA": None}}))
        self.report = {"snapshotIngestedOn": date, "sourceUrl": "https://example.invalid/fixture",
                       "shards": 1, "totalBytes": m.stat().st_size + s.stat().st_size,
                       "largestShardBytes": s.stat().st_size, "postcodeUnits": 2, "usableUnits": 1,
                       "nullUnits": 1, "sourceSha256": "a"*64, "gridSha256": "b"*64,
                       "transformAccuracyMetres": 1, "sourceLicenceText": "Synthetic only",
                       "pyprojVersion": "fixture", "projVersion": "fixture"}
        self.snapshot = root / "staged"
        stage(source, self.report, self.snapshot)
        identity = verify_snapshot(self.snapshot)
        self.lock = {"schemaVersion": 1, "status": "candidate-only", "scope": "GB",
                     "ingestedOn": date, "evidenceRun": 1,
                     "provenanceSha256": identity["provenanceSha256"],
                     **{key: self.report[key] for key in ("sourceUrl", "sourceSha256",
                        "gridSha256", "pyprojVersion", "projVersion", "postcodeUnits",
                        "usableUnits", "nullUnits", "shards")}}

    def test_valid_candidate(self):
        result = verify(self.lock, self.report, self.snapshot)
        self.assertEqual(result["status"], "candidate-only")
        self.assertEqual(result["provenanceSha256"], self.lock["provenanceSha256"])

    def test_wrong_lock_values(self):
        for field, value in {"schemaVersion": 2, "status": "approved", "scope": "UK",
                             "sourceSha256": "c"*64, "gridSha256": "d"*64,
                             "provenanceSha256": "e"*64, "ingestedOn": "2026-12-09",
                             "sourceUrl": "https://example.invalid/other",
                             "pyprojVersion": "wrong", "projVersion": "wrong",
                             "postcodeUnits": 3, "usableUnits": 2, "nullUnits": 0,
                             "shards": 2}.items():
            with self.subTest(field=field), self.assertRaises(ValueError):
                verify({**self.lock, field: value}, self.report, self.snapshot)

    def test_payload_tampering(self):
        (self.snapshot / self.lock["ingestedOn"] / "SW1A.json").write_text("{}")
        with self.assertRaises(ValueError):
            verify(self.lock, self.report, self.snapshot)

if __name__ == "__main__":
    unittest.main()
