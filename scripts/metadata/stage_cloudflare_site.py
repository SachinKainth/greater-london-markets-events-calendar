"""Prepare verified public assets and an isolated Wrangler config for Workers Builds."""
import argparse
import json
import subprocess
import tempfile
from datetime import datetime, timezone
from pathlib import Path

from stage_public_site import stage_site


def prepare(repo, work, stage=stage_site):
    repo, work = repo.resolve(), work.resolve()
    site = work / "site"
    report = stage(repo, site)
    config = json.loads((repo / "wrangler.jsonc").read_text(encoding="utf-8"))
    # Current project uses strict JSON and is assets-only. Refuse unexpected changes.
    if config.get("assets", {}).get("directory") != "." or "main" in config or "env" in config:
        raise ValueError("Review changed Wrangler configuration before staging")
    config.pop("$schema", None)
    config["assets"]["directory"] = "./site"
    # This static-only site needs no Worker invocation logs or traces.
    # Provider infrastructure/security logs are outside this setting.
    config["observability"] = {"enabled": False}
    config_path = work / "wrangler.json"
    config_path.write_text(json.dumps(config, indent=2) + "\n", encoding="utf-8")
    sha = subprocess.check_output(["git", "rev-parse", "HEAD"], cwd=repo, text=True).strip()
    deployed_at = datetime.now(timezone.utc).strftime("%Y-%m-%d %H:%M UTC")
    info = json.dumps({"sha": sha, "deployedAt": deployed_at})
    (site / "js/build-meta.js").write_text("globalThis.CALENDAR_BUILD_INFO = " + info + ";\n", encoding="utf-8")
    index = site / "index.html"
    index.write_text(index.read_text(encoding="utf-8").replace("__BUILD_SHA__", sha), encoding="utf-8")
    return config_path, report


def run(repo, mode):
    with tempfile.TemporaryDirectory(prefix="calendar-workers-") as tmp:
        config, report = prepare(repo, Path(tmp))
        print(json.dumps(report, sort_keys=True), flush=True)
        if mode != "check":
            subprocess.run(["npx", "wrangler", mode, "--config", str(config)], cwd=repo, check=True)


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("mode", choices=("check", "preview", "deploy"))
    parser.add_argument("--repo", type=Path, default=Path(__file__).resolve().parents[2])
    args = parser.parse_args()
    run(args.repo.resolve(), args.mode)
