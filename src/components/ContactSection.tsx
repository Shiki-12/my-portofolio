"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { PORTFOLIO_DATA } from "@/data/portfolio";

interface ContactSectionProps {
  onShowToast: (msg: string) => void;
}

interface HeartParticle {
  id: number;
  left: string;
  tx: string;
  ty: string;
  rot: string;
}

export default function ContactSection({ onShowToast }: ContactSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [inView, setInView] = useState(false);
  const [hearts, setHearts] = useState<HeartParticle[]>([]);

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

  const linkItems = [
    {
      label: `GitHub (@${PORTFOLIO_DATA.profile.githubUsername})`,
      url: PORTFOLIO_DATA.profile.githubUrl,
      icon: "/assets/img/icons/icon-github.png",
    },
    ...PORTFOLIO_DATA.profile.websites.map((w) => ({
      label: w.label,
      url: w.url,
      icon: w.icon || "/assets/img/icons/icon-external.png",
    })),
  ];

  const spawnHearts = () => {
    const now = Date.now();
    const created: HeartParticle[] = Array.from({ length: 6 }, (_, i) => ({
      id: now + i,
      left: `${20 + Math.random() * 60}%`,
      tx: `${(Math.random() - 0.5) * 90}px`,
      ty: `${-35 - Math.random() * 55}px`,
      rot: `${(Math.random() - 0.5) * 45}deg`,
    }));
    setHearts((prev) => [...prev, ...created]);
    setTimeout(() => {
      setHearts((prev) => prev.filter((item) => !created.some((c) => c.id === item.id)));
    }, 950);
  };

  const handleCopyEmail = async () => {
    const email = PORTFOLIO_DATA.profile.email;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(email);
      } else {
        const tmp = document.createElement("textarea");
        tmp.value = email;
        tmp.style.position = "fixed";
        tmp.style.opacity = "0";
        document.body.appendChild(tmp);
        tmp.select();
        document.execCommand("copy");
        tmp.remove();
      }
      spawnHearts();
      onShowToast(`Copied ${email}! ♥`);
    } catch {
      onShowToast(`Email: ${email}`);
    }
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      className={`portfolio-section section-contact${inView ? " is-inview" : " is-offscreen"}`}
    >
      <div className="contact-card has-sticker">
        <img
          id="sticker-contact"
          src={PORTFOLIO_DATA.images.sectionStickers.contact.src}
          alt=""
          aria-hidden="true"
          className="section-sticker sticker-contact"
          loading="lazy"
        />
        <div className="contact-visual">
          <div id="contact-image-slot" className="contact-image-slot">
            <img
              src={PORTFOLIO_DATA.images.contact.src}
              alt={PORTFOLIO_DATA.images.contact.alt}
              loading="lazy"
            />
          </div>
        </div>

        <div className="contact-content">
          <span className="section-eyebrow">05 · Say Hello</span>
          <h2 className="section-title">Let&apos;s Connect!</h2>
          <p className="section-subtitle">
            Want to collaborate on a frontend project, DevOps setup, or chat about 2D aesthetics? Copy my email or reach out via my links below.
          </p>

          <div className="copy-email-wrap">
            <button
              id="btn-copy-email"
              type="button"
              className="btn-aqua-pill copy-email-btn"
              onClick={handleCopyEmail}
            >
              <span id="contact-email-text">{PORTFOLIO_DATA.profile.email}</span>
              <span className="copy-badge">Copy Email</span>
            </button>
            <div id="email-hearts-layer" className="email-hearts-layer" aria-hidden="true">
              {hearts.map((h) => (
                <img
                  key={h.id}
                  src="/assets/img/icons/heart-pink.png"
                  alt=""
                  className="burst-particle"
                  style={
                    {
                      left: h.left,
                      top: "10%",
                      "--tx": h.tx,
                      "--ty": h.ty,
                      "--rot": h.rot,
                    } as CSSProperties
                  }
                />
              ))}
            </div>
          </div>

          <div id="contact-links" className="contact-links">
            {linkItems.map((l) => (
              <a
                key={l.url}
                href={l.url}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-link-pill"
              >
                <img src={l.icon} alt="" aria-hidden="true" loading="lazy" />
                <span>{l.label}</span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
