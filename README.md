# SHIKI 21 · Fatar Gaza Portfolio (Next.js App Router)

A single-page Hatsune Miku–themed developer portfolio built with **Next.js (App Router), React, TypeScript, and CSS**, responsive across desktop and mobile, preloaded with real asset tracking and cached via a Service Worker for Vercel deployment (`https://fatargz.my.id`).

> *"The supremacy of 2D characters and clean code."*

---

## Features

- **Real-Progress Loading Screen & Service Worker (`public/sw.js`)**
  - Borderless pastel-teal ambient intro screen with `loading.webp`, walking Miku chibi progress bar, slide-right-in / slide-left-out status messages, warm-cache fast skip (`< 0.5s` on repeat visits), and `9s` hard timeout cap.
  - Cache-first + background refresh (`cache: 'no-cache'`) for `/assets/` media, `/_next/static/`, and fonts; network-first for document navigation. Disabled automatically on `localhost` / `127.0.0.1` unless `?sw=1` is appended.
- **Metadata, Icons & Open Graph (`src/app/layout.tsx`)**
  - Configured via Next.js Metadata & Viewport API: `https://fatargz.my.id/`, canonical URL, `#65c9c7` theme-color, SVG favicon, 180×180 `apple-touch-icon.png`, Twitter Card, and 1200×630 `og-cover.jpg`.
  - Native `src/app/robots.ts`, `src/app/sitemap.ts`, and Miku-themed `src/app/not-found.tsx` (`/404`).
- **Hero Dashboard, 2-Slide About & Interactive Sections**
  - Interactive 3-slide hero banner with Pocky Miku click burst + Web Audio synth chime, Miku-only Gallery modal, Quick Search project pills, and live GitHub repo badge.
  - 2-slide About carousel (**About Me** & **My Favorite Person**) with section-switching stickers (`about-me.png` / `about_her.png`), keyboard arrows, touch swipe, and compact `<= 768px` mobile layout.
  - Track-style Skills bento board (`DevOps`, `Frontend`, `Backend`, `Other`), live GitHub Projects grid (`@Shiki-12` + pinned org repo `e-learning.jc` + live demo links), scroll-drawn Journey timeline, Contact section with Steam/Instagram/GitHub icons & email copy hearts, and Negi back-to-top footer.

---

## Project Structure

```text
├── next.config.ts              # Next.js configuration (unoptimized images)
├── tsconfig.json               # TypeScript compiler config (@/* path alias)
├── vercel.json                 # Production Cache-Control headers for /sw.js & /assets/
├── public/
│   ├── sw.js                   # Versioned Service Worker cache
│   └── assets/img/             # Optimized WebP/PNG/JPG/SVG portfolio media & icons
└── src/
    ├── app/
    │   ├── layout.tsx          # Fonts (Poppins/Inter), Metadata, OG, Icons & Viewport
    │   ├── page.tsx            # Home entry rendering <PortfolioApp />
    │   ├── not-found.tsx       # Miku-themed 404 route
    │   ├── robots.ts           # Dynamic /robots.txt
    │   ├── sitemap.ts          # Dynamic /sitemap.xml
    │   └── globals.css         # Full responsive styling & animations
    ├── data/
    │   ├── portfolio.ts        # Typed content, profile, skills, repos & journey data
    │   └── assets-list.ts      # Asset preloader manifest
    └── components/             # HeaderNav, HeroDashboard, AboutSection, SkillsSection,
                                # ProjectsSection, JourneySection, ContactSection, etc.
```

---

## Development & Build

```bash
npm install
npm run dev      # http://localhost:3000 (add ?sw=1 to test Service Worker locally)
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
