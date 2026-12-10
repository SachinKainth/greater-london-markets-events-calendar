import unittest
from postcode_release_preflight import inspect, assert_draft_setting

LOCK = {"status": "candidate-only", "scope": "GB", "provenanceSha256": "a" * 64}
TAG = "postcode-gb-" + "a" * 64

class PreflightTest(unittest.TestCase):
    def probe(self, setting, release, tag):
        calls = []
        def fetch(endpoint):
            calls.append(endpoint)
            return [setting, release, tag][len(calls)-1]
        result = inspect(LOCK, fetch)
        self.assertEqual(len(calls), 3)
        self.assertTrue(all(endpoint.startswith("repos/SachinKainth/") for endpoint in calls))
        return result

    def test_enabled_and_not_visible(self):
        result = self.probe((200, {"enabled": True}), (404, None), (404, None))
        self.assertEqual(result["blockers"], [])
        self.assertEqual(result["releaseState"], "not-visible")
        self.assertIn("not proof", result["note"])

    def test_disabled_and_unknown_settings(self):
        for setting in [(200, {"enabled": False}), (403, None), (200, {"enabled": "true"}), (None, None)]:
            self.assertTrue(self.probe(setting, (404, None), (404, None))["blockers"])

    def test_existing_release_and_tag(self):
        result = self.probe((200, {"enabled": True}), (200, {"tag_name": TAG, "draft": False, "immutable": True}), (200, {"ref": "refs/tags/" + TAG}))
        self.assertEqual(result["releaseState"], "published")
        self.assertTrue(result["releaseImmutable"])
        self.assertEqual(result["tagState"], "present")
        self.assertTrue(result["blockers"])

    def test_wrong_release_or_permission_failure_is_not_absence(self):
        result = self.probe((200, {"enabled": True}), (200, {"tag_name": "other", "draft": False}), (403, None))
        self.assertEqual(result["releaseState"], "unknown")
        self.assertEqual(result["tagState"], "unknown")
        self.assertTrue(result["blockers"])

    def test_owner_attested_draft_only(self):
        self.assertIn("API confirmed", assert_draft_setting(True, lambda _: (200, {"enabled": True})))
        self.assertIn("draft only", assert_draft_setting(True, lambda _: (403, None)))
        for response in [(200, {"enabled": False}), (200, {"enabled": "true"}), (401, None), (404, None), (500, None), (None, None)]:
            with self.assertRaises(ValueError):
                assert_draft_setting(True, lambda _: response)
        with self.assertRaises(ValueError):
            assert_draft_setting(False, lambda _: (403, None))

if __name__ == "__main__":
    unittest.main()
