"use client";

import { useState } from "react";
import { PORTFOLIO_DATA } from "@/data/portfolio";

interface HeaderNavProps {
  isScrolled: boolean;
  activeSection: string;
  cvUrlAvailable: string | null;
  onAboutLinkClick: () => void;
}

const NAV_ITEMS = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "journey", label: "Journey" },
  { id: "contact", label: "Contact" },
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

  return (
    <header id="site-header" className={`site-header${isScrolled ? " is-scrolled" : ""}`}>
      <div className="header-inner">
        <div className="header-left">
          <a
            href="#home"
            className="avatar-btn"
            title="Fatar Gaza — Avatar art by yosk6000"
            aria-label="Fatar Gaza Home"
          >
            <img
              id="header-avatar"
              src={PORTFOLIO_DATA.images.avatar.src}
              alt="Hatsune Miku avatar art by yosk6000"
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
            className="hamburger-btn"
            aria-label="Toggle navigation menu"
            aria-expanded={drawerOpen}
            aria-controls="mobile-drawer"
            title="Menu"
            onClick={() => setDrawerOpen((prev) => !prev)}
          >
            <img src="/assets/img/icons/icon-menu.png" alt="" aria-hidden="true" />
          </button>
        </div>
      </div>

      <nav
        id="mobile-drawer"
        className="mobile-drawer"
        aria-label="Mobile Navigation"
        hidden={!drawerOpen}
      >
        {NAV_ITEMS.map((item) => (
          <a
            key={item.id}
            href={`#${item.id}`}
            className={`mobile-nav-link${activeSection === item.id ? " active" : ""}`}
            data-section={item.id}
            onClick={() => handleNavClick(item.id, true)}
          >
            {item.label}
          </a>
        ))}
        <div className="mobile-drawer-actions">
          {cvUrlAvailable ? (
            <a
              id="mobile-cv-btn"
              href={cvUrlAvailable}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline-pill"
              download
              onClick={() => setDrawerOpen(false)}
            >
              Download CV
            </a>
          ) : null}
          <a
            href="#contact"
            className="btn-aqua-pill"
            onClick={() => setDrawerOpen(false)}
          >
            Contact me
          </a>
        </div>
      </nav>
    </header>
  );
}
