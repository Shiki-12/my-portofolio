"use client";

import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { PORTFOLIO_DATA, type RepoItem } from "@/data/portfolio";

const DESKTOP_PAGE_SIZE = 6;
const MOBILE_PAGE_SIZE = 4;

interface ProjectsSectionProps {
  repos: RepoItem[];
  featuredRepoNames: string[];
  searchQuery: string;
  onSearchChange: (q: string) => void;
}

function formatUpdatedDate(iso: string): string {
  if (!iso) return "Featured";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "Recent";
  return d.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
}

export default function ProjectsSection({
  repos: allRepos,
  featuredRepoNames,
  searchQuery,
  onSearchChange,
}: ProjectsSectionProps) {
  const [langFilter, setLangFilter] = useState("ALL");
  const [sortBy, setSortBy] = useState<"updated" | "stars">("updated");
  const [isMobile, setIsMobile] = useState(false);
  const [extraCount, setExtraCount] = useState(0);

  useEffect(() => {
    if (typeof window.matchMedia !== "function") return;
    const mq = window.matchMedia("(max-width: 768px)");
    const sync = () => setIsMobile(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  const pageSize = isMobile ? MOBILE_PAGE_SIZE : DESKTOP_PAGE_SIZE;
  const visibleCount = pageSize + extraCount;

  const cardRefs = useRef<Map<string, HTMLElement>>(new Map());
  const prevRectsRef = useRef<Map<string, { left: number; top: number }>>(new Map());
  const prevFilterSigRef = useRef<string>("");

  const languages = useMemo(() => {
    const set = new Set<string>();
    allRepos.forEach((r) => {
      if (r.language) set.add(r.language);
    });
    return Array.from(set).sort((a, b) => a.localeCompare(b));
  }, [allRepos]);

  const filteredRepos = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const featuredNames = featuredRepoNames;

    const list = allRepos.filter((repo) => {
      if (repo.fork) return false;
      if (langFilter !== "ALL" && (repo.language || "Unknown") !== langFilter) return false;
      if (!q) return true;
      const haystack = `${repo.name} ${repo.description || ""} ${repo.language || ""} ${(
        repo.techTags || []
      ).join(" ")}`.toLowerCase();
      return haystack.includes(q);
    });

    list.sort((a, b) => {
      const aFeat = featuredNames.indexOf(a.name);
      const bFeat = featuredNames.indexOf(b.name);
      if (aFeat !== -1 && bFeat === -1) return -1;
      if (aFeat === -1 && bFeat !== -1) return 1;
      if (aFeat !== -1 && bFeat !== -1) return aFeat - bFeat;

      if (sortBy === "stars") {
        const diff = (b.stargazers_count || 0) - (a.stargazers_count || 0);
        if (diff !== 0) return diff;
      }
      const timeA = a.updated_at ? new Date(a.updated_at).getTime() : 0;
      const timeB = b.updated_at ? new Date(b.updated_at).getTime() : 0;
      return timeB - timeA;
    });

    return list;
  }, [allRepos, featuredRepoNames, langFilter, searchQuery, sortBy]);

  const visibleSlice = filteredRepos.slice(0, visibleCount);
  const filterSignature = `${searchQuery}|${langFilter}|${sortBy}|${visibleCount}`;

  // Smooth FLIP transition for grid cards when filtering/sorting (transform + opacity only)
  useLayoutEffect(() => {
    const prefersReduced =
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const prevRects = prevRectsRef.current;
    const filterChanged =
      prevFilterSigRef.current !== "" && prevFilterSigRef.current !== filterSignature;

    const nextRects = new Map<string, { left: number; top: number }>();
    const sx = window.scrollX || 0;
    const sy = window.scrollY || 0;

    visibleSlice.forEach((repo) => {
      const el = cardRefs.current.get(repo.name);
      if (!el) return;
      const r = el.getBoundingClientRect();
      const cur = { left: r.left + sx, top: r.top + sy };
      nextRects.set(repo.name, cur);

      if (filterChanged && !prefersReduced) {
        const old = prevRects.get(repo.name);
        if (old) {
          const dx = old.left - cur.left;
          const dy = old.top - cur.top;
          if (Math.abs(dx) > 1 || Math.abs(dy) > 1) {
            el.style.transition = "none";
            el.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
            requestAnimationFrame(() => {
              requestAnimationFrame(() => {
                el.style.transition =
                  "transform 0.38s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.3s ease";
                el.style.transform = "";
              });
            });
          }
        } else {
          el.style.transition = "none";
          el.style.opacity = "0";
          el.style.transform = "translate3d(0, 14px, 0) scale(0.97)";
          requestAnimationFrame(() => {
            requestAnimationFrame(() => {
              el.style.transition =
                "transform 0.36s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.34s ease";
              el.style.opacity = "1";
              el.style.transform = "";
            });
          });
        }
      }
    });

    prevRectsRef.current = nextRects;
    prevFilterSigRef.current = filterSignature;
  }, [filterSignature, visibleSlice]);

  const handleReset = () => {
    onSearchChange("");
    setLangFilter("ALL");
    setSortBy("updated");
    setExtraCount(0);
  };

  return (
    <section id="projects" className="portfolio-section section-projects">
      <div className="projects-header reveal-pop">
        <div className="projects-header-text">
          <span className="section-eyebrow">03 · Discography &amp; Code</span>
          <h2 className="section-title">GitHub Projects</h2>
          <p className="section-subtitle">
            Album-style repository showcase from{" "}
            <strong id="projects-owner-label">@Shiki-12</strong>
          </p>
        </div>
        <div className="projects-header-right">
          <img
            id="sticker-projects"
            src={PORTFOLIO_DATA.images.sectionStickers.projects.src}
            alt=""
            aria-hidden="true"
            className="section-sticker sticker-projects"
            loading="lazy"
          />
          <div id="projects-status-pill" className="projects-status-pill">
            {allRepos.length} repositories
          </div>
        </div>
      </div>

      <div className="projects-controls">
        <label className="search-input-wrap" aria-label="Search projects">
          <img src="/assets/img/icons/icon-search-dark.png" alt="" aria-hidden="true" />
          <input
            id="project-search"
            type="search"
            placeholder="Search by name, description, or language..."
            autoComplete="off"
            value={searchQuery}
            onChange={(e) => {
              onSearchChange(e.target.value);
              setExtraCount(0);
            }}
          />
        </label>

        <select
          id="project-lang"
          className="filter-select"
          aria-label="Filter by programming language"
          value={langFilter}
          onChange={(e) => {
            setLangFilter(e.target.value);
            setExtraCount(0);
          }}
        >
          <option value="ALL">All Languages</option>
          {languages.map((lang) => (
            <option key={lang} value={lang}>
              {lang}
            </option>
          ))}
        </select>

        <select
          id="project-sort"
          className="filter-select"
          aria-label="Sort repositories"
          value={sortBy}
          onChange={(e) => {
            setSortBy(e.target.value as "updated" | "stars");
            setExtraCount(0);
          }}
        >
          <option value="updated">Sort: Recently Updated</option>
          <option value="stars">Sort: Most Stars</option>
        </select>
      </div>

      <div id="projects-grid" className="projects-grid">
        {visibleSlice.map((repo, idx) => {
          const isFeatured = featuredRepoNames.includes(repo.name);
          const langLabel = repo.language || "Misc";
          const desc = repo.description || "No repository description provided.";
          const stars = Number.isFinite(repo.stargazers_count) ? repo.stargazers_count : 0;
          const trackNum = String(idx + 1).padStart(2, "0");
          const hasPreview = Boolean(isFeatured && repo.screenshot);
          const isDriveLink = Boolean(
            repo.homepage && /\/\/(drive|docs)\.google\.com/i.test(repo.homepage)
          );

          return (
            <article
              key={repo.name}
              ref={(el) => {
                if (el) cardRefs.current.set(repo.name, el);
                else cardRefs.current.delete(repo.name);
              }}
              className="project-album-card"
            >
              <div>
                <div className="album-stage">
                  <div className="album-cd" aria-hidden="true" />
                  <div
                    className={`album-cover${isFeatured ? " is-featured" : ""}${
                      hasPreview ? " has-preview" : ""
                    }`}
                  >
                    {hasPreview && repo.screenshot ? (
                      <>
                        <img
                          src={repo.screenshot}
                          alt={`Screenshot preview of ${repo.name}`}
                          className="album-cover-preview"
                          loading="lazy"
                        />
                        <div className="album-cover-scrim" aria-hidden="true" />
                      </>
                    ) : null}
                    <div className="album-cover-top">
                      <span className={`album-track-badge${isFeatured ? " featured" : ""}`}>
                        {isFeatured ? "★ Featured" : `Track ${trackNum}`}
                      </span>
                      <span className="album-lang-pill">{langLabel}</span>
                    </div>
                    <h3 className="album-title">{repo.name}</h3>
                  </div>
                </div>
                {isFeatured && repo.techTags?.length ? (
                  <div className="album-tech-tags" aria-label={`Technologies used in ${repo.name}`}>
                    {repo.techTags.map((tag) => (
                      <span key={tag} className="album-tech-tag">
                        {tag}
                      </span>
                    ))}
                  </div>
                ) : null}
                <p className="album-desc">{desc}</p>
              </div>

              <div className="album-meta-row">
                <div className="album-stats">
                  <span className="album-star" title="GitHub Stars">
                    <img src="/assets/img/icons/icon-star.png" alt="" aria-hidden="true" loading="lazy" />
                    <span>{stars}</span>
                  </span>
                  <span>{formatUpdatedDate(repo.updated_at)}</span>
                </div>
                <div className="album-actions">
                  {repo.homepage && /^https?:\/\//i.test(repo.homepage) ? (
                    <a
                      href={repo.homepage}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="album-link album-demo-link"
                      aria-label={
                        isDriveLink
                          ? `Files: Open project files for ${repo.name}`
                          : `Demo: Open live preview for ${repo.name}`
                      }
                    >
                      <span>{isDriveLink ? "Files" : "Demo"}</span>
                      <img src="/assets/img/icons/icon-external.png" alt="" aria-hidden="true" loading="lazy" />
                    </a>
                  ) : null}
                  <a
                    href={repo.html_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="album-link"
                    aria-label={`Repo: Open ${repo.name} on GitHub`}
                  >
                    <span>Repo</span>
                    <img src="/assets/img/icons/icon-external.png" alt="" aria-hidden="true" loading="lazy" />
                  </a>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {filteredRepos.length === 0 ? (
        <div id="projects-empty" className="projects-empty">
          <div id="empty-image-slot" className="empty-image-slot">
            <img src={PORTFOLIO_DATA.images.empty.src} alt={PORTFOLIO_DATA.images.empty.alt} />
          </div>
          <h3>No matching tracks found!</h3>
          <p>Chibi Miku checked the whole shelf and couldn&apos;t find a repository matching your filter.</p>
          <button id="btn-reset-projects" type="button" className="btn-aqua-pill" onClick={handleReset}>
            Reset filters
          </button>
        </div>
      ) : null}

      <div className="projects-footer-actions">
        <button
          id="btn-load-more-projects"
          type="button"
          className="btn-outline-pill"
          hidden={filteredRepos.length <= visibleCount}
          onClick={() => setExtraCount((c) => c + pageSize)}
        >
          View more
        </button>
      </div>
    </section>
  );
}
