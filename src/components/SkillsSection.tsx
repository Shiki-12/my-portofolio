"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { PORTFOLIO_DATA } from "@/data/portfolio";

export default function SkillsSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [inView, setInView] = useState(true);
  const allSkills = PORTFOLIO_DATA.skills.flatMap((g) => g.items);
  const marqueeItems = [...allSkills, ...allSkills];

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

  return (
    <section
      id="skills"
      ref={sectionRef}
      className={`portfolio-section section-skills${inView ? " is-inview" : " is-offscreen"}`}
    >
      <div className="section-header-with-sticker reveal-pop">
        <div className="section-header-center">
          <span className="section-eyebrow">02 · Stack &amp; Tools</span>
          <h2 className="section-title">Skills &amp; Technologies</h2>
          <p className="section-subtitle">
            Technologies, frameworks, and DevOps tools I use to build fast, reliable software ♪
          </p>
        </div>
        <img
          id="sticker-skills"
          src={PORTFOLIO_DATA.images.sectionStickers.skills.src}
          alt=""
          aria-hidden="true"
          className="section-sticker sticker-skills"
          loading="lazy"
        />
      </div>

      <div id="skills-grid" className="skills-bento-grid">
        {PORTFOLIO_DATA.skills.map((group) => (
          <article
            key={group.track}
            className={`skill-cat-card ${group.sizeClass}`}
            style={{ "--track-accent": group.accent } as CSSProperties}
          >
            <div className="skill-track-header">
              <div className="track-meta">
                <span className="track-badge">{group.track}</span>
                <h3>{group.category}</h3>
                <p className="track-subtitle">{group.subtitle}</p>
              </div>
              <div className="track-eq" aria-hidden="true">
                <span className="eq-bar" style={{ "--h": "45%", "--d": "0s" } as CSSProperties} />
                <span className="eq-bar" style={{ "--h": "85%", "--d": "0.15s" } as CSSProperties} />
                <span className="eq-bar" style={{ "--h": "60%", "--d": "0.3s" } as CSSProperties} />
                <span className="eq-bar" style={{ "--h": "92%", "--d": "0.45s" } as CSSProperties} />
              </div>
            </div>
            <div className="skill-pills-wrap">
              {group.items.map((item) => (
                <span key={item.name} className="skill-pill">
                  <img src={item.icon} alt="" aria-hidden="true" loading="lazy" />
                  <span>{item.name}</span>
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>

      <div className="skills-marquee-wrap" aria-hidden="true">
        <div id="skills-marquee-track" className="skills-marquee-track">
          {marqueeItems.map((item, idx) => (
            <span key={`${item.name}-${idx}`} className="marquee-tech-item" aria-hidden="true">
              <img src={item.icon} alt="" aria-hidden="true" />
              <span>{item.name}</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
