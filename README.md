# Quantum Bear Studios — Static Website (`quantumbear.com`)

Pure static HTML5, CSS3, and lightweight vanilla JavaScript website for **Quantum Bear Studios** and **Obsidian Border**, configured for direct deployment on **GitHub Pages**.

## Structure

- `/` (`index.html`) — Quantum Bear Studios Home & featured showcase
- `/obsidian-border/` (`obsidian-border/index.html`) — *Obsidian Border* game page
- `/press/` (`press/index.html`) — *Obsidian Border* official press kit (fact sheet, bios, key art, 1080p screenshots, videos, GIFs, downloadable ZIP bundles)
- `/about/` (`about/index.html`) — Studio/Founder intro & AI transparency
- `/privacy/` (`privacy/index.html`) — Privacy Policy (Steam, Google Play, Apple App Store)
- `CNAME` — Custom domain (`quantumbear.com`)
- `.nojekyll` — Serves static folders cleanly without Jekyll processing
- `assets/` — Self-contained optimized WebP/PNG art, screenshots, press kit downloads, favicons, CSS, and JS

## Local Preview

Serve the repository root with any static HTTP server, run from the repository root:

```powershell
python -m http.server 8080 --directory .
```

Then open `http://localhost:8080/`.

## Pre-Launch `TODO` Checklist

Search the HTML files for `TODO:` to fill in final launch items:

1. **Steam AppID URL** (`index.html`, `obsidian-border/index.html`): Replace `#steam-wishlist-placeholder` with `https://store.steampowered.com/app/<APP_ID>/Obsidian_Border/`.
2. **Game Trailer** (`obsidian-border/index.html`, `press/index.html`): Wired to `qjF623c5bd4` (verified).
3. **Steam Screenshots** (`obsidian-border/index.html`): Added all 8 Steam screenshots (`screenshot-04` through `screenshot-11`, done).
4. **Press Kit** (`press/index.html`, `obsidian-border/index.html`): Published at `/press/` with self-hosted downloadable ZIPs under `/assets/press/downloads/` (done).
5. **Privacy Policy Date** (`privacy/index.html`): Insert the final effective date.
