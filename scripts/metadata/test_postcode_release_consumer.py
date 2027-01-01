import json
import unittest
import urllib.request
from unittest.mock import patch, MagicMock
from package_postcode_snapshot import package
from consume_postcode_release import consume, release_identity, validate_release, download, SafeRedirect, REPO
from test_postcode_candidate import CandidateTests

class ConsumerTests(unittest.TestCase):
    def setUp(self):
        candidate = CandidateTests()
        candidate.setUp()
        self.addCleanup(candidate.doCleanups)
        self.root = candidate.snapshot.parent
        self.archive = self.root / "archive.zip"
        report = package(candidate.snapshot, candidate.lock["provenanceSha256"], self.archive)
        self.lock = {"schemaVersion": 1, "status": "approved-published", "scope": "GB",
                     "archiveSha256": report["archiveSha256"], "provenanceSha256": report["provenanceSha256"]}
        tag, name = release_identity(self.lock)
        self.url = "https://github.com/" + REPO + "/releases/download/" + tag + "/" + name
        self.asset = {"name": name, "browser_download_url": self.url, "state": "uploaded",
                      "digest": "sha256:" + report["archiveSha256"], "size": report["archiveBytes"]}
        self.metadata = {"tag_name": tag, "immutable": True, "draft": False, "assets": [self.asset]}
        self.repo = self.root / "repo"
        self.repo.mkdir()
        for name in ("index.html", "favicon.png"):
            (self.repo / name).write_text("fixture")
        for name in ("config", "css", "data", "js"):
            (self.repo / name).mkdir()

    def test_pinned_archive_consumer(self):
        calls = []
        def fetch(url, limit):
            calls.append(url)
            return self.archive.read_bytes() if url == self.url else json.dumps(self.metadata).encode()
        dest = self.root / "site"
        report = consume(self.repo, self.lock, dest, fetch)
        self.assertEqual(report["snapshotId"], "sha256:" + self.lock["provenanceSha256"])
        self.assertTrue((dest / report["snapshotRelativePath"] / "manifest.json").is_file())
        self.assertEqual(len(calls), 2)

    def test_download_token_is_metadata_only_and_never_redirected(self):
        opener = MagicMock()
        opener.open.return_value.__enter__.return_value.read.return_value = b"{}"
        metadata = "https://api.github.com/repos/" + REPO + "/releases/tags/" + release_identity(self.lock)[0]
        with patch.dict("os.environ", {"GH_TOKEN": "fixture"}), patch("urllib.request.build_opener", return_value=opener):
            download(metadata, 20)
            request = opener.open.call_args.args[0]
            self.assertEqual(request.get_header("Authorization"), "Bearer fixture")
            with self.assertRaises(ValueError):
                SafeRedirect().redirect_request(request, None, 302, "", {}, self.url)
            download(self.url, 20)
            self.assertFalse(opener.open.call_args.args[0].has_header("Authorization"))
        without_token = urllib.request.Request(self.url)
        redirected = SafeRedirect().redirect_request(without_token, None, 302, "", {}, "https://release-assets.githubusercontent.com/fixture")
        self.assertIsNotNone(redirected)
        self.assertFalse(redirected.has_header("Authorization"))

    def test_fail_closed(self):
        for patch in ({"draft": True}, {"immutable": False}, {"tag_name": "latest"}, {"assets": []},
                      {"assets": [self.asset, self.asset]}):
            with self.assertRaises(ValueError):
                validate_release(self.lock, {**self.metadata, **patch})
        for patch in ({"digest": "sha256:"+"0"*64}, {"browser_download_url": "https://example.invalid/"},
                      {"size": 100_000_001}, {"state": "new"}):
            with self.assertRaises(ValueError):
                validate_release(self.lock, {**self.metadata, "assets": [{**self.asset, **patch}]})
        with self.assertRaises(ValueError):
            release_identity({**self.lock, "status": "candidate-only"})

if __name__ == "__main__":
    unittest.main()
