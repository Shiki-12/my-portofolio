"use client";

import { useEffect, useState, type CSSProperties } from "react";
import { PORTFOLIO_DATA } from "@/data/portfolio";

interface HeaderNavProps {
  isScrolled: boolean;
  activeSection: string;
  cvUrlAvailable: string | null;
  onAboutLinkClick: () => void;
}

const NAV_ITEMS = [
  { id: "home", track: "00", label: "Home" },
  { id: "about", track: "01", label: "About" },
  { id: "skills", track: "02", label: "Skills" },
  { id: "projects", track: "03", label: "Projects" },
  { id: "certificates", track: "04", label: "Certificates" },
  { id: "journey", track: "05", label: "Journey" },
  { id: "contact", track: "06", label: "Contact" },
];

export default function HeaderNav({
  isScrolled,
  activeSection,
  cvUrlAvailable,
  onAboutLinkClick,
}: HeaderNavProps) {
  const [drawerOpen, setDrawerOpen] = useState(false);

  const handleNavClick = (sectionId: string, closeDrawer = false) => {
    if (sectionId === "about") {
      onAboutLinkClick();
    }
    if (closeDrawer) {
      setDrawerOpen(false);
    }
  };

  useEffect(() => {
    if (!drawerOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setDrawerOpen(false);
        document.getElementById("btn-hamburger")?.focus();
      }
    };
    const onResize = () => {
      if (window.innerWidth > 960) setDrawerOpen(false);
    };

    document.addEventListener("keydown", onKeyDown);
    window.addEventListener("resize", onResize, { passive: true });
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("resize", onResize);
    };
  }, [drawerOpen]);

  return (
    <>
      <header id="site-header" className={`site-header${isScrolled ? " is-scrolled" : ""}`}>
        <div className="header-inner">
          <div className="header-left">
            <a
              href="#home"
              className="avatar-btn"
              title="Fatar Gaza"
              aria-label="Fatar Gaza Home"
            >
              <img
                id="header-avatar"
                src={PORTFOLIO_DATA.images.avatar.src}
                alt="Hatsune Miku "
              />
            </a>
            <a
              id="header-github"
              href={PORTFOLIO_DATA.profile.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="icon-square-btn"
              title={`GitHub — ${PORTFOLIO_DATA.profile.githubUsername}`}
              aria-label={`GitHub Profile ${PORTFOLIO_DATA.profile.githubUsername}`}
            >
              <img src="/assets/img/icons/icon-github.png" alt="" aria-hidden="true" />
            </a>
          </div>

          <nav className="header-nav" aria-label="Primary Navigation">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`nav-link${activeSection === item.id ? " active" : ""}`}
                data-section={item.id}
                onClick={() => handleNavClick(item.id)}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="header-right">
            {cvUrlAvailable ? (
              <a
                id="header-cv-btn"
                href={cvUrlAvailable}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline-pill header-cta"
                download
              >
                Download CV
              </a>
            ) : null}
            <a href="#contact" className="btn-aqua-pill header-cta">
              Contact me
            </a>
            <button
              id="btn-hamburger"
              type="button"
              className={`hamburger-btn${drawerOpen ? " is-open" : ""}`}
              aria-label={drawerOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={drawerOpen}
              aria-controls="mobile-drawer"
              title="Menu"
              onClick={() => setDrawerOpen((prev) => !prev)}
            >
              <img src="/assets/img/icons/icon-menu.png" alt="" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      <div
        className={`mobile-drawer-backdrop${drawerOpen ? " is-open" : ""}`}
        aria-hidden="true"
        onClick={() => setDrawerOpen(false)}
      />

      <aside
        id="mobile-drawer"
        className={`mobile-drawer${drawerOpen ? " is-open" : ""}`}
        aria-label="Mobile Navigation Drawer"
        aria-hidden={!drawerOpen}
      >
        <div className="mobile-drawer-header">
          <div className="mobile-drawer-brand">
            <img
              src={PORTFOLIO_DATA.images.avatar.src}
              alt=""
              aria-hidden="true"
              className="mobile-drawer-avatar"
            />
            <div className="mobile-drawer-brand-text">
              <span className="mobile-drawer-eyebrow">STAGE MENU · 01</span>
              <strong className="mobile-drawer-name">{PORTFOLIO_DATA.profile.name}</strong>
            </div>
          </div>
          <button
            id="mobile-drawer-close"
            type="button"
            className="mobile-drawer-close"
            aria-label="Close navigation drawer"
            onClick={() => setDrawerOpen(false)}
          >
            <img src="/assets/img/icons/icon-close-dark.png" alt="" aria-hidden="true" />
          </button>
        </div>

        <nav className="mobile-drawer-nav" aria-label="Mobile Sections">
          {NAV_ITEMS.map((item, idx) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={`mobile-nav-link${activeSection === item.id ? " active" : ""}`}
              style={{ "--mi": idx } as CSSProperties}
              data-section={item.id}
              tabIndex={drawerOpen ? 0 : -1}
              onClick={() => handleNavClick(item.id, true)}
            >
              <span className="mobile-nav-track">{item.track}</span>
              <span className="mobile-nav-label">{item.label}</span>
              <span className="mobile-nav-dot" aria-hidden="true" />
            </a>
          ))}
        </nav>

        <div className="mobile-drawer-footer">
          <div className="mobile-drawer-actions">
            {cvUrlAvailable ? (
              <a
                id="mobile-cv-btn"
                href={cvUrlAvailable}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline-pill"
                download
                tabIndex={drawerOpen ? 0 : -1}
                onClick={() => setDrawerOpen(false)}
              >
                Download CV
              </a>
            ) : null}
            <a
              href="#contact"
              className="btn-aqua-pill mobile-drawer-cta"
              tabIndex={drawerOpen ? 0 : -1}
              onClick={() => setDrawerOpen(false)}
            >
              Contact me
            </a>
          </div>

          <div className="mobile-drawer-social-row">
            <a
              href={PORTFOLIO_DATA.profile.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mobile-social-chip"
              tabIndex={drawerOpen ? 0 : -1}
              onClick={() => setDrawerOpen(false)}
            >
              <img src="/assets/img/icons/icon-github.png" alt="" aria-hidden="true" />
              <span>GitHub</span>
            </a>
            <img
              src={PORTFOLIO_DATA.images.chibiSticker1.src}
              alt=""
              aria-hidden="true"
              className="mobile-drawer-chibi"
            />
          </div>
        </div>
      </aside>
    </>
  );
}
