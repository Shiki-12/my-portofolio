"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import LoadingScreen from "./LoadingScreen";
import HeaderNav from "./HeaderNav";
import HeroDashboard from "./HeroDashboard";
import RibbonDivider from "./RibbonDivider";
import AboutSection from "./AboutSection";
import SkillsSection from "./SkillsSection";
import ProjectsSection from "./ProjectsSection";
import CertificatesSection from "./CertificatesSection";
import JourneySection from "./JourneySection";
import ContactSection from "./ContactSection";
import FooterSection from "./FooterSection";
import NowPlayingPlayer from "./NowPlayingPlayer";
import {
  getFallbackGithubState,
  loadClientGithubData,
  type ClientGithubState,
} from "@/lib/github-client";

interface ModalState {
  open: boolean;
  title: string;
  content: ReactNode;
}

export default function PortfolioApp() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isScrolling, setIsScrolling] = useState(false);
  const [scrollPct, setScrollPct] = useState(0);
  const [timelineFillPct, setTimelineFillPct] = useState(0);
  const [activeSection, setActiveSection] = useState("home");
  const [aboutSlide, setAboutSlide] = useState(0);
  const [projectSearch, setProjectSearch] = useState("");
  const [githubState, setGithubState] = useState<ClientGithubState>(() => getFallbackGithubState());
  const [cvUrlAvailable, setCvUrlAvailable] = useState<string | null>(null);
  const scrollIdleTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const [toastMsg, setToastMsg] = useState("Notification");
  const [toastVisible, setToastVisible] = useState(false);
  const toastTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const [modal, setModal] = useState<ModalState>({
    open: false,
    title: "Details",
    content: null,
  });

  const timelineRef = useRef<HTMLDivElement | null>(null);

  const showToast = useCallback((message: string) => {
    setToastMsg(message);
    setToastVisible(true);
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => {
      setToastVisible(false);
    }, 2600);
  }, []);

  const playMikuChime = useCallback(() => {
    try {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      const notes = [523.25, 659.25, 783.99, 1046.5];
      const now = ctx.currentTime;
      notes.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "triangle";
        osc.frequency.setValueAtTime(freq, now + idx * 0.09);
        gain.gain.setValueAtTime(0.001, now + idx * 0.09);
        gain.gain.exponentialRampToValueAtTime(0.12, now + idx * 0.09 + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.09 + 0.26);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + idx * 0.09);
        osc.stop(now + idx * 0.09 + 0.28);
      });
    } catch {
      // Audio playback blocked
    }
  }, []);

  // Scroll effects (sticky header shrink, progress bar, Journey timeline line)
  useEffect(() => {
    const updateScroll = () => {
      const scrollY = window.scrollY || window.pageYOffset;
      setIsScrolled(scrollY > 24);

      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const pct = Math.min(100, Math.max(0, (scrollY / maxScroll) * 100));
      setScrollPct(pct);

      if (timelineRef.current) {
        const rect = timelineRef.current.getBoundingClientRect();
        const triggerY = window.innerHeight * 0.65;
        const progress = Math.min(
          1,
          Math.max(0, (triggerY - rect.top) / Math.max(1, rect.height))
        );
        setTimelineFillPct(progress * 100);
      }
    };

    const onScrollEvent = () => {
      setIsScrolling(true);
      if (scrollIdleTimerRef.current) clearTimeout(scrollIdleTimerRef.current);
      scrollIdleTimerRef.current = setTimeout(() => {
        setIsScrolling(false);
      }, 240);
      updateScroll();
    };

    updateScroll();
    window.addEventListener("scroll", onScrollEvent, { passive: true });
    window.addEventListener("resize", updateScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScrollEvent);
      window.removeEventListener("resize", updateScroll);
      if (scrollIdleTimerRef.current) clearTimeout(scrollIdleTimerRef.current);
    };
  }, []);

  // IntersectionObserver for active nav & reveal animations
  useEffect(() => {
    const sections = document.querySelectorAll(
      "#home, #about, #skills, #projects, #certificates, #journey, #contact"
    );
    const revealEls = document.querySelectorAll(
      ".reveal-slide-left, .reveal-slide-right, .reveal-pop, .peek-chibi, .section-sticker"
    );

    if (!("IntersectionObserver" in window)) {
      revealEls.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const navObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: "-35% 0px -50% 0px", threshold: 0.01 }
    );
    sections.forEach((sec) => navObs.observe(sec));

    const revealObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
          }
        });
      },
      { threshold: 0.02 }
    );
    revealEls.forEach((el) => revealObs.observe(el));

    return () => {
      navObs.disconnect();
      revealObs.disconnect();
    };
  }, []);

  // Crawl/sync GitHub data into client cache on load (uses 1h localStorage cache cleanly)
  useEffect(() => {
    let active = true;
    loadClientGithubData().then((state) => {
      if (active) setGithubState(state);
    });
    return () => {
      active = false;
    };
  }, []);

  const handleRefreshGithub = useCallback(async () => {
    showToast("Crawling fresh data from @Shiki-12...");
    const fresh = await loadClientGithubData({ forceRefresh: true });
    setGithubState(fresh);
    if (fresh.source === "github-live") {
      showToast(`Synced ${fresh.repos.length} repos! Refreshing page...`);
      setTimeout(() => {
        window.location.reload();
      }, 380);
    } else {
      showToast("GitHub unreachable right now — using fallback cache.");
    }
  }, [showToast]);

  // Conditional CV check (only show if cvUrl set & exists)
  useEffect(() => {
    const url = (PORTFOLIO_DATA.profile.cvUrl || "").trim();
    if (!url) return;
    fetch(url, { method: "HEAD" })
      .then((res) => {
        if (res.ok) setCvUrlAvailable(url);
      })
      .catch(() => undefined);
  }, []);

  // Escape closes modal
  useEffect(() => {
    const onKey = (e: globalThis.KeyboardEvent) => {
      if (e.key === "Escape" && modal.open) {
        setModal((m) => ({ ...m, open: false }));
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [modal.open]);

  const handleQuickSearch = useCallback(
    (query: string) => {
      setProjectSearch(query);
      const el = document.getElementById("projects");
      if (el) el.scrollIntoView({ behavior: "smooth" });
      showToast(`Filtering projects by "${query}"`);
    },
    [showToast]
  );

  const openAboutSlideOne = useCallback(() => {
    setAboutSlide(0);
  }, []);

  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <LoadingScreen />

      <div className="scroll-progress-wrap" aria-hidden="true">
        <div
          id="scroll-progress-fill"
          className="scroll-progress-fill"
          style={{ width: `${scrollPct.toFixed(2)}%` }}
        />
      </div>

      <div className="bg-watermark" aria-hidden="true">
        <img
          id="bg-ambient-img"
          src={PORTFOLIO_DATA.images.background.src}
          alt=""
          className="bg-watermark-img"
          width={1177}
          height={662}
        />
        <img
          src="/assets/img/icons/heart-watermark.png"
          alt=""
          className="bg-heart bg-heart-1"
          width={52}
          height={52}
        />
        <img
          src="/assets/img/icons/heart-watermark.png"
          alt=""
          className="bg-heart bg-heart-2"
          width={44}
          height={44}
        />
      </div>

      <HeaderNav
        isScrolled={isScrolled}
        activeSection={activeSection}
        cvUrlAvailable={cvUrlAvailable}
        onAboutLinkClick={openAboutSlideOne}
      />

      <main id="main-content" className="page-main" tabIndex={-1}>
        <HeroDashboard
          repoCount={githubState.repos.length}
          liveBio={githubState.bio}
          onQuickSearch={handleQuickSearch}
          onAboutLinkClick={openAboutSlideOne}
          onOpenModal={(title, content) => setModal({ open: true, title, content })}
          onShowToast={showToast}
          onPlayChime={playMikuChime}
        />

        <RibbonDivider tilt="left" peekSide="left" isScrolling={isScrolling} />

        <AboutSection activeSlide={aboutSlide} onSlideChange={setAboutSlide} />

        <SkillsSection />

        <RibbonDivider tilt="right" reverse peekSide="right" isScrolling={isScrolling} />

        <ProjectsSection
          repos={githubState.repos}
          featuredRepoNames={githubState.featuredRepoNames}
          searchQuery={projectSearch}
          onSearchChange={setProjectSearch}
        />

        <RibbonDivider tilt="left" isScrolling={isScrolling} />

        <CertificatesSection />

        <RibbonDivider tilt="right" reverse isScrolling={isScrolling} />

        <JourneySection
          timelineRef={timelineRef}
          timelineFillPct={timelineFillPct}
          isScrolling={isScrolling}
        />

        <RibbonDivider tilt="left" isScrolling={isScrolling} />

        <ContactSection onShowToast={showToast} onRefreshGithub={handleRefreshGithub} />
      </main>

      <FooterSection />

      <NowPlayingPlayer
        activeSection={activeSection}
        scrollPct={scrollPct}
        isScrolling={isScrolling}
        onAboutSelected={openAboutSlideOne}
      />

      <div
        id="app-modal"
        className="app-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
        hidden={!modal.open}
        onClick={(e) => {
          if (e.target === e.currentTarget) setModal((m) => ({ ...m, open: false }));
        }}
      >
        <div className="modal-box">
          <div className="modal-header">
            <h3 id="modal-title">{modal.title}</h3>
            <button
              id="modal-close"
              type="button"
              className="modal-close-btn"
              aria-label="Close modal"
              onClick={() => setModal((m) => ({ ...m, open: false }))}
            >
              <img src="/assets/img/icons/icon-close-dark.png" alt="" aria-hidden="true" />
            </button>
          </div>
          <div id="modal-body" className="modal-body">
            {modal.content}
          </div>
        </div>
      </div>

      <div
        id="toast-banner"
        className={`toast-banner${toastVisible ? " is-visible" : ""}`}
        role="status"
        aria-live="polite"
      >
        <span className="toast-dot" aria-hidden="true" />
        <span id="toast-text">{toastMsg}</span>
      </div>
    </>
  );
}
