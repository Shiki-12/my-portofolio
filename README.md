# SHIKI 21 · Fatar Gaza Portfolio

A single-page Hatsune Miku–themed developer portfolio built with **Next.js 15 (App Router), React 19, TypeScript, and CSS** — responsive across desktop and mobile, preloaded with real asset tracking, and cached with a Service Worker for Vercel deployment (`https://fatargz.my.id`).

> *"The supremacy of 2D characters and clean code."*

![Fatar Gaza Portfolio Demo View](public/demo_view.png)

---

## Features

- **Real-Progress Loading Screen & Service Worker (`public/sw.js`)**
  - Borderless pastel-teal ambient intro screen with `loading.webp`, walking Miku chibi progress bar, slide-right-in / slide-left-out status messages, warm-cache fast skip on repeat visits, and a `9s` hard timeout cap.
  - Versioned `CacheStorage` (`miku-porto-anim-v9`): cache-first + background refresh (`cache: 'no-cache'`) for `/assets/` media, `/_next/static/`, and fonts; network-first + cache fallback for document navigations. Disabled automatically on `localhost` / `127.0.0.1` unless `?sw=1` is appended.
- **Sticky Header & Animated Mobile Side Drawer (`HeaderNav.tsx`)**
  - Desktop full-width sticky header with avatar, GitHub icon, centered section links (`Home`–`Contact`), conditional CV button, and CTA pill.
  - On viewports `<= 960px`, opens a right-aligned slide-in side drawer with blurred backdrop, `STAGE MENU · 01` header, track-numbered staggered links (`00`–`06`), quick GitHub chip, chibi sticker, `Escape` / backdrop dismissal, and scroll lock.
- **Dashboard Hero & Miku Gallery (`HeroDashboard.tsx`)**
  - Interactive 3-slide hero banner (`Intro`, `Featured Project`, `Tagline`) with post-load letter-by-letter title reveal, bottom-up Miku entrance, sequential slide text transitions, and desktop-only cursor parallax.
  - Clickable Miku sparkle burst (hearts, music notes & Web Audio synth chime), Miku-only Gallery modal, Quick Search pills, live `30` Public Repos counter (`--`-free SSR default), student card (`Student, XII SIJA 2`), and Philosophy card.
- **2-Slide About Carousel & Compact Mobile Layout (`AboutSection.tsx`)**
  - **About Me** & **01 · My Favorite Person** carousel with slide-specific stickers (`about-me.png` / `about_her.png`), viewport-gated floating hearts on Slide 2, keyboard arrow controls, touch swipe, and compact `<= 768px` mobile framing.
- **Track-Style Skills Bento & Marquee (`SkillsSection.tsx`)**
  - Four music-track styled cards (`TRACK 01` DevOps, `TRACK 02` Frontend, `TRACK 03` Backend, `TRACK 04` Other) with local SVG tech icons, hover equalizers, and a decorative `aria-hidden` logo marquee paused automatically off-screen.
- **Live GitHub Projects Showcase (`ProjectsSection.tsx`)**
  - Fetches non-fork public repositories from `@Shiki-12` (`https://api.github.com/users/Shiki-12/repos?per_page=100&sort=updated`), highlights the 6 pinned repositories (**`my-portofolio`**, **`Aegis-pc`**, **`e-learning.jc`**, **`gameku-21`**, **`Persona3-portofolio`**, **`Neko-Image`**) with WebP preview covers and technology tags, caches in `localStorage` for 1 hour, and merges cleanly with `fallbackProjects`.
  - Desktop hover card tilt + spinning CD disc, smooth GPU FLIP layout transitions when searching/filtering/sorting, smart `Demo` / `Files` / `Repo` action links, and responsive **View more** pagination (`6` initially on desktop, `4` initially on mobile).
- **Floating Translucent Certificates Showcase (`CertificatesSection.tsx`)**
  - Placed below Projects (`04 · Certified Tracks`) with a frosted group switcher (`All` default balanced with `2` Red Hat + `2` ADINUSA + `2` Dicoding, plus `Red Hat`, `ADINUSA`, `Dicoding`, and `Others` tabs), responsive initial limits (`6` desktop / `4` mobile) with **View more**, multi-page WebP certificate sliders, and a high-blur zoom lightbox modal with external verification badges.
- **Journey Timeline, Now Playing & Contact (`JourneySection.tsx`, `NowPlayingPlayer.tsx`, `ContactSection.tsx`, `FooterSection.tsx`)**
  - Vertical timeline with scroll-drawn `scaleY` progress, walking chibi Miku (`translate3d`), and milestone pop animations through `XII SIJA 2 — Frontend & DevOps` at SMKN 1 Cibinong.
  - Bottom-right **Now Playing** mini navigator displaying active track/section, scroll-synced equalizer bars (no autoplay audio), `scaleX` page progress, and prev/next section controls.
  - One-click email copy with heart burst, GitHub / Steam / Instagram links, footer with 初音ミク brand + artist credits + Negi back-to-top button, respecting `prefers-reduced-motion` and pausing off-screen loops.
- **Metadata, Open Graph & SEO (`src/app/`)**
  - Configured for `https://fatargz.my.id/` with canonical URL, `#65c9c7` theme-color, SVG favicon, 180×180 `apple-touch-icon.png`, Open Graph (`1200×630` `og-cover.jpg`), Twitter Card, dynamic `/robots.txt`, `/sitemap.xml`, and Miku-themed `/not-found`.

---

## Project Structure

```text
├── next.config.ts              # Next.js configuration (unoptimized images)
├── tsconfig.json               # TypeScript compiler config (@/* path alias)
├── eslint.config.mjs           # ESLint flat config (Next Core Web Vitals + TypeScript)
├── vercel.json                 # Next.js preset & Cache-Control headers for /sw.js & /assets/
├── public/
│   ├── demo_view.png           # Portfolio preview screenshot used in README
│   ├── sw.js                   # Versioned Service Worker cache (miku-porto-anim-v9)
│   └── assets/img/             # Optimized WebP/PNG/JPG/SVG media, icons, certificates & screenshots
└── src/
    ├── app/
    │   ├── layout.tsx          # Google Fonts (Poppins/Inter), Metadata, OG, Icons & Viewport
    │   ├── page.tsx            # Home entry rendering <PortfolioApp />
    │   ├── not-found.tsx       # Custom Miku-themed 404 route
    │   ├── robots.ts           # Dynamic /robots.txt
    │   ├── sitemap.ts          # Dynamic /sitemap.xml
    │   └── globals.css         # Responsive styles, side drawer & GPU-only animations
    ├── data/
    │   ├── portfolio.ts        # Typed content, profile, skills, 30 repos, certificates & journey
    │   └── assets-list.ts      # Asset preloader manifest
    └── components/             # LoadingScreen, HeaderNav, HeroDashboard, RibbonDivider,
                                # AboutSection, SkillsSection, ProjectsSection, CertificatesSection,
                                # JourneySection, ContactSection, FooterSection, NowPlayingPlayer
```

---

## Local Development & Build

```bash
npm install
npm run dev      # http://localhost:3000 (append ?sw=1 to test Service Worker locally)
npm run lint     # ESLint + Next Core Web Vitals checks
npm run build    # Production build
npm run start    # Serve production build locally
```

---

## Author

- **Name**: Fatar Gaza (`Shiki-12`)
- **Website**: [fatargz.my.id](https://fatargz.my.id)
- **Email**: [fatargaza21@gmail.com](mailto:fatargaza21@gmail.com)
- **GitHub**: [@Shiki-12](https://github.com/Shiki-12)
