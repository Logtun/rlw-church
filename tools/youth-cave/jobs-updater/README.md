# RLW Youth Cave — Jobs Board Updater & Portrait Flyer Generator

This folder contains the scraper/importer script and 4:5 portrait flyer generator for the Youth Cave Jobs Board (`https://www.riversoflivingwater.site/youth/#jobs`).

## Files
- `update.py` — Fetches verified Nigeria jobs, tech roles, remote jobs, and scholarships across multiple sources and posts new/refreshed items to the Youth Cave Jobs API (`--dry-run` previews without posting; `--json` writes `picks.json`).
- `render_flyer.mjs` — Renders the weekly 4:5 portrait announcement flyer using Playwright Chromium.
- `portrait_template.html` — HTML/CSS template for the portrait flyer.

## Editing with Claude Code / Local Setup
1. Clone the repo:
   ```bash
   git clone https://github.com/Logtun/rlw-church.git
   cd rlw-church/tools/youth-cave/jobs-updater
   ```
2. Preview the scraper safely without modifying the live site:
   ```bash
   python3 update.py --dry-run
   ```
3. To render a sample flyer locally (requires Node.js + `npm i playwright` & `npx playwright install chromium`):
   ```bash
   node render_flyer.mjs "Dec 31, 2026" 34 120 ./Youth_Cave_Jobs_Board.jpg
   ```
4. The live Youth Cave frontend & worker source lives one folder up in `tools/youth-cave/` (`index.html`, `app.js`, `app.css`, `_worker.js`).

> **Security note:** Never commit `.key` (the live import key) or local `seen.json` / `picks.json` runtime state to this public repository.
