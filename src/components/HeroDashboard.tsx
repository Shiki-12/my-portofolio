"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { PORTFOLIO_DATA, type DashboardCard } from "@/data/portfolio";

interface HeroDashboardProps {
  repoCount: number;
  liveBio?: string;
  onQuickSearch: (query: string) => void;
  onAboutLinkClick: () => void;
  onOpenModal: (title: string, content: ReactNode) => void;
  onShowToast: (msg: string) => void;
  onPlayChime: () => void;
}

interface BurstParticle {
  id: number;
  src: string;
  left: string;
  top: string;
  tx: string;
  ty: string;
  rot: string;
}

const SPARKLES = [
  { left: "6%", top: "18%", dur: "3.2s", del: "0.1s" },
  { left: "14%", top: "10%", dur: "4.1s", del: "0.7s" },
  { left: "23%", top: "22%", dur: "3.6s", del: "0.3s" },
  { left: "31%", top: "12%", dur: "4.5s", del: "1.1s" },
  { left: "39%", top: "28%", dur: "3.1s", del: "0.5s" },
  { left: "45%", top: "10%", dur: "3.8s", del: "1.4s" },
  { left: "50%", top: "38%", dur: "4.3s", del: "0.2s" },
  { left: "54%", top: "16%", dur: "3.4s", del: "0.9s" },
  { left: "59%", top: "32%", dur: "4.0s", del: "1.6s" },
  { left: "64%", top: "13%", dur: "3.7s", del: "0.4s" },
  { left: "42%", top: "62%", dur: "3.9s", del: "1.2s" },
  { left: "48%", top: "81%", dur: "3.3s", del: "0.6s" },
  { left: "56%", top: "70%", dur: "4.2s", del: "1.5s" },
  { left: "35%", top: "82%", dur: "4.4s", del: "1.0s" },
  { left: "19%", top: "74%", dur: "4.0s", del: "1.3s" },
  { left: "9%", top: "65%", dur: "3.8s", del: "0.9s" },
];

export default function HeroDashboard({
  repoCount,
  liveBio,
  onQuickSearch,
  onAboutLinkClick,
  onOpenModal,
  onShowToast,
  onPlayChime,
}: HeroDashboardProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const heroOuterRef = useRef<HTMLDivElement | null>(null);
  const [inView, setInView] = useState(true);
  const [slideIdx, setSlideIdx] = useState(0);
  const [isSwitching, setIsSwitching] = useState(false);
  const [bursts, setBursts] = useState<BurstParticle[]>([]);
  const [bouncingChibi, setBouncingChibi] = useState<number | null>(null);
  const [cardLikes, setCardLikes] = useState<number[]>(() =>
    PORTFOLIO_DATA.images.dashboardCards.map((c) => c.likes)
  );

  const activeSlide = PORTFOLIO_DATA.heroSlides[slideIdx] || PORTFOLIO_DATA.heroSlides[0];

  // Pause hero ambient loops when scrolled out of viewport
  useEffect(() => {
    const el = sectionRef.current;
    if (!el || !("IntersectionObserver" in window)) return;
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => setInView(entry.isIntersecting));
      },
      { rootMargin: "120px 0px" }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  // Desktop-only smooth cursor parallax for Miku and hearts (transform-only via CSS vars)
  useEffect(() => {
    const outer = heroOuterRef.current;
    if (!outer) return;

    const canHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const wideEnough = window.innerWidth > 960;

    if (!canHover || reducedMotion || !wideEnough || !inView) {
      outer.style.setProperty("--hx", "0");
      outer.style.setProperty("--hy", "0");
      return;
    }

    let targetX = 0;
    let targetY = 0;
    let curX = 0;
    let curY = 0;
    let rafId = 0;
    let active = true;

    const tick = () => {
      if (!active) return;
      curX += (targetX - curX) * 0.1;
      curY += (targetY - curY) * 0.1;
      outer.style.setProperty("--hx", curX.toFixed(4));
      outer.style.setProperty("--hy", curY.toFixed(4));
      if (Math.abs(targetX - curX) > 0.002 || Math.abs(targetY - curY) > 0.002) {
        rafId = requestAnimationFrame(tick);
      } else {
        rafId = 0;
      }
    };

    const startLoop = () => {
      if (!rafId) rafId = requestAnimationFrame(tick);
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const rect = outer.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      targetX = Math.max(-1, Math.min(1, nx));
      targetY = Math.max(-1, Math.min(1, ny));
      startLoop();
    };

    const onPointerLeave = () => {
      targetX = 0;
      targetY = 0;
      startLoop();
    };

    outer.addEventListener("pointermove", onPointerMove, { passive: true });
    outer.addEventListener("pointerleave", onPointerLeave, { passive: true });

    return () => {
      active = false;
      if (rafId) cancelAnimationFrame(rafId);
      outer.removeEventListener("pointermove", onPointerMove);
      outer.removeEventListener("pointerleave", onPointerLeave);
    };
  }, [inView]);

  const handleSelectSlide = (index: number) => {
    if (index === slideIdx) return;
    setIsSwitching(true);
    setTimeout(() => {
      setSlideIdx(index);
      setIsSwitching(false);
    }, 240);
  };

  const spawnHeroBurst = () => {
    const icons = ["/assets/img/icons/heart-pink.png", "/assets/img/icons/icon-music-note.png"];
    const now = Date.now();
    const created: BurstParticle[] = Array.from({ length: 7 }, (_, i) => ({
      id: now + i,
      src: icons[i % icons.length],
      left: `${35 + Math.random() * 45}%`,
      top: `${25 + Math.random() * 35}%`,
      tx: `${(Math.random() - 0.5) * 140}px`,
      ty: `${-45 - Math.random() * 90}px`,
      rot: `${(Math.random() - 0.5) * 60}deg`,
    }));
    setBursts((prev) => [...prev, ...created]);
    setTimeout(() => {
      setBursts((prev) => prev.filter((item) => !created.some((c) => c.id === item.id)));
    }, 980);
    onPlayChime();
    onShowToast("Miku cheered for you! ♪");
  };

  const openArtworkModal = (card: DashboardCard, idx: number) => {
    const hasArtist = Boolean(card.artist && card.artist.trim());
    const modalTitle = hasArtist ? `${card.title} — ${card.artist}` : card.title;
    const modalLeftLabel = hasArtist ? `Artist: ${card.artist}` : card.title;

    const renderBody = (likes: number) => (
      <>
        <div
          style={{
            maxWidth: 260,
            margin: "0 auto 14px",
            borderRadius: 18,
            overflow: "hidden",
            border: "1px solid #e3f2f4",
          }}
        >
          <img src={card.src} alt={card.title} style={{ width: "100%", height: "auto" }} />
        </div>
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "center",
            gap: 8,
            marginBottom: 14,
          }}
        >
          {card.tags.map((t) => (
            <span
              key={t}
              style={{
                padding: "4px 12px",
                borderRadius: 999,
                background: "#e8f8f8",
                color: "#17575b",
                fontSize: 12,
                fontWeight: 700,
              }}
            >
              {t}
            </span>
          ))}
        </div>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            paddingTop: 12,
            borderTop: "1px solid #edf5f6",
          }}
        >
          <strong>{modalLeftLabel}</strong>
          <button
            id="modal-like-btn"
            type="button"
            className="btn-aqua-pill"
            style={{ background: "#ff5c93", color: "#fff" }}
            onClick={() => {
              const updated = likes + 1;
              setCardLikes((prev) => prev.map((v, i) => (i === idx ? updated : v)));
              onOpenModal(modalTitle, renderBody(updated));
              onShowToast(`Liked ${card.title}!`);
            }}
          >
            ♥ {likes}
          </button>
        </div>
      </>
    );

    onOpenModal(modalTitle, renderBody(cardLikes[idx] ?? card.likes));
  };

  const openGalleryModal = () => {
    const allItems = [
      ...PORTFOLIO_DATA.images.dashboardCards.map((c) => ({
        src: c.src,
        title: c.title,
        artist: c.artist,
      })),
      ...PORTFOLIO_DATA.images.galleryExtras,
    ];
    onOpenModal(
      "Miku Gallery",
      <>
        <p style={{ margin: "0 0 10px" }}>
          Curated Hatsune Miku illustrations and icons in this portfolio.
        </p>
        <div className="modal-gallery-grid">
          {allItems.map((item) => {
            const caption =
              item.artist && item.artist.trim() ? `${item.title} · ${item.artist}` : item.title;
            return (
              <div key={item.src + item.title} className="modal-gallery-item">
                <img src={item.src} alt={item.title} loading="lazy" />
                <div className="modal-gallery-caption">{caption}</div>
              </div>
            );
          })}
        </div>
      </>
    );
  };

  const triggerChibiBounce = (id: number) => {
    setBouncingChibi(null);
    requestAnimationFrame(() => setBouncingChibi(id));
    onShowToast("Miku says hi! ♪");
  };

  return (
    <section
      id="home"
      ref={sectionRef}
      className={`section-home${inView ? " is-inview" : " is-offscreen"}`}
      aria-label="Home Dashboard"
    >
      <div className="hero-outer" ref={heroOuterRef}>
        <div className="hero-card">
          <div className="hero-wave" aria-hidden="true" />
          <div className="hero-sparkles" aria-hidden="true">
            {SPARKLES.map((s, i) => (
              <span
                key={i}
                className="sparkle-dot"
                style={
                  {
                    left: s.left,
                    top: s.top,
                    "--dur": s.dur,
                    "--del": s.del,
                  } as CSSProperties
                }
              />
            ))}
          </div>

          <div className="hero-content">
            <div className="hero-brand-row">
              <img
                src="/assets/img/icons/miku-logo-jp.png"
                alt="Hatsune Miku"
                className="hero-jp-logo"
              />
              <span id="hero-slide-badge" className="hero-slide-badge">
                {activeSlide.badge}
              </span>
            </div>

            <div
              id="hero-text-block"
              className={`hero-text-block${isSwitching ? " is-switching" : ""}`}
            >
              <p id="hero-role" className="hero-role hero-stagger-item hero-stagger-1">
                {activeSlide.role}
              </p>
              <h1
                id="hero-title"
                className="hero-title hero-stagger-item hero-stagger-2"
                aria-label={activeSlide.title}
              >
                {Array.from(activeSlide.title).map((ch, idx) => (
                  <span
                    key={`${slideIdx}-${idx}`}
                    aria-hidden="true"
                    className={`hero-title-char${ch === " " ? " is-space" : ""}`}
                    style={{ "--ci": idx } as CSSProperties}
                  >
                    {ch === " " ? " " : ch}
                  </span>
                ))}
              </h1>
              <p id="hero-desc" className="hero-desc hero-stagger-item hero-stagger-3">
                {slideIdx === 0 && liveBio ? liveBio : activeSlide.desc}
              </p>

              <div className="hero-cta-row hero-stagger-item hero-stagger-4">
                <a
                  id="hero-cta-btn"
                  href={activeSlide.ctaTarget}
                  className="hero-cta-link"
                  onClick={() => {
                    if (activeSlide.ctaTarget === "#about") onAboutLinkClick();
                  }}
                >
                  {activeSlide.ctaLabel}
                </a>
              </div>
            </div>

            <div className="hero-dots" role="tablist" aria-label="Hero Slides">
              {PORTFOLIO_DATA.heroSlides.map((s, idx) => (
                <button
                  key={s.badge}
                  type="button"
                  className={`slide-dot${slideIdx === idx ? " active" : ""}`}
                  data-slide={idx}
                  role="tab"
                  aria-selected={slideIdx === idx}
                  aria-label={`Slide ${idx + 1}: ${s.badge}`}
                  onClick={() => handleSelectSlide(idx)}
                />
              ))}
            </div>
          </div>

          <div className="hero-spacer" aria-hidden="true" />

          <div className="hero-miku-mobile">
            <button
              type="button"
              className="hero-miku-trigger"
              aria-label="Play Miku sparkle burst"
              onClick={spawnHeroBurst}
            >
              <img
                id="hero-miku-img-mobile"
                src={PORTFOLIO_DATA.images.hero.src}
                alt=""
                aria-hidden="true"
                className="hero-miku-img"
                fetchPriority="high"
              />
            </button>
          </div>
        </div>

        <div className="hero-miku-desktop">
          <div className="hero-parallax-layer hero-parallax-heart-1" aria-hidden="true">
            <img
              src="/assets/img/icons/heart-pink.png"
              alt=""
              aria-hidden="true"
              className="hero-heart hero-heart-1"
            />
          </div>
          <div className="hero-parallax-layer hero-parallax-heart-2" aria-hidden="true">
            <img
              src="/assets/img/icons/heart-pink.png"
              alt=""
              aria-hidden="true"
              className="hero-heart hero-heart-2"
            />
          </div>
          <div id="hero-burst-layer" className="hero-burst-layer" aria-hidden="true">
            {bursts.map((p) => (
              <img
                key={p.id}
                src={p.src}
                alt=""
                className="burst-particle"
                style={
                  {
                    left: p.left,
                    top: p.top,
                    "--tx": p.tx,
                    "--ty": p.ty,
                    "--rot": p.rot,
                  } as CSSProperties
                }
              />
            ))}
          </div>
          <div className="hero-parallax-layer hero-parallax-miku">
            <button
              type="button"
              id="hero-miku-trigger"
              className="hero-miku-trigger"
              aria-label="Click Hatsune Miku for hearts and music notes"
              onClick={spawnHeroBurst}
            >
              <img
                id="hero-miku-img"
                src={PORTFOLIO_DATA.images.hero.src}
                alt={PORTFOLIO_DATA.images.hero.alt}
                className="hero-miku-img"
                fetchPriority="high"
              />
            </button>
          </div>
        </div>
      </div>

      <div className="dashboard-grid">
        <div className="dash-col dash-gallery">
          <div>
            <button
              id="btn-gallery-header"
              type="button"
              className="section-mini-heading"
              onClick={openGalleryModal}
            >
              <span>Miku Gallery</span>
              <img src="/assets/img/icons/icon-chevron-right.png" alt="" aria-hidden="true" />
            </button>
            <div id="dashboard-gallery-cards" className="gallery-pair">
              {PORTFOLIO_DATA.images.dashboardCards.map((card, idx) => (
                <article
                  key={card.title}
                  className="artwork-card"
                  onClick={() => openArtworkModal(card, idx)}
                >
                  <img src={card.src} alt={card.title} loading="lazy" />
                </article>
              ))}
            </div>
          </div>
          <button
            id="btn-view-more-gallery"
            type="button"
            className="view-more-btn"
            onClick={openGalleryModal}
          >
            View Gallery
          </button>
        </div>

        <div className="dash-col dash-search">
          <h2 className="dash-heading">Quick Search</h2>
          <div id="quick-search-list" className="quick-search-list">
            {PORTFOLIO_DATA.quickSearches.map((pill) => (
              <button
                key={pill.label}
                type="button"
                className="search-pill"
                style={{
                  backgroundColor: pill.bg,
                  color: pill.darkText ? "#14262e" : "#ffffff",
                  borderColor: pill.border ? "#e2eff1" : "transparent",
                }}
                onClick={() => onQuickSearch(pill.query)}
              >
                <img
                  src={
                    pill.darkText
                      ? "/assets/img/icons/icon-search-dark.png"
                      : "/assets/img/icons/icon-search-white.png"
                  }
                  alt=""
                  aria-hidden="true"
                />
                <span>{pill.label}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="dash-col dash-chibis">
          <div id="chibi-card-1" className="chibi-card">
            <img
              src={PORTFOLIO_DATA.images.chibiSticker1.src}
              alt={PORTFOLIO_DATA.images.chibiSticker1.alt}
              className={`chibi-sticker${bouncingChibi === 1 ? " is-bouncing" : ""}`}
              loading="lazy"
              onClick={() => triggerChibiBounce(1)}
            />
          </div>
          <div id="chibi-card-2" className="chibi-card">
            <img
              src={PORTFOLIO_DATA.images.chibiSticker2.src}
              alt={PORTFOLIO_DATA.images.chibiSticker2.alt}
              className={`chibi-sticker${bouncingChibi === 2 ? " is-bouncing" : ""}`}
              loading="lazy"
              onClick={() => triggerChibiBounce(2)}
            />
          </div>
        </div>

        <div className="dash-col dash-highlights">
          <a href="#projects" className="info-card">
            <div className="info-icon-box">
              <img src="/assets/img/icons/feature-01.png" alt="01" loading="lazy" />
            </div>
            <div className="info-text">
              <h3>
                <span id="repo-count-badge">{repoCount}</span> Public Repos
              </h3>
              <p>All of my projects from GitHub @Shiki-12.</p>
            </div>
          </a>

          <a href="#journey" className="info-card">
            <div className="info-icon-box">
              <img
                id="student-card-icon"
                src={PORTFOLIO_DATA.images.studentIcon.src}
                alt={PORTFOLIO_DATA.images.studentIcon.alt}
                className="rounded-full student-avatar-icon"
                loading="lazy"
              />
            </div>
            <div className="info-text">
              <h3 id="card-status-title">{PORTFOLIO_DATA.profile.status}</h3>
              <p id="card-status-sub">Frontend Developer &amp; DevOps explorer.</p>
            </div>
          </a>

          <button
            id="btn-tagline-chime"
            type="button"
            className="info-card"
            onClick={() => {
              onPlayChime();
              onShowToast(PORTFOLIO_DATA.profile.tagline);
            }}
          >
            <div className="info-icon-box">
              <img src="/assets/img/icons/feature-song.png" alt="Tagline" loading="lazy" />
            </div>
            <div className="info-text">
              <h3>Philosophy</h3>
              <p id="card-tagline-text">{PORTFOLIO_DATA.profile.tagline}</p>
            </div>
          </button>
        </div>
      </div>

      <div className="scroll-down-wrap">
        <a
          href="#about"
          className="scroll-down-btn"
          aria-label="Scroll down to About section"
          onClick={onAboutLinkClick}
        >
          <span>Scroll down</span>
          <span className="scroll-down-arrow" aria-hidden="true">
            ↓
          </span>
        </a>
      </div>
    </section>
  );
}
