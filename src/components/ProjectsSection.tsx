"use client";

import { useEffect, useMemo, useState } from "react";
import { PORTFOLIO_DATA, type RepoItem } from "@/data/portfolio";

const CACHE_KEY = "miku_porto_gh_repos_v4";
const CACHE_TTL_MS = 60 * 60 * 1000;
const PAGE_SIZE = 6;

interface ProjectsSectionProps {
  searchQuery: string;
  onSearchChange: (q: string) => void;
  onRepoCountChange: (count: number) => void;
}

function mergeWithPinnedRepos(rawRepos: RepoItem[]): RepoItem[] {
  const clean = rawRepos.filter((r) => !r.fork).map((r) => ({ ...r }));
  const byName = new Map(clean.map((r) => [r.name, r]));
  PORTFOLIO_DATA.fallbackProjects.forEach((fb) => {
    if (!PORTFOLIO_DATA.featuredRepoNames.includes(fb.name)) return;
    const existing = byName.get(fb.name);
    if (!existing) {
      clean.push({ ...fb });
    } else if (!existing.homepage && fb.homepage) {
      existing.homepage = fb.homepage;
    }
  });
  return clean;
}

function formatUpdatedDate(iso: string): string {
  if (!iso) return "Featured";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "Recent";
  return d.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
}

export default function ProjectsSection({
  searchQuery,
  onSearchChange,
  onRepoCountChange,
}: ProjectsSectionProps) {
  const [allRepos, setAllRepos] = useState<RepoItem[]>(() =>
    mergeWithPinnedRepos(PORTFOLIO_DATA.fallbackProjects)
  );
  const [langFilter, setLangFilter] = useState("ALL");
  const [sortBy, setSortBy] = useState<"updated" | "stars">("updated");
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  useEffect(() => {
    let active = true;
    const initialCount = mergeWithPinnedRepos(PORTFOLIO_DATA.fallbackProjects).length;
    onRepoCountChange(initialCount);

    async function load() {
      const username = PORTFOLIO_DATA.profile.githubUsername;
      const apiUrl = `https://api.github.com/users/${encodeURIComponent(username)}/repos?per_page=100&sort=updated`;

      try {
        const rawCache = localStorage.getItem(CACHE_KEY);
        if (rawCache) {
          const parsed = JSON.parse(rawCache) as { timestamp?: number; repos?: RepoItem[] };
          if (
            parsed &&
            Array.isArray(parsed.repos) &&
            typeof parsed.timestamp === "number" &&
            Date.now() - parsed.timestamp < CACHE_TTL_MS
          ) {
            const merged = mergeWithPinnedRepos(parsed.repos);
            if (active) {
              setAllRepos(merged);
              onRepoCountChange(merged.length);
            }
            return;
          }
        }
      } catch {
        // Ignore storage read errors
      }

      try {
        const response = await fetch(apiUrl, {
          headers: { Accept: "application/vnd.github+json" },
        });
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        const json = (await response.json()) as RepoItem[];
        if (!Array.isArray(json)) throw new Error("Unexpected response");

        const merged = mergeWithPinnedRepos(json);
        try {
          localStorage.setItem(CACHE_KEY, JSON.stringify({ timestamp: Date.now(), repos: merged }));
        } catch {
          // Ignore quota errors
        }
        if (active) {
          setAllRepos(merged);
          onRepoCountChange(merged.length);
        }
      } catch {
        const fallback = mergeWithPinnedRepos(PORTFOLIO_DATA.fallbackProjects);
        if (active) {
          setAllRepos(fallback);
          onRepoCountChange(fallback.length);
        }
      }
    }

    load();
    return () => {
      active = false;
    };
  }, [onRepoCountChange]);

  const languages = useMemo(() => {
    const set = new Set<string>();
    allRepos.forEach((r) => {
      if (r.language) set.add(r.language);
    });
    return Array.from(set).sort((a, b) => a.localeCompare(b));
  }, [allRepos]);

  const filteredRepos = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const featuredNames = PORTFOLIO_DATA.featuredRepoNames;

    const list = allRepos.filter((repo) => {
      if (repo.fork) return false;
      if (langFilter !== "ALL" && (repo.language || "Unknown") !== langFilter) return false;
      if (!q) return true;
      const haystack = `${repo.name} ${repo.description || ""} ${repo.language || ""}`.toLowerCase();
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
  }, [allRepos, langFilter, searchQuery, sortBy]);

  const visibleSlice = filteredRepos.slice(0, visibleCount);

  const handleReset = () => {
    onSearchChange("");
    setLangFilter("ALL");
    setSortBy("updated");
    setVisibleCount(PAGE_SIZE);
  };

  return (
    <section id="projects" className="portfolio-section section-projects">
      <div className="projects-header reveal-pop">
        <div className="projects-header-text">
          <span className="section-eyebrow">03 · Discography &amp; Code</span>
          <h2 className="section-title">GitHub Projects</h2>
          <p className="section-subtitle">
            Album-style repository showcase from{" "}
            <strong id="projects-owner-label">@{PORTFOLIO_DATA.profile.githubUsername}</strong>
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
              setVisibleCount(PAGE_SIZE);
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
            setVisibleCount(PAGE_SIZE);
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
            setVisibleCount(PAGE_SIZE);
          }}
        >
          <option value="updated">Sort: Recently Updated</option>
          <option value="stars">Sort: Most Stars</option>
        </select>
      </div>

      <div id="projects-grid" className="projects-grid">
        {visibleSlice.map((repo, idx) => {
          const isFeatured = PORTFOLIO_DATA.featuredRepoNames.includes(repo.name);
          const langLabel = repo.language || "Misc";
          const desc = repo.description || "No repository description provided.";
          const stars = Number.isFinite(repo.stargazers_count) ? repo.stargazers_count : 0;
          const trackNum = String(idx + 1).padStart(2, "0");

          return (
            <article key={repo.name} className="project-album-card">
              <div>
                <div className="album-stage">
                  <div className="album-cd" aria-hidden="true" />
                  <div className={`album-cover${isFeatured ? " is-featured" : ""}`}>
                    <div className="album-cover-top">
                      <span className={`album-track-badge${isFeatured ? " featured" : ""}`}>
                        {isFeatured ? "★ Featured" : `Track ${trackNum}`}
                      </span>
                      <span className="album-lang-pill">{langLabel}</span>
                    </div>
                    <h3 className="album-title">{repo.name}</h3>
                  </div>
                </div>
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
                      aria-label={`Demo: Open live preview for ${repo.name}`}
                    >
                      <span>Demo</span>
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
          onClick={() => setVisibleCount((c) => c + PAGE_SIZE)}
        >
          Load more
        </button>
      </div>
    </section>
  );
}
