# SHIKI 21 · Fatar Gaza Portfolio

A single-page Hatsune Miku–themed developer portfolio responsive across desktop and mobile, preloaded with real asset tracking, Service Worker caching, and Vercel deployment support (`https://fatargz.my.id`).

> *"The supremacy of 2D characters and clean code."*

---

## Branches

| Branch | Stack | Description |
| :--- | :--- | :--- |
| **`next`** *(active / production)* | **Next.js 15 (App Router) + React 19 + TypeScript** | Full Next.js migration with Metadata/SEO routes, featured project screenshots & tech tags, GPU-only scroll/cursor/FLIP animations, and the **Now Playing** mini navigator. |
| **`main`** *(legacy vanilla)* | **HTML, CSS & Vanilla JavaScript** | Original zero-build-step baseline (`index.html`, `style.css`, `script.js`, `data.js`, `assets-list.js`, `sw.js`). |

---

## Features

- **Real-Progress Loading Screen & Service Worker**
  - Borderless pastel-teal ambient intro screen with `loading.webp`, walking Miku chibi progress bar, slide-right-in / slide-left-out status messages, warm-cache fast skip on repeat visits, and a safety timeout cap so slow requests never hang.
  - Versioned `CacheStorage` (`public/sw.js` on `next`, `sw.js` on `main`): cache-first + background refresh (`cache: 'no-cache'`) for images, static assets, and fonts; network-first + cache fallback for document navigations. Disabled automatically on `localhost` / `127.0.0.1` unless `?sw=1` is appended.
- **Dashboard Hero & Miku Gallery**
  - Interactive 3-slide hero banner (`Intro`, `Featured Project`, `Tagline`) with letter-by-letter reveal, bottom-up Miku entrance, sequential slide text transitions, desktop-only cursor parallax, clickable Miku burst (hearts, notes & Web Audio synth chime), Miku-only Gallery modal, Quick Search pills, live GitHub repo counter, student status card (`Student, XII SIJA 2`), and Philosophy card.
- **2-Slide About Carousel & Compact Mobile Layout**
  - **About Me** & **My Favorite Person** slider with slide-specific stickers (`about-me.png` / `about_her.png`), floating hearts when Slide 2 is visible (`next`), keyboard Left/Right navigation, touch swipe support, and compact mobile layout (`<= 768px`).
- **Track-Style Skills Bento & Marquee**
  - Bento grid organized as music tracks (`TRACK 01` DevOps, `TRACK 02` Frontend, `TRACK 03` Backend, `TRACK 04` Other) with local SVG tech icons, hover equalizers, and a continuous decorative marquee (`aria-hidden="true"`).
- **Live GitHub Projects Showcase (`@Shiki-12`)**
  - Fetches non-fork public repositories from the GitHub REST API, pins featured projects (`my-portofolio`, `e-learning.jc`, `gameku-21`, `Persona3-portofolio`, `Neko-Image`, `Project-Hotaru`), caches responses in `localStorage` for 1 hour, and falls back to local data when offline or rate-limited.
  - Album-cover cards with spinning CD hover effect, search/language filter/sort (`Updated` & `Stars`), paginated *Load more*, plus featured demo screenshots, technology tags, and `Demo` / `Files` / `Repo` action links (`next`).
- **Scroll-Drawn Journey Timeline, Contact & Now Playing**
  - Vertical timeline filled dynamically on scroll with a walking chibi runner & milestone pop animations (`next`), covering Fatar Gaza's education through `XII SIJA 2 — Frontend & DevOps` at SMKN 1 Cibinong.
  - Contact card with one-click email copy + heart burst, Steam / Instagram / GitHub links, footer with 初音ミク logo, artist credits & Negi back-to-top button, and a bottom-right **Now Playing** scroll progress/section navigator (`next`), all respecting `prefers-reduced-motion` and pausing off-screen loops.
- **SEO, Open Graph & Error Handling**
  - Configured for `https://fatargz.my.id/` with canonical URL, `#65c9c7` theme-color, SVG favicon, 180×180 `apple-touch-icon.png`, Open Graph (`1200×630` `og-cover.jpg`), Twitter Card, `robots.txt`, `sitemap.xml`, and Miku-themed `404` page.

---

## Project Structure

### `next` Branch (Next.js App Router)

```text
├── next.config.ts              # Next.js config (unoptimized images)
├── tsconfig.json               # TypeScript compiler config (@/* path alias)
├── vercel.json                 # Vercel Next.js preset & Cache-Control headers
├── public/
│   ├── sw.js                   # Versioned Service Worker cache
│   └── assets/img/             # Optimized WebP/PNG/JPG/SVG media, icons & demo screenshots
└── src/
    ├── app/
    │   ├── layout.tsx          # Google Fonts (Poppins/Inter), Metadata, OG, Icons & Viewport
    │   ├── page.tsx            # Home entry rendering <PortfolioApp />
    │   ├── not-found.tsx       # Miku-themed 404 route
    │   ├── robots.ts           # Dynamic /robots.txt
    │   ├── sitemap.ts          # Dynamic /sitemap.xml
    │   └── globals.css         # Styles, responsive rules & GPU-friendly animations
    ├── data/
    │   ├── portfolio.ts        # Typed content, profile, skills, repos & journey data
    │   └── assets-list.ts      # Asset preloader manifest
    └── components/             # LoadingScreen, HeaderNav, HeroDashboard, RibbonDivider,
                                # AboutSection, SkillsSection, ProjectsSection,
                                # JourneySection, ContactSection, FooterSection, NowPlayingPlayer
```

### `main` Branch (Vanilla HTML / CSS / JS)

```text
├── index.html                  # Main markup, SEO meta tags & inline loading screen
├── 404.html                    # Custom Miku-themed 404 page
├── style.css                   # Responsive styles, bento grid, CD cards & animations
├── script.js                   # UI logic, GitHub API client, SW & preloader
├── data.js                     # Centralized content, profile, skills, projects & journey
├── assets-list.js              # Asset preloader manifest
├── sw.js                       # Versioned Service Worker cache
├── vercel.json                 # Production Cache-Control headers for /sw.js & /assets/
└── assets/img/                 # Optimized WebP illustrations, stickers, icons & tech SVGs
```

---

## Local Development

### On `next` branch (Next.js)

```bash
npm install
npm run dev      # http://localhost:3000 (append ?sw=1 to test Service Worker locally)
npm run lint     # ESLint + Next Core Web Vitals checks
npm run build    # Production build
npm run start    # Serve production build locally
```

### On `main` branch (Vanilla HTML/CSS/JS)

Open `index.html` with VS Code Live Server (or any static HTTP server, e.g., `npx serve .` or Laragon). Append `?sw=1` on localhost if you want to test Service Worker caching locally.

---

## Author

- **Name**: Fatar Gaza (`Shiki-12`)
- **Website**: [fatargz.my.id](https://fatargz.my.id)
- **Email**: [fatargaza21@gmail.com](mailto:fatargaza21@gmail.com)
- **GitHub**: [@Shiki-12](https://github.com/Shiki-12)
