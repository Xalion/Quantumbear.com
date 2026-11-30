# Quantum Bear Studios — Static Website (`quantumbear.com`)

Pure static HTML5, CSS3, and lightweight vanilla JavaScript website for **Quantum Bear Studios** and **Obsidian Border**, configured for direct deployment on **GitHub Pages**.

## Structure

- `/` (`index.html`) — Quantum Bear Studios Home & featured showcase
- `/obsidian-border/` (`obsidian-border/index.html`) — *Obsidian Border* game page
- `/about/` (`about/index.html`) — Studio/Founder intro & AI transparency (awaiting author copy)
- `/privacy/` (`privacy/index.html`) — Privacy Policy (Steam, Google Play, Apple App Store)
- `CNAME` — Custom domain (`quantumbear.com`)
- `.nojekyll` — Serves static folders cleanly without Jekyll processing
- `assets/` — Self-contained optimized WebP/PNG art, favicons, CSS, and JS

## Local Preview

Serve the repository root with any static HTTP server:

```powershell
python -m http.server 8080 --directory C:\UnrealProject\quantumbear-website
```

Then open `http://localhost:8080/`.

## Pre-Launch `TODO` Checklist

Search the HTML files for `TODO:` to fill in final launch items:

1. **Steam AppID URL** (`index.html`, `obsidian-border/index.html`): Replace `#steam-wishlist-placeholder` with `https://store.steampowered.com/app/<APP_ID>/Obsidian_Border/`.
2. **Game Trailer** (`obsidian-border/index.html`): Replace `PLACEHOLDER_VIDEO_ID` on `.trailer-embed[data-youtube-id]` (and its `<noscript>` / comment link) with the YouTube video ID.
3. **Screenshots 4 & 5** (`obsidian-border/index.html`): Drop `screenshot-04-*.webp` and `screenshot-05-*.webp` into `assets/screenshots/` and replace the two labeled placeholder slots.
4. **Press Kit ZIP** (`obsidian-border/index.html`): Replace `#press-kit-placeholder` with the Press Kit ZIP or Drive URL.
5. **About & Transparency Copy** (`about/index.html`): Replace the Lorem ipsum paragraphs in both sections with the founder's personal bio and AI transparency statement.
6. **Privacy Policy Date** (`privacy/index.html`): Insert the final effective date.
