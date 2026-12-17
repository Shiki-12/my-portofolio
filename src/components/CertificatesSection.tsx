"use client";

import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type TouchEvent,
} from "react";
import {
  CERTIFICATES,
  CERTIFICATE_ALL_TAGLINE,
  CERTIFICATE_GROUPS,
  PORTFOLIO_DATA,
  type CertificateFilterGroup,
  type CertificateGroup,
  type CertificateItem,
} from "@/data/portfolio";

const DESKTOP_VISIBLE_LIMIT = 6;
const MOBILE_VISIBLE_LIMIT = 4;

function getGroupThemeClass(group: CertificateFilterGroup): string {
  if (group === "ALL") return "cert-theme-all";
  if (group === "Red Hat") return "cert-theme-redhat";
  if (group === "ADINUSA") return "cert-theme-adinusa";
  if (group === "Dicoding") return "cert-theme-dicoding";
  return "cert-theme-others";
}

const PRIMARY_ALL_GROUPS: CertificateGroup[] = ["Red Hat", "ADINUSA", "Dicoding"];

function getBalancedAllCertificates(items: CertificateItem[]): CertificateItem[] {
  const primaryBuckets = PRIMARY_ALL_GROUPS.map((id) => items.filter((c) => c.group === id));
  const balanced: CertificateItem[] = [];
  const maxLen = Math.max(0, ...primaryBuckets.map((b) => b.length));
  for (let i = 0; i < maxLen; i += 1) {
    for (const bucket of primaryBuckets) {
      if (bucket[i]) balanced.push(bucket[i]);
    }
  }
  const rest = items.filter((c) => !PRIMARY_ALL_GROUPS.includes(c.group));
  return [...balanced, ...rest];
}

function getCertPages(cert: CertificateItem): string[] {
  return cert.pages && cert.pages.length > 0 ? cert.pages : [cert.file];
}

export default function CertificatesSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const tabsRef = useRef<HTMLDivElement | null>(null);
  const tabBtnRefs = useRef<Map<CertificateFilterGroup, HTMLButtonElement>>(new Map());
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const touchStartXRef = useRef<number | null>(null);

  const [inView, setInView] = useState(false);
  const [activeGroup, setActiveGroup] = useState<CertificateFilterGroup>("ALL");
  const [isMobile, setIsMobile] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [cardPageMap, setCardPageMap] = useState<Record<string, number>>({});
  const [gliderStyle, setGliderStyle] = useState<{
    left: number;
    top: number;
    width: number;
    height: number;
    ready: boolean;
  }>({
    left: 0,
    top: 0,
    width: 0,
    height: 0,
    ready: false,
  });
  const [modalState, setModalState] = useState<{ certIndex: number; pageIndex: number } | null>(null);

  useEffect(() => {
    if (typeof window.matchMedia !== "function") return;
    const mq = window.matchMedia("(max-width: 768px)");
    const sync = () => setIsMobile(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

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

  const groupTabs = useMemo(
    () => [
      { id: "ALL" as CertificateFilterGroup, label: "All", count: CERTIFICATES.length },
      ...CERTIFICATE_GROUPS.map((g) => ({
        id: g.id as CertificateFilterGroup,
        label: g.label,
        count: CERTIFICATES.filter((c) => c.group === g.id).length,
      })),
    ],
    []
  );

  const activeGroupCerts = useMemo(() => {
    if (activeGroup === "ALL") {
      return getBalancedAllCertificates(CERTIFICATES);
    }
    return CERTIFICATES.filter((c) => c.group === activeGroup);
  }, [activeGroup]);

  const visibleLimit = isMobile ? MOBILE_VISIBLE_LIMIT : DESKTOP_VISIBLE_LIMIT;
  const visibleCerts = useMemo(
    () => (expanded ? activeGroupCerts : activeGroupCerts.slice(0, visibleLimit)),
    [activeGroupCerts, expanded, visibleLimit]
  );
  const remainingCount = Math.max(0, activeGroupCerts.length - visibleCerts.length);

  const updateGlider = useCallback(() => {
    const wrap = tabsRef.current;
    const activeBtn = tabBtnRefs.current.get(activeGroup);
    if (!wrap || !activeBtn) return;
    setGliderStyle({
      left: activeBtn.offsetLeft,
      top: activeBtn.offsetTop,
      width: activeBtn.offsetWidth,
      height: activeBtn.offsetHeight,
      ready: true,
    });
  }, [activeGroup]);

  useLayoutEffect(() => {
    updateGlider();
    const wrap = tabsRef.current;
    if (!wrap || !("ResizeObserver" in window)) return;
    const ro = new ResizeObserver(updateGlider);
    ro.observe(wrap);
    return () => ro.disconnect();
  }, [updateGlider]);

  const activeCert = modalState !== null ? visibleCerts[modalState.certIndex] ?? null : null;
  const activeModalPages = activeCert ? getCertPages(activeCert) : [];
  const activePageIndex =
    modalState !== null && activeModalPages.length > 0
      ? Math.min(modalState.pageIndex, activeModalPages.length - 1)
      : 0;

  const closeModal = useCallback(() => {
    setModalState(null);
  }, []);

  const stepModal = useCallback(
    (delta: number) => {
      if (visibleCerts.length === 0) return;
      setModalState((prev) => {
        if (!prev) return { certIndex: 0, pageIndex: 0 };
        const currentCert = visibleCerts[prev.certIndex];
        const pages = currentCert ? getCertPages(currentCert) : [];
        const nextPage = prev.pageIndex + delta;

        if (nextPage >= 0 && nextPage < pages.length) {
          return { certIndex: prev.certIndex, pageIndex: nextPage };
        }

        const total = visibleCerts.length;
        const nextCertIdx = ((prev.certIndex + (delta > 0 ? 1 : -1)) % total + total) % total;
        const targetPages = getCertPages(visibleCerts[nextCertIdx]);
        return {
          certIndex: nextCertIdx,
          pageIndex: delta > 0 ? 0 : Math.max(0, targetPages.length - 1),
        };
      });
    },
    [visibleCerts]
  );

  // Body scroll-lock & keyboard navigation while zoom modal is open
  useEffect(() => {
    if (modalState === null) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeBtnRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        closeModal();
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        stepModal(-1);
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        stepModal(1);
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [modalState, closeModal, stepModal]);

  const handleGroupChange = (groupId: CertificateFilterGroup) => {
    if (groupId === activeGroup) return;
    setModalState(null);
    setExpanded(false);
    setActiveGroup(groupId);
  };

  const stepCardPage = (cert: CertificateItem, delta: number) => {
    const pages = getCertPages(cert);
    if (pages.length <= 1) return;
    setCardPageMap((prev) => {
      const cur = prev[cert.id] ?? 0;
      const next = ((cur + delta) % pages.length + pages.length) % pages.length;
      return { ...prev, [cert.id]: next };
    });
  };

  const handleModalTouchStart = (e: TouchEvent<HTMLDivElement>) => {
    touchStartXRef.current = e.changedTouches[0]?.clientX ?? null;
  };

  const handleModalTouchEnd = (e: TouchEvent<HTMLDivElement>) => {
    if (touchStartXRef.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartXRef.current;
    const dx = endX - touchStartXRef.current;
    touchStartXRef.current = null;
    if (Math.abs(dx) > 42) {
      stepModal(dx < 0 ? 1 : -1);
    }
  };

  const activeCaption =
    activeGroup === "ALL"
      ? CERTIFICATE_ALL_TAGLINE
      : CERTIFICATE_GROUPS.find((g) => g.id === (activeGroup as CertificateGroup))?.tagline || "";
  const themeClass = getGroupThemeClass(activeGroup);

  return (
    <section
      id="certificates"
      ref={sectionRef}
      className={`portfolio-section section-certificates ${themeClass}${
        inView ? " is-inview" : " is-offscreen"
      }`}
    >
      <div className="projects-header reveal-pop">
        <div className="projects-header-text">
          <span className="section-eyebrow">04 · Certified Tracks</span>
          <div className="cert-title-row">
            <h2 className="section-title">My Certificates</h2>
          </div>
        </div>

        <div className="projects-header-right">
          {/* Optional: Dedicated /assets/img/section/certificates.webp sticker can swap chibiSticker2 */}
          <img
            id="sticker-certificates"
            src={PORTFOLIO_DATA.images.chibiSticker2.src}
            alt=""
            aria-hidden="true"
            className="section-sticker sticker-certificates"
            loading="lazy"
          />
          <div id="certificates-status-pill" className="projects-status-pill">
            {CERTIFICATES.length} credentials · {CERTIFICATE_GROUPS.length} tracks
          </div>
        </div>
      </div>

      {/* Glassmorphic Group Switcher Bar (Default: All) */}
      <div className="cert-switcher-row">
        <div
          ref={tabsRef}
          className="cert-group-switcher"
          role="tablist"
          aria-label="Certificate issuer groups"
        >
          <span
            className={`cert-tab-glider${gliderStyle.ready ? " is-ready" : ""}`}
            aria-hidden="true"
            style={{
              transform: `translate3d(${gliderStyle.left}px, ${gliderStyle.top}px, 0)`,
              width: gliderStyle.width ? `${gliderStyle.width}px` : undefined,
              height: gliderStyle.height ? `${gliderStyle.height}px` : undefined,
            }}
          />
          {groupTabs.map((tab) => {
            const isSelected = tab.id === activeGroup;
            const count = String(tab.count).padStart(2, "0");
            return (
              <button
                key={tab.id}
                ref={(el) => {
                  if (el) tabBtnRefs.current.set(tab.id, el);
                  else tabBtnRefs.current.delete(tab.id);
                }}
                type="button"
                role="tab"
                id={`cert-tab-${tab.id.toLowerCase().replace(/\s+/g, "-")}`}
                aria-selected={isSelected}
                aria-controls="certificates-grid"
                className={`cert-group-tab ${getGroupThemeClass(tab.id)}${
                  isSelected ? " active" : ""
                }`}
                onClick={() => handleGroupChange(tab.id)}
              >
                <span className="cert-tab-dot" aria-hidden="true" />
                <span>{tab.label}</span>
                <span className="cert-tab-count">{count}</span>
              </button>
            );
          })}
        </div>
        <p className="cert-group-caption">{activeCaption}</p>
      </div>

      {/* Grouped Floating Translucent Cards */}
      <div
        key={`${activeGroup}-${expanded ? "full" : "limited"}`}
        id="certificates-grid"
        role="tabpanel"
        aria-labelledby={`cert-tab-${activeGroup.toLowerCase().replace(/\s+/g, "-")}`}
        className={`certificates-grid ${
          visibleCerts.length <= 2 ? "certificates-grid-duo" : "certificates-grid-badges"
        }`}
      >
        {visibleCerts.map((cert, idx) => {
          const isBadge = cert.group === "Red Hat";
          const pages = getCertPages(cert);
          const hasMultiPages = pages.length > 1;
          const cardPage = Math.min(cardPageMap[cert.id] ?? 0, pages.length - 1);

          return (
            <article
              key={cert.id}
              className={`cert-glass-card ${getGroupThemeClass(cert.group)}`}
              style={
                {
                  "--float-delay": `${(idx * 0.42).toFixed(2)}s`,
                  "--stagger-delay": `${(idx * 0.05).toFixed(2)}s`,
                } as CSSProperties
              }
            >
              {cert.credentialUrl ? (
                <a
                  href={cert.credentialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cert-card-ext-btn"
                  aria-label={`${cert.credentialLabel || "Verify Credential"} for ${cert.title}`}
                  title={cert.credentialLabel || "Verify Credential"}
                  onClick={(e) => e.stopPropagation()}
                >
                  <img
                    src="/assets/img/icons/icon-external.png"
                    alt=""
                    aria-hidden="true"
                    loading="lazy"
                  />
                </a>
              ) : null}

              {isBadge ? (
                <button
                  type="button"
                  className="cert-card-trigger"
                  aria-label={`Zoom and inspect ${cert.title}`}
                  onClick={() => setModalState({ certIndex: idx, pageIndex: 0 })}
                >
                  <div className="cert-card-top-meta">
                    <span className="cert-issuer-pill">{cert.issuer}</span>
                  </div>

                  <div className="cert-visual-frame cert-visual-badge">
                    <div className="cert-badge-aura" aria-hidden="true" />
                    <img
                      src={cert.file}
                      alt={cert.title}
                      className="cert-badge-img"
                      loading="lazy"
                    />
                  </div>

                  <h3 className="cert-card-title">{cert.title}</h3>

                  <div className="cert-tags-row" aria-label={`Skills in ${cert.title}`}>
                    {cert.tags.slice(0, 3).map((tag) => (
                      <span key={tag} className="album-tech-tag">
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="cert-card-footer-cue">
                    <span className="cert-zoom-hint">Click card to expand</span>
                    {cert.credentialId ? (
                      <span className="cert-card-id">#{cert.credentialId}</span>
                    ) : null}
                  </div>
                </button>
              ) : (
                <div className="cert-card-body">
                  <div className="cert-card-top-meta">
                    <span className="cert-issuer-pill">{cert.issuer}</span>
                  </div>

                  <div className="cert-visual-wrap">
                    <button
                      type="button"
                      className="cert-visual-zoom-btn"
                      aria-label={`Zoom and inspect ${cert.title}`}
                      onClick={() => setModalState({ certIndex: idx, pageIndex: cardPage })}
                    >
                      <div className="cert-visual-frame cert-visual-landscape">
                        <div
                          className="cert-card-slide-track"
                          style={{ transform: `translate3d(-${cardPage * 100}%, 0, 0)` }}
                        >
                          {pages.map((src, pageIdx) => (
                            <div key={src} className="cert-card-slide-item">
                              <img
                                src={src}
                                alt={`${cert.title} page ${pageIdx + 1}`}
                                className="cert-landscape-img"
                                loading="lazy"
                              />
                            </div>
                          ))}
                        </div>
                      </div>
                    </button>

                    {hasMultiPages ? (
                      <div className="cert-card-slide-controls">
                        <button
                          type="button"
                          className="cert-card-slide-btn"
                          aria-label={`Previous page of ${cert.title}`}
                          onClick={() => stepCardPage(cert, -1)}
                        >
                          &lsaquo;
                        </button>
                        <span className="cert-card-slide-pill">
                          {cardPage + 1} / {pages.length}
                        </span>
                        <button
                          type="button"
                          className="cert-card-slide-btn"
                          aria-label={`Next page of ${cert.title}`}
                          onClick={() => stepCardPage(cert, 1)}
                        >
                          &rsaquo;
                        </button>
                      </div>
                    ) : null}
                  </div>

                  <button
                    type="button"
                    className="cert-card-text-btn"
                    aria-label={`Zoom and inspect ${cert.title}`}
                    onClick={() => setModalState({ certIndex: idx, pageIndex: cardPage })}
                  >
                    <h3 className="cert-card-title">{cert.title}</h3>

                    <div className="cert-tags-row" aria-label={`Skills in ${cert.title}`}>
                      {cert.tags.slice(0, 3).map((tag) => (
                        <span key={tag} className="album-tech-tag">
                          {tag}
                        </span>
                      ))}
                    </div>

                    <div className="cert-card-footer-cue">
                      <span className="cert-zoom-hint">
                        {hasMultiPages ? "Slide pages or click to zoom" : "Click card to expand"}
                      </span>
                      {cert.credentialId ? (
                        <span className="cert-card-id">#{cert.credentialId}</span>
                      ) : null}
                    </div>
                  </button>
                </div>
              )}
            </article>
          );
        })}
      </div>

      {/* View More / Show Less Button when cards exceed responsive limit */}
      {activeGroupCerts.length > visibleLimit ? (
        <div className="projects-footer-actions cert-footer-actions">
          <button
            id="btn-load-more-certs"
            type="button"
            className="btn-outline-pill"
            onClick={() => setExpanded((prev) => !prev)}
          >
            {expanded ? "Show less" : `View more (${remainingCount})`}
          </button>
        </div>
      ) : null}

      {/* Centered High-Blur Zoom Lightbox Modal */}
      {activeCert && modalState !== null ? (
        <div
          id="cert-lightbox-modal"
          className={`cert-lightbox-backdrop ${getGroupThemeClass(activeCert.group)}`}
          role="dialog"
          aria-modal="true"
          aria-labelledby="cert-modal-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) closeModal();
          }}
        >
          <div className="cert-lightbox-dialog">
            <div className="cert-lightbox-header">
              <div className="cert-lightbox-badges">
                <span className="cert-issuer-pill">{activeCert.issuer}</span>
                <span className="cert-lightbox-counter">
                  {String(modalState.certIndex + 1).padStart(2, "0")} /{" "}
                  {String(visibleCerts.length).padStart(2, "0")}
                </span>
                {activeModalPages.length > 1 ? (
                  <span className="cert-modal-slide-badge">
                    Slide {activePageIndex + 1} / {activeModalPages.length}
                  </span>
                ) : null}
              </div>

              <div className="cert-lightbox-top-actions">
                {activeCert.credentialUrl ? (
                  <a
                    id="cert-modal-verify-link"
                    href={activeCert.credentialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="cert-modal-btn cert-modal-verify-btn"
                  >
                    <span>{activeCert.credentialLabel || "Verify Credential"}</span>
                    <img src="/assets/img/icons/icon-external.png" alt="" aria-hidden="true" />
                  </a>
                ) : (
                  <span className="cert-modal-static-badge">✓ Verified Credential</span>
                )}

                <button
                  ref={closeBtnRef}
                  id="cert-modal-close"
                  type="button"
                  className="cert-modal-close-btn"
                  aria-label="Close certificate lightbox"
                  onClick={closeModal}
                >
                  <img src="/assets/img/icons/icon-close-dark.png" alt="" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="cert-lightbox-stage">
              <button
                id="cert-modal-prev"
                type="button"
                className="cert-nav-btn cert-nav-prev"
                aria-label="Previous slide or certificate"
                disabled={visibleCerts.length <= 1 && activeModalPages.length <= 1}
                onClick={() => stepModal(-1)}
              >
                &lsaquo;
              </button>

              <div
                className="cert-lightbox-viewer"
                onTouchStart={handleModalTouchStart}
                onTouchEnd={handleModalTouchEnd}
              >
                {activeModalPages.length > 1 ? (
                  <div className="cert-modal-slider-viewport">
                    <div
                      className="cert-modal-slider-track"
                      style={{ transform: `translate3d(-${activePageIndex * 100}%, 0, 0)` }}
                    >
                      {activeModalPages.map((src, pageIdx) => (
                        <div key={src} className="cert-modal-slide">
                          <div className="cert-lightbox-img-wrap">
                            <img src={src} alt={`${activeCert.title} page ${pageIdx + 1}`} />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ) : (
                  <div
                    className={`cert-lightbox-img-wrap${
                      activeCert.group === "Red Hat" ? " is-badge" : ""
                    }`}
                  >
                    <img src={activeCert.file} alt={activeCert.title} />
                  </div>
                )}
              </div>

              <button
                id="cert-modal-next"
                type="button"
                className="cert-nav-btn cert-nav-next"
                aria-label="Next slide or certificate"
                disabled={visibleCerts.length <= 1 && activeModalPages.length <= 1}
                onClick={() => stepModal(1)}
              >
                &rsaquo;
              </button>
            </div>

            {activeModalPages.length > 1 ? (
              <div className="cert-modal-page-dots" role="tablist" aria-label="Certificate pages">
                {activeModalPages.map((src, pageIdx) => (
                  <button
                    key={src}
                    type="button"
                    role="tab"
                    aria-selected={pageIdx === activePageIndex}
                    className={`cert-modal-page-pill${pageIdx === activePageIndex ? " active" : ""}`}
                    onClick={() =>
                      setModalState((prev) => (prev ? { ...prev, pageIndex: pageIdx } : prev))
                    }
                  >
                    {pageIdx === 0 ? "Page 1 · Certificate" : `Page ${pageIdx + 1} · Details`}
                  </button>
                ))}
              </div>
            ) : null}

            <div className="cert-lightbox-footer">
              <div className="cert-lightbox-info">
                <h3 id="cert-modal-title" className="cert-lightbox-title">
                  {activeCert.title}
                </h3>
                <p className="cert-lightbox-sub">
                  <span>{activeCert.group} Track</span>
                  {activeCert.credentialId ? (
                    <span> · Credential ID: {activeCert.credentialId}</span>
                  ) : null}
                </p>
              </div>

              <div className="cert-tags-row">
                {activeCert.tags.map((tag) => (
                  <span key={tag} className="album-tech-tag">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}
