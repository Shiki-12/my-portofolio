"use client";

import type { RefObject } from "react";
import { PORTFOLIO_DATA } from "@/data/portfolio";

interface JourneySectionProps {
  timelineRef: RefObject<HTMLDivElement | null>;
  timelineFillPct: number;
}

export default function JourneySection({ timelineRef, timelineFillPct }: JourneySectionProps) {
  return (
    <section id="journey" className="portfolio-section section-journey">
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
            style={{ height: `${timelineFillPct.toFixed(1)}%` }}
          />
        </div>
        <div id="journey-items" className="journey-items">
          {PORTFOLIO_DATA.journey.map((item) => (
            <article
              key={item.title}
              className={`timeline-item${item.isPlaceholder ? " is-placeholder-item" : ""}`}
            >
              <span className="timeline-period">{item.period}</span>
              <h3>{item.title}</h3>
              <p className="timeline-sub">{item.subtitle}</p>
              <p className="timeline-desc">{item.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
