import json
import tempfile
import unittest
from pathlib import Path
from unittest.mock import patch

from stage_cloudflare_site import prepare, run


class CloudflareStageTests(unittest.TestCase):
    def setUp(self):
        temp = tempfile.TemporaryDirectory()
        self.addCleanup(temp.cleanup)
        self.root = Path(temp.name)
        self.repo = self.root / "repo"
        self.repo.mkdir()
        self.work = self.root / "work"
        self.work.mkdir()
        self.config = self.repo / "wrangler.jsonc"
        self.config.write_text(json.dumps({"name": "calendar", "assets": {"directory": "."}, "previews": {}, "observability": {"enabled": True, "logs": {"invocation_logs": True}}}))
        self.sha = "a" * 40

    def fake_stage(self, repo, site):
        self.assertEqual(repo, self.repo)
        site.mkdir()
        (site / "js").mkdir()
        (site / "index.html").write_text("__BUILD_SHA__")
        return {"mode": "postcode disabled"}

    def test_staged_assets_and_metadata(self):
        with patch("stage_cloudflare_site.subprocess.check_output", return_value=self.sha + "\n"):
            config, report = prepare(self.repo, self.work, self.fake_stage)
        self.assertEqual(json.loads(config.read_text())["assets"]["directory"], "./site")
        self.assertEqual(json.loads(self.config.read_text())["assets"]["directory"], ".")
        self.assertEqual(json.loads(config.read_text())["observability"], {"enabled": False})
        self.assertEqual(json.loads(self.config.read_text())["observability"], {"enabled": True, "logs": {"invocation_logs": True}})
        self.assertEqual((self.work / "site/index.html").read_text(), self.sha)
        self.assertIn(self.sha, (self.work / "site/js/build-meta.js").read_text())
        self.assertEqual(report["mode"], "postcode disabled")

    def test_unexpected_configuration_rejected(self):
        self.config.write_text(json.dumps({"assets": {"directory": "."}, "main": "worker.js"}))
        with self.assertRaises(ValueError):
            prepare(self.repo, self.work, self.fake_stage)

    def test_check_never_deploys(self):
        with patch("stage_cloudflare_site.prepare", return_value=(Path("config"), {})), patch("stage_cloudflare_site.subprocess.run") as command:
            run(self.repo, "check")
            command.assert_not_called()

    def test_preview_does_not_promote(self):
        with patch("stage_cloudflare_site.prepare", return_value=(Path("config"), {})), patch("stage_cloudflare_site.subprocess.run") as command:
            run(self.repo, "preview")
            command.assert_called_once_with(["npx", "wrangler", "preview", "--config", "config"], cwd=self.repo, check=True)


if __name__ == "__main__":
    unittest.main()
