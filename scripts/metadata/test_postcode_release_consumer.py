import json
import unittest
import urllib.request
from unittest.mock import patch, MagicMock
from assemble_postcode_preview import assemble
from stage_public_site import stage_site
from package_postcode_snapshot import package
from consume_postcode_release import consume, release_identity, validate_release, download, SafeRedirect, REPO
from test_postcode_candidate import CandidateTests

class ConsumerTests(unittest.TestCase):
    def setUp(self):
        candidate = CandidateTests()
        candidate.setUp()
        self.addCleanup(candidate.doCleanups)
        self.snapshot = candidate.snapshot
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

    def configure_site(self, enabled):
        selected = json.dumps(self.lock["provenanceSha256"] if enabled else None)
        config = f"export const POSTCODE_RELEASE = Object.freeze({{enabled:{str(enabled).lower()},snapshotSha256:{selected}}});"
        (self.repo / "config/postcode.config.js").write_text(config)
        lock = self.repo / "docs/architecture/postcode-published-lock.json"
        lock.parent.mkdir(parents=True, exist_ok=True)
        lock.write_text(json.dumps(self.lock))

    def consume_fixture(self, repo, lock, dest):
        def fetch(url, limit):
            return self.archive.read_bytes() if url == self.url else json.dumps(self.metadata).encode()
        return consume(repo, lock, dest, fetch)

    def stage_fixture(self, mode, dest):
        self.configure_site(mode == "enabled")
        if mode == "preview":
            return assemble(self.repo, self.snapshot, self.lock["provenanceSha256"], dest)
        return stage_site(self.repo, dest, self.consume_fixture,
                          lambda repo, path: path.write_bytes(b"fixture feed"))

    def test_public_trees_match_checkout_and_preview(self):
        for name in ("css", "data", "js"):
            nested = self.repo / name / "nested"
            nested.mkdir()
            (nested / "asset").write_bytes(b"\x00\xff" + name.encode())
            (nested / "empty").mkdir()
        (self.repo / "README.md").write_text("private")
        (self.repo / "tests").mkdir()
        (self.repo / "tests/private").write_text("private")

        def tree(root):
            return {p.relative_to(root).as_posix(): p.read_bytes() if p.is_file() else None
                    for p in root.rglob("*")}

        def public_tree(root):
            return {path: value for path, value in tree(root).items()
                    if path.split("/")[0] in ("index.html", "favicon.png", "config", "css", "data", "js")
                    and path != "data/postcodes" and not path.startswith("data/postcodes/")}

        for mode in ("disabled", "enabled"):
            with self.subTest(mode=mode):
                staged = self.root / mode
                self.stage_fixture(mode, staged)
                preview = self.root / (mode + "-preview")
                # Use the same config for preview as for production.
                assemble(self.repo, self.snapshot, self.lock["provenanceSha256"], preview)
                expected = public_tree(self.repo)
                self.assertEqual(public_tree(preview), expected)
                staged_tree = tree(staged)
                preview_tree = tree(preview)
                if mode == "disabled":
                    self.assertEqual(staged_tree, {**expected, "calendar.ics": b"fixture feed"})
                else:
                    self.assertIn("data/postcodes", preview_tree)
                    self.assertEqual(staged_tree, {**preview_tree, "calendar.ics": b"fixture feed"})
                self.assertEqual({p.name for p in preview.iterdir()},
                                 {"index.html", "favicon.png", "config", "css", "data", "js"})

    def test_unsafe_site_inputs_fail_closed_in_all_modes(self):
        external = self.root / "private"
        external.mkdir()
        (external / "file").write_text("not public")
        for relative, target in (("index.html", external / "file"),
                                 ("css/link", external / "file"),
                                 ("data/link", external),
                                 ("js/link", external / "missing")):
            path = self.repo / relative
            original = path.read_bytes() if path.is_file() else None
            if original is not None:
                path.unlink()
            path.symlink_to(target, target_is_directory=target.is_dir())
            try:
                for mode in ("preview", "disabled", "enabled"):
                    with self.subTest(input=relative, mode=mode):
                        dest = self.root / mode
                        with self.assertRaisesRegex(ValueError, "Unsafe site input: " + relative.split("/")[0]):
                            self.stage_fixture(mode, dest)
                        self.assertFalse(dest.exists())
            finally:
                path.unlink()
                if original is not None:
                    path.write_bytes(original)

    def test_missing_public_asset_leaves_no_destination(self):
        (self.repo / "favicon.png").unlink()
        for mode in ("preview", "disabled", "enabled"):
            with self.subTest(mode=mode):
                dest = self.root / mode
                with self.assertRaises(FileNotFoundError):
                    self.stage_fixture(mode, dest)
                self.assertFalse(dest.exists())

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
