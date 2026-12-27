# medhattfathy.github.io

Personal portfolio & knowledge hub for **Medhat Fathy (`0xmedhat`)** — Cyber Security Analyst @ Coordinates ME (`InfoSec | SOC | Threat Hunting | DFIR`).

Live site: **https://medhattfathy.github.io/**  
GitBook Whoami & Notes: **https://0xmedhat.gitbook.io/whoami**

## Features

- **Bilingual UI (EN / AR)** with automatic LTR/RTL switching and **Dark / Light** theme toggle.
- **Automatic Project Sync (Two Layers)**:
  1. **Live GitHub API refresh** on page load (cached in `localStorage` for 1 minute with `no-store` + manual refresh button) — any new **public** repo you create appears automatically right away.
  2. **Scheduled GitHub Actions workflow** (`.github/workflows/update-portfolio.yml`) running hourly (`0 * * * *`, and on manual `workflow_dispatch`) to update `data/projects.json` (including GitHub Pages live links & latest release tags) and `data/gitbook.json` from `https://0xmedhat.gitbook.io/whoami/llms.txt`.
- **Clean separation** between **Original Projects** and **Curated / Forked Resources**, with instant search and dynamic language filter chips.
- **Zero private repo exposure** — only public GitHub repositories are ever synced or displayed.

## Customizing Descriptions / Featured Repos

Edit [`data/overrides.json`](data/overrides.json) to:
- Add repos to `featured` so they pin to the top.
- Hide repos by adding their names to `hidden`.
- Supply custom EN/AR descriptions, `live_url`, `release_url`, or `topics`.

## Local Preview

Open `index.html` through any local static server, e.g.:

```bash
python -m http.server 8080
```

To test the sync script manually:

```bash
python scripts/sync_portfolio.py
```
