#!/usr/bin/env python3
"""Sync public GitHub repositories and GitBook pages into data/*.json.

Uses only Python standard library so GitHub Actions needs zero extra packages.
Never writes private repositories.
"""

from __future__ import annotations

import json
import os
import re
import urllib.error
import urllib.request
from datetime import datetime, timezone
from pathlib import Path

USERNAME = os.environ.get("PORTFOLIO_USER", "medhattfathy")
GITBOOK_LLMS_URL = "https://0xmedhat.gitbook.io/whoami/llms.txt"
ROOT = Path(__file__).resolve().parent.parent
DATA_DIR = ROOT / "data"
OVERRIDES_PATH = DATA_DIR / "overrides.json"
PROJECTS_PATH = DATA_DIR / "projects.json"
GITBOOK_PATH = DATA_DIR / "gitbook.json"

GITHUB_TOKEN = os.environ.get("GITHUB_TOKEN", "").strip()


def http_get(url: str, accept: str = "application/vnd.github+json", is_github: bool = False) -> str:
    headers = {
        "User-Agent": "medhattfathy-portfolio-sync/1.0",
        "Accept": accept,
    }
    if is_github and GITHUB_TOKEN:
        headers["Authorization"] = f"Bearer {GITHUB_TOKEN}"
        headers["X-GitHub-Api-Version"] = "2022-11-28"
    req = urllib.request.Request(url, headers=headers)
    with urllib.request.urlopen(req, timeout=25) as resp:
        return resp.read().decode("utf-8", errors="replace")


def load_overrides() -> dict:
    if OVERRIDES_PATH.exists():
        return json.loads(OVERRIDES_PATH.read_text(encoding="utf-8"))
    return {"hidden": [USERNAME, f"{USERNAME}.github.io"], "featured": [], "repos": {}}


def sync_github_repos(overrides: dict) -> dict:
    hidden = set(overrides.get("hidden", [])) | {USERNAME, f"{USERNAME}.github.io"}
    repo_overrides = overrides.get("repos", {})
    raw_repos = json.loads(
        http_get(
            f"https://api.github.com/users/{USERNAME}/repos?per_page=100&sort=pushed",
            is_github=True,
        )
    )

    repos = []
    for r in raw_repos:
        if r.get("private") or r.get("name") in hidden:
            continue

        name = r["name"]
        ov = repo_overrides.get(name, {})
        has_pages = bool(r.get("has_pages"))
        pages_url = f"https://{USERNAME}.github.io/{name}/" if has_pages else ""

        release_url = ov.get("release_url", "")
        release_tag = ov.get("release_tag", "")
        if not release_url and not r.get("fork"):
            try:
                rel = json.loads(
                    http_get(
                        f"https://api.github.com/repos/{USERNAME}/{name}/releases/latest",
                        is_github=True,
                    )
                )
                release_url = rel.get("html_url", "")
                release_tag = rel.get("tag_name", "")
            except urllib.error.HTTPError:
                pass
            except Exception:
                pass

        repos.append(
            {
                "name": name,
                "html_url": r.get("html_url", f"https://github.com/{USERNAME}/{name}"),
                "description": (r.get("description") or "").strip(),
                "language": r.get("language") or "",
                "topics": r.get("topics") or ov.get("topics", []),
                "stargazers_count": int(r.get("stargazers_count") or 0),
                "forks_count": int(r.get("forks_count") or 0),
                "fork": bool(r.get("fork")),
                "archived": bool(r.get("archived")),
                "has_pages": has_pages,
                "pages_url": pages_url,
                "homepage": (r.get("homepage") or "").strip(),
                "pushed_at": r.get("pushed_at") or "",
                "release_url": release_url,
                "release_tag": release_tag,
            }
        )

    repos.sort(key=lambda x: (x["fork"], -(datetime.fromisoformat(x["pushed_at"].replace("Z", "+00:00")).timestamp() if x["pushed_at"] else 0)))

    return {
        "updated_at": datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ"),
        "user": USERNAME,
        "repos": repos,
    }


def categorize_gitbook(title: str, url: str) -> str:
    low = f"{title} {url}".lower()
    if "/writesup/" in low or "write-up" in low or "cyberdefenders" in low or "tryhackme" in low:
        return "writeups"
    if any(k in low for k in ("hunt", "elk", "splunk", "atp", "detect", "attacks-and-detections", "use-case")):
        return "hunting"
    if any(k in low for k in ("forensic", "kql", "sentinel", "mde", "event-log", "file-system", "memory", "random-notes")):
        return "dfir"
    return "roadmaps"


def sync_gitbook() -> dict | None:
    try:
        text = http_get(GITBOOK_LLMS_URL, accept="text/plain", is_github=False)
    except Exception as exc:
        print(f"[warn] GitBook fetch failed: {exc}")
        return None

    pattern = re.compile(r"^\s*-\s*\[([^\]]+)\]\((https://0xmedhat\.gitbook\.io/whoami/[^)]+)\)(?::\s*(.*))?$")
    pages = []
    seen = set()

    for line in text.splitlines():
        m = pattern.match(line)
        if not m:
            continue
        title, url, summary = m.group(1).strip(), m.group(2).strip(), (m.group(3) or "").strip()
        if url.endswith("/llms.txt"):
            continue
        clean_url = re.sub(r"\.md$", "", url)
        if clean_url in seen:
            continue
        seen.add(clean_url)
        pages.append(
            {
                "title": title,
                "url": clean_url,
                "summary": summary,
                "category": categorize_gitbook(title, clean_url),
            }
        )

    if not pages:
        return None

    return {
        "updated_at": datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ"),
        "source": GITBOOK_LLMS_URL,
        "pages": pages,
    }


def write_if_changed(path: Path, payload: dict) -> bool:
    """Compare ignoring updated_at so we don't make noisy empty commits."""
    new_copy = dict(payload)
    new_cmp = {k: v for k, v in new_copy.items() if k != "updated_at"}
    if path.exists():
        try:
            old_data = json.loads(path.read_text(encoding="utf-8"))
            old_cmp = {k: v for k, v in old_data.items() if k != "updated_at"}
            if old_cmp == new_cmp:
                print(f"[skip] {path.name} unchanged")
                return False
        except Exception:
            pass
    path.write_text(json.dumps(payload, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
    print(f"[updated] {path.name}")
    return True


def main() -> None:
    DATA_DIR.mkdir(parents=True, exist_ok=True)
    overrides = load_overrides()

    projects = sync_github_repos(overrides)
    write_if_changed(PROJECTS_PATH, projects)

    gitbook = sync_gitbook()
    if gitbook is not None:
        write_if_changed(GITBOOK_PATH, gitbook)


if __name__ == "__main__":
    main()
