"use client";

import { useState, type CSSProperties } from "react";

interface TrackInfo {
  id: string;
  track: string;
  title: string;
}

const TRACKS: TrackInfo[] = [
  { id: "home", track: "00", title: "Home" },
  { id: "about", track: "01", title: "About Me" },
  { id: "skills", track: "02", title: "Skills & Stack" },
  { id: "projects", track: "03", title: "GitHub Projects" },
  { id: "certificates", track: "04", title: "My Certificates" },
  { id: "journey", track: "05", title: "My Journey" },
  { id: "contact", track: "06", title: "Contact" },
];

interface NowPlayingPlayerProps {
  activeSection: string;
  scrollPct: number;
  isScrolling: boolean;
  onAboutSelected: () => void;
}

export default function NowPlayingPlayer({
  activeSection,
  scrollPct,
  isScrolling,
  onAboutSelected,
}: NowPlayingPlayerProps) {
  const [collapsed, setCollapsed] = useState(false);

  const currentIndex = Math.max(
    0,
    TRACKS.findIndex((t) => t.id === activeSection)
  );
  const currentTrack = TRACKS[currentIndex] || TRACKS[0];

  const jumpToTrack = (index: number) => {
    const wrapped = ((index % TRACKS.length) + TRACKS.length) % TRACKS.length;
    const target = TRACKS[wrapped];
    if (target.id === "about") onAboutSelected();
    const el = document.getElementById(target.id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <aside
      id="now-playing-player"
      className={`now-playing-player${isScrolling ? " is-scrolling" : ""}${
        collapsed ? " is-collapsed" : ""
      }`}
      aria-label="Section Now Playing navigator"
    >
      <div className="np-top-row">
        <button
          type="button"
          className="np-toggle-btn"
          aria-expanded={!collapsed}
          aria-label={collapsed ? "Expand Now Playing mini player" : "Minimize Now Playing mini player"}
          onClick={() => setCollapsed((c) => !c)}
        >
          <span className="np-eq" aria-hidden="true">
            <span className="np-eq-bar" style={{ "--del": "0s" } as CSSProperties} />
            <span className="np-eq-bar" style={{ "--del": "0.14s" } as CSSProperties} />
            <span className="np-eq-bar" style={{ "--del": "0.28s" } as CSSProperties} />
            <span className="np-eq-bar" style={{ "--del": "0.08s" } as CSSProperties} />
          </span>
          <span className="np-track-meta">
            <span className="np-label">NOW PLAYING</span>
            <span id="np-track-title" className="np-title">
              {currentTrack.track} · {currentTrack.title}
            </span>
          </span>
        </button>

        <div className="np-controls">
          <button
            id="np-prev-btn"
            type="button"
            className="np-ctrl-btn"
            aria-label="Previous section"
            title="Previous section"
            onClick={() => jumpToTrack(currentIndex - 1)}
          >
            &lsaquo;
          </button>
          <button
            id="np-next-btn"
            type="button"
            className="np-ctrl-btn"
            aria-label="Next section"
            title="Next section"
            onClick={() => jumpToTrack(currentIndex + 1)}
          >
            &rsaquo;
          </button>
        </div>
      </div>

      <div className="np-progress-track" aria-hidden="true">
        <div
          id="np-progress-fill"
          className="np-progress-fill"
          style={{ transform: `scaleX(${Math.min(1, Math.max(0, scrollPct / 100)).toFixed(4)})` }}
        />
      </div>
    </aside>
  );
}
