"""Shared host build command; consume a reviewed published asset, never rebuild upstream."""
import argparse
import json
import os
import tempfile
import urllib.request
from pathlib import Path
from urllib.parse import urlsplit
from stage_postcodes import SHA
from package_postcode_snapshot import restore
from assemble_postcode_preview import assemble

REPO = "SachinKainth/greater-london-markets-events-calendar"
MAX_ARCHIVE = 100_000_000

def release_identity(lock):
    if lock.get("schemaVersion") != 1 or lock.get("scope") != "GB" or lock.get("status") != "approved-published":
        raise ValueError("Expected separately approved published GB release")
    for key in ("archiveSha256", "provenanceSha256"):
        if not isinstance(lock.get(key), str) or not SHA.fullmatch(lock[key]):
            raise ValueError("Missing reviewed digest: " + key)
    tag = "postcode-gb-" + lock["provenanceSha256"]
    return tag, tag + ".zip"

def validate_release(lock, metadata):
    tag, name = release_identity(lock)
    if metadata.get("tag_name") != tag or metadata.get("draft") is not False or metadata.get("immutable") is not True:
        raise ValueError("Release must be published and immutable")
    assets = [asset for asset in metadata.get("assets", []) if asset.get("name") == name]
    if len(assets) != 1:
        raise ValueError("Expected exactly one named asset")
    asset = assets[0]
    url = "https://github.com/" + REPO + "/releases/download/" + tag + "/" + name
    if (asset.get("browser_download_url") != url or asset.get("state") != "uploaded"
            or asset.get("digest") != "sha256:" + lock["archiveSha256"]
            or type(asset.get("size")) is not int or not 0 < asset["size"] <= MAX_ARCHIVE):
        raise ValueError("Asset metadata differs from reviewed release")
    return url, asset["size"]

class SafeRedirect(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, req, fp, code, msg, headers, newurl):
        # An authenticated metadata request must never forward its token.
        if req.has_header("Authorization"):
            raise ValueError("Unexpected authenticated metadata redirect")
        u = urlsplit(newurl)
        if u.scheme != "https" or u.hostname not in {"github.com", "release-assets.githubusercontent.com", "objects.githubusercontent.com"} or u.username or u.password or u.port not in (None, 443):
            raise ValueError("Unexpected release download redirect")
        return super().redirect_request(req, fp, code, msg, headers, newurl)

def download(url, limit):
    opener = urllib.request.build_opener(SafeRedirect())
    metadata = url.startswith("https://api.github.com/repos/" + REPO + "/releases/tags/postcode-gb-")
    headers = {"User-Agent": "greater-london-calendar-build",
               "Accept": "application/vnd.github+json" if metadata else "application/octet-stream"}
    # GitHub Actions supplies its existing scoped token only for the API read.
    # Cloudflare and local public builds still work without it.
    if metadata and os.environ.get("GH_TOKEN"):
        headers["Authorization"] = "Bearer " + os.environ["GH_TOKEN"]
    request = urllib.request.Request(url, headers=headers)
    with opener.open(request, timeout=90) as response:
        raw = response.read(limit + 1)
    if len(raw) > limit:
        raise ValueError("Release response exceeds budget")
    return raw

def consume(repo, lock, destination, fetch=download):
    tag, _ = release_identity(lock)
    metadata = json.loads(fetch("https://api.github.com/repos/" + REPO + "/releases/tags/" + tag, 2_000_000))
    url, size = validate_release(lock, metadata)
    with tempfile.TemporaryDirectory() as temp:
        root = Path(temp)
        payload = fetch(url, size)
        if len(payload) != size:
            raise ValueError("Archive byte length differs")
        archive = root / "snapshot.zip"
        archive.write_bytes(payload)
        restored = root / "restored"
        restore(archive, lock["archiveSha256"], lock["provenanceSha256"], restored)
        return assemble(repo, restored, lock["provenanceSha256"], destination)

if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--repo", type=Path, required=True)
    parser.add_argument("--lock", type=Path, required=True)
    parser.add_argument("--destination", type=Path, required=True)
    args = parser.parse_args()
    print(json.dumps(consume(args.repo, json.loads(args.lock.read_text()), args.destination), sort_keys=True))
