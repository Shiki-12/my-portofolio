"use client";

import { useEffect, useState, type RefObject } from "react";
import { PORTFOLIO_DATA } from "@/data/portfolio";

interface JourneySectionProps {
  timelineRef: RefObject<HTMLDivElement | null>;
  timelineFillPct: number;
  isScrolling: boolean;
}

export default function JourneySection({
  timelineRef,
  timelineFillPct,
  isScrolling,
}: JourneySectionProps) {
  const [trackHeight, setTrackHeight] = useState(0);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = timelineRef.current;
    if (!el) return;

    const updateHeight = () => {
      setTrackHeight(el.offsetHeight);
    };
    updateHeight();

    let ro: ResizeObserver | null = null;
    if ("ResizeObserver" in window) {
      ro = new ResizeObserver(updateHeight);
      ro.observe(el);
    }

    let io: IntersectionObserver | null = null;
    if ("IntersectionObserver" in window) {
      io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => setInView(entry.isIntersecting));
        },
        { rootMargin: "80px 0px" }
      );
      io.observe(el);
    } else {
      setInView(true);
    }

    return () => {
      if (ro) ro.disconnect();
      if (io) io.disconnect();
    };
  }, [timelineRef]);

  const maxTravel = Math.max(0, trackHeight - 44);
  const walkerY = Math.round((Math.min(100, Math.max(0, timelineFillPct)) / 100) * maxTravel);
  const items = PORTFOLIO_DATA.journey;

  return (
    <section
      id="journey"
      className={`portfolio-section section-journey${inView ? " is-inview" : " is-offscreen"}`}
    >
      <div className="section-header-with-sticker reveal-pop">
        <div className="section-header-center">
          <span className="section-eyebrow">04 · Timeline</span>
          <h2 className="section-title">My Journey</h2>
          <p className="section-subtitle">Tracking milestones as you scroll down the timeline.</p>
        </div>
        <img
          id="sticker-journey"
          src={PORTFOLIO_DATA.images.sectionStickers.journey.src}
          alt=""
          aria-hidden="true"
          className="section-sticker sticker-journey"
          loading="lazy"
        />
      </div>

      <div id="journey-timeline" ref={timelineRef} className="journey-timeline">
        <div className="timeline-track" aria-hidden="true">
          <div
            id="timeline-line-fill"
            className="timeline-line-fill"
            style={{
              transform: `scaleY(${(Math.min(100, Math.max(0, timelineFillPct)) / 100).toFixed(4)})`,
            }}
          />
        </div>

        <div
          id="timeline-chibi-walker"
          className={`timeline-chibi-walker${isScrolling && inView ? " is-walking" : ""}`}
          aria-hidden="true"
          style={{ transform: `translate3d(0, ${walkerY}px, 0)` }}
        >
          <img
            src={PORTFOLIO_DATA.images.chibiSticker1.src}
            alt=""
            className="timeline-chibi-img"
            loading="lazy"
          />
        </div>

        <div id="journey-items" className="journey-items">
          {items.map((item, idx) => {
            const thresholdPct = (idx / Math.max(1, items.length)) * 92 + 4;
            const passed = timelineFillPct >= thresholdPct;
            return (
              <article
                key={item.title}
                className={`timeline-item${item.isPlaceholder ? " is-placeholder-item" : ""}${
                  passed ? " is-passed" : ""
                }`}
              >
                <span className="timeline-period">{item.period}</span>
                <h3>{item.title}</h3>
                <p className="timeline-sub">{item.subtitle}</p>
                <p className="timeline-desc">{item.description}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
