"use client";

import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent, type TouchEvent } from "react";
import { PORTFOLIO_DATA } from "@/data/portfolio";

interface AboutSectionProps {
  activeSlide: number;
  onSlideChange: (idx: number) => void;
}

const SLIDE_HEARTS = [
  { left: "12%", top: "18%", size: 18, dur: "3.4s", del: "0s" },
  { left: "44%", top: "12%", size: 14, dur: "4.1s", del: "0.7s" },
  { left: "84%", top: "20%", size: 20, dur: "3.7s", del: "0.3s" },
  { left: "58%", top: "76%", size: 15, dur: "4.3s", del: "1.1s" },
  { left: "90%", top: "68%", size: 17, dur: "3.5s", del: "0.5s" },
];

export default function AboutSection({ activeSlide, onSlideChange }: AboutSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [inView, setInView] = useState(false);
  const fav = PORTFOLIO_DATA.favoritePerson;
  const isEnabled = Boolean(fav && fav.enabled);
  const [favImgError, setFavImgError] = useState(false);

  const touchStartX = useRef(0);
  const touchStartY = useRef(0);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || !("IntersectionObserver" in window)) {
      setInView(true);
      return;
    }
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => setInView(entry.isIntersecting));
      },
      { rootMargin: "100px 0px" }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const totalSlides = 2;
  const goTo = (index: number) => {
    if (!isEnabled) return;
    const target = ((index % totalSlides) + totalSlides) % totalSlides;
    onSlideChange(target);
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (!isEnabled) return;
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      goTo(activeSlide - 1);
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      goTo(activeSlide + 1);
    }
  };

  const handleTouchStart = (e: TouchEvent<HTMLDivElement>) => {
    if (!e.touches?.length) return;
    touchStartX.current = e.touches[0].clientX;
    touchStartY.current = e.touches[0].clientY;
  };

  const handleTouchEnd = (e: TouchEvent<HTMLDivElement>) => {
    if (!isEnabled || !e.changedTouches?.length) return;
    const dx = e.changedTouches[0].clientX - touchStartX.current;
    const dy = e.changedTouches[0].clientY - touchStartY.current;
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) {
      goTo(dx < 0 ? activeSlide + 1 : activeSlide - 1);
    }
  };

  const showRealFavPhoto = Boolean(fav.photoReady && fav.photo && !favImgError);

  return (
    <section
      id="about"
      ref={sectionRef}
      className={`portfolio-section section-about${inView ? " is-inview" : " is-offscreen"}`}
    >
      <div
        id="about-slider-shell"
        className={`about-slider-shell has-sticker${!isEnabled ? " is-single" : ""}${
          isEnabled && activeSlide === 1 ? " is-slide-2" : ""
        }`}
        onKeyDown={handleKeyDown}
      >
        <img
          id="sticker-about"
          src={PORTFOLIO_DATA.images.sectionStickers.about.src}
          alt=""
          aria-hidden="true"
          className="section-sticker sticker-about"
          loading="lazy"
        />
        {isEnabled ? (
          <img
            id="sticker-about-her"
            src={PORTFOLIO_DATA.images.sectionStickers.aboutHer.src}
            alt=""
            aria-hidden="true"
            className="section-sticker sticker-about-her"
            loading="lazy"
          />
        ) : null}

        <div
          id="about-slider-viewport"
          className="about-slider-viewport"
          tabIndex={isEnabled ? 0 : undefined}
          aria-roledescription={isEnabled ? "carousel" : undefined}
          aria-label={isEnabled ? "About Me and My Favorite Person slides" : undefined}
          onTouchStart={isEnabled ? handleTouchStart : undefined}
          onTouchEnd={isEnabled ? handleTouchEnd : undefined}
        >
          <div
            id="about-slider-track"
            className="about-slider-track"
            style={{
              transform: !isEnabled || activeSlide === 0 ? "translateX(0%)" : "translateX(-50%)",
            }}
          >
            {/* Slide 1: About Me */}
            <div
              className="about-slide about-slide-me"
              role={isEnabled ? "group" : undefined}
              aria-roledescription={isEnabled ? "slide" : undefined}
              aria-label={isEnabled ? "Slide 1 of 2: About Me" : undefined}
              aria-hidden={isEnabled && activeSlide !== 0 ? true : undefined}
            >
              <div className="about-grid">
                <div className="about-head-group reveal-slide-left">
                  <span className="section-eyebrow">01 · About</span>
                  <h2 id="about-heading" className="section-title">
                    {PORTFOLIO_DATA.about.heading}
                  </h2>
                  <p id="about-subtitle" className="section-subtitle">
                    {PORTFOLIO_DATA.about.subtitle}
                  </p>
                </div>

                <div className="about-visual reveal-slide-right">
                  <div id="about-image-slot" className="about-frame">
                    <img
                      src={PORTFOLIO_DATA.images.about.src}
                      alt={PORTFOLIO_DATA.images.about.alt}
                      loading="lazy"
                    />
                  </div>
                </div>

                <div className="about-body-group reveal-slide-left">
                  <div id="about-paragraphs" className="about-paragraphs">
                    {PORTFOLIO_DATA.about.paragraphs.map((p, i) => (
                      <p key={i}>{p}</p>
                    ))}
                  </div>
                  <div id="about-fun-facts" className="fun-facts-grid">
                    {PORTFOLIO_DATA.about.funFacts.map((f) => (
                      <div key={f.label} className="fun-fact-card">
                        <span className="fun-fact-label">{f.label}</span>
                        <span className="fun-fact-value">{f.value}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Slide 2: My Favorite Person */}
            {isEnabled ? (
              <div
                id="about-slide-favorite"
                className="about-slide about-slide-favorite"
                role="group"
                aria-roledescription="slide"
                aria-label="Slide 2 of 2: My Favorite Person"
                aria-hidden={activeSlide !== 1}
              >
                <div className="about-grid">
                  {activeSlide === 1 && inView ? (
                    <div className="about-fav-hearts" aria-hidden="true">
                      {SLIDE_HEARTS.map((h, i) => (
                        <img
                          key={i}
                          src="/assets/img/icons/heart-pink.png"
                          alt=""
                          className="about-fav-heart"
                          style={
                            {
                              left: h.left,
                              top: h.top,
                              width: h.size,
                              height: h.size,
                              "--dur": h.dur,
                              "--del": h.del,
                            } as CSSProperties
                          }
                        />
                      ))}
                    </div>
                  ) : null}
                  <div className="about-head-group">
                    <span className="section-eyebrow">01 · My Favorite Person</span>
                    <h2 id="fav-heading" className="section-title">
                      {fav.name}
                    </h2>
                    <p id="fav-subtitle" className="section-subtitle">
                      {fav.subtitle}
                    </p>
                  </div>

                  <div className="about-visual">
                    <div id="fav-image-slot" className="about-frame">
                      {showRealFavPhoto ? (
                        <img
                          src={fav.photo}
                          alt={`Photo of ${fav.name}`}
                          loading="lazy"
                          onError={() => setFavImgError(true)}
                        />
                      ) : (
                        <div className="fav-photo-placeholder">
                          <img src="/assets/img/icons/heart-pink.png" alt="" aria-hidden="true" loading="lazy" />
                          <span className="fav-placeholder-path">{fav.photo}</span>
                          <p className="fav-placeholder-note">
                            Placeholder photo — add your image file and set photoReady: true
                          </p>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="about-body-group">
                    <div id="fav-paragraphs" className="about-paragraphs">
                      {fav.paragraphs.map((p, i) => (
                        <p key={i}>{p}</p>
                      ))}
                    </div>
                    <div id="fav-info-cards" className="fun-facts-grid">
                      {fav.infoCards.map((c) => (
                        <div key={c.label} className="fun-fact-card">
                          <span className="fun-fact-label">{c.label}</span>
                          <span className="fun-fact-value">{c.value}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ) : null}
          </div>
        </div>

        {isEnabled ? (
          <div id="about-controls" className="about-controls">
            <button
              id="about-prev-btn"
              type="button"
              className="about-arrow about-arrow-prev"
              aria-label="Previous About slide"
              onClick={() => goTo(activeSlide - 1)}
            >
              <span aria-hidden="true">&lt;</span>
            </button>

            <div id="about-dots" className="about-dots" role="tablist" aria-label="About section slides">
              <button
                type="button"
                className={`about-dot${activeSlide === 0 ? " active" : ""}`}
                data-about-slide="0"
                role="tab"
                aria-selected={activeSlide === 0}
                aria-label="Slide 1: About Me"
                onClick={() => goTo(0)}
              />
              <button
                type="button"
                className={`about-dot${activeSlide === 1 ? " active" : ""}`}
                data-about-slide="1"
                role="tab"
                aria-selected={activeSlide === 1}
                aria-label="Slide 2: My Favorite Person"
                onClick={() => goTo(1)}
              />
            </div>

            <button
              id="about-next-btn"
              type="button"
              className="about-arrow about-arrow-next"
              aria-label="Next About slide"
              onClick={() => goTo(activeSlide + 1)}
            >
              <span aria-hidden="true">&gt;</span>
            </button>
          </div>
        ) : null}
      </div>
    </section>
  );
}
