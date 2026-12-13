# SHIKI 21 · Fatar Gaza Portfolio

A single-page Hatsune Miku–themed developer portfolio built with vanilla **HTML, CSS, and JavaScript** — zero build step, responsive across desktop and mobile, preloaded via a real-progress intro screen, and cached with a Service Worker for Vercel deployment.

> *"The supremacy of 2D characters and clean code."*

---

## Features

- **Borderless Ambient Loading Screen**
  - Inline-styled teal backdrop (`index.html`) for instant first paint without flashes or white card borders.
  - Real asset preloading across all stylesheets, fonts, scripts, icons, stickers, and WebP illustrations listed in `assets-list.js` (does not block on external GitHub API calls).
  - Smooth ~3–4s pacing with a walking chibi progress bar, slide-right-in / slide-left-out status messages, a `9.8s` safety timeout cap so slow/failed requests never hang, and a slide-left exit into a gradual page fade-in.
- **Dashboard Hero & Miku Gallery**
  - Interactive 3-slide hero banner (`Intro`, `Featured Works`, `2D & Clean Code`) with clickable Miku illustration that spawns floating hearts/notes and plays a Web Audio synth chime.
  - Quick Search filter pills, live non-fork GitHub repo badge, student status card (`Student, XII SIJA 2`), and modal gallery viewer.
- **About & Track-Style Skills Bento**
  - Bento grid organized like Vocaloid music tracks (`TRACK 01` DevOps, `TRACK 02` Frontend, `TRACK 03` Backend, `TRACK 04` Other) with local SVG tech icons, hover equalizers, and a continuous tech-logo marquee.
- **Live GitHub Projects Showcase (`@Shiki-12`)**
  - Fetches non-fork public repositories from the GitHub REST API, pins featured repos (`madura_mart`, `portofolio-website`, `Neko-Image`, `Persona3-portofolio`), caches responses in `localStorage` for 1 hour, and falls back seamlessly to a local snapshot in `data.js` when offline or rate-limited.
  - Album-cover cards with spinning CD hover effect, plus search, language filter, sort (`Updated` / `Stars`), and paginated *Load more*.
- **Scroll-Drawn Journey Timeline & Contact**
  - Vertical timeline filling dynamically as you scroll, covering Fatar Gaza's education through `XII SIJA 2 — Frontend & DevOps` at SMKN 1 Cibinong.
  - One-click email copy with heart burst, GitHub/social links, and a Negi back-to-top button.
- **Service Worker Caching (`sw.js`) & Vercel Headers (`vercel.json`)**
  - Versioned `CacheStorage` (`miku-porto-v1`) that cleans up older cache versions on activation.
  - Cache-first + background refresh (`cache: 'no-cache'`) for images and fonts; network-first + cache fallback for HTML, CSS, JS, and `data.js`.
  - Automatically disabled on `localhost` / `127.0.0.1` so local live-reload tools don't serve stale files — append `?sw=1` to test SW caching locally.

---

## Project Structure

```text
├── index.html          # Main markup & inline first-paint loading screen
├── style.css           # Responsive styles, bento grid, CD cards & animations
├── script.js           # UI logic, GitHub API client, SW & real-progress loader
├── data.js             # Centralized profile, copy, skills, projects & journey data
├── assets-list.js      # Shared asset manifest for preloader and sw.js
├── sw.js               # Versioned Service Worker caching strategy
├── vercel.json         # Production Cache-Control headers for /sw.js & /assets/
└── assets/
    └── img/            # Optimized WebP illustrations, chibis, section stickers, icons & tech SVGs
```

Total active production asset weight: **~1.68 MB** (55 files across WebP, PNG, JPG, and SVG).

---

## Customization

1. **Content, Links, Skills & Timeline**: Edit `data.js` (`window.PORTFOLIO_DATA`).
2. **Preloaded / Cached Assets**: If you add or rename files under `assets/img/`, update `assets-list.js` (and bump `cacheVersion` in `assets-list.js` when deploying asset changes).
3. **Asset Naming**: Keep all paths lowercase/exact-case with no spaces for case-sensitive Linux hosting on Vercel.

---

## Local Development

Because browsers only register Service Workers over HTTP(S), serve the folder with any static server:

```bash
# Python
python -m http.server 8080

# or Node
npx serve .
```

- Default (`http://127.0.0.1:8080`): Service Worker stays unregistered so edits appear immediately.
- Test Service Worker & offline mode locally: open `http://127.0.0.1:8080/?sw=1`.

---

## Deploy to Vercel

No build command or output directory configuration is needed:

1. Push this repository to GitHub.
2. Import the repository in **Vercel** (`Framework Preset: Other`, Build Command empty, Output Directory `.`).
3. `vercel.json` automatically configures:
   - `/sw.js` -> `public, max-age=0, must-revalidate`
   - `/assets/(.*)` -> `public, max-age=86400, stale-while-revalidate=604800`

---

## Author

- **Name**: Fatar Gaza (`Shiki-12`)
- **Email**: [fatargaza21@gmail.com](mailto:fatargaza21@gmail.com)
- **GitHub**: [@Shiki-12](https://github.com/Shiki-12)
