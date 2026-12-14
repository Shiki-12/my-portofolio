"use client";

import { useEffect, useRef, useState } from "react";
import { PORTFOLIO_DATA } from "@/data/portfolio";

interface RibbonDividerProps {
  tilt: "left" | "right";
  reverse?: boolean;
  peekSide?: "left" | "right";
  isScrolling?: boolean;
}

export default function RibbonDivider({
  tilt,
  reverse = false,
  peekSide,
  isScrolling = false,
}: RibbonDividerProps) {
  const bridgeRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [inView, setInView] = useState(false);

  const units = Array.from({ length: 12 }, (_, i) => i);
  const peekAsset =
    peekSide === "left"
      ? PORTFOLIO_DATA.images.peekLeft
      : peekSide === "right"
        ? PORTFOLIO_DATA.images.peekRight
        : null;

  useEffect(() => {
    const el = bridgeRef.current;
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

  useEffect(() => {
    const track = trackRef.current;
    if (!track || typeof track.getAnimations !== "function") return;
    const prefersReduced =
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const rate = prefersReduced ? 0 : isScrolling && inView ? 1.65 : 1;
    track.getAnimations().forEach((anim) => {
      try {
        anim.playbackRate = rate;
      } catch {
        // Ignore unsupported playbackRate changes
      }
    });
  }, [isScrolling, inView]);

  return (
    <div
      ref={bridgeRef}
      className={`ribbon-bridge${inView ? " is-inview" : " is-offscreen"}`}
      aria-hidden="true"
    >
      {peekSide === "left" && peekAsset ? (
        <div id="peek-left-slot" className="peek-chibi peek-left reveal-peek">
          <img src={peekAsset.src} alt="" aria-hidden="true" loading="lazy" />
        </div>
      ) : null}

      <div className={`angled-ribbon ${tilt === "left" ? "ribbon-tilt-left" : "ribbon-tilt-right"}`}>
        <div
          ref={trackRef}
          className={`ribbon-track${reverse ? " reverse" : ""}`}
          aria-hidden="true"
        >
          {units.map((idx) => (
            <span key={idx} className="ribbon-item" aria-hidden="true">
              {PORTFOLIO_DATA.ribbonText} <span className="ribbon-dot">★</span>
            </span>
          ))}
        </div>
      </div>

      {peekSide === "right" && peekAsset ? (
        <div id="peek-right-slot" className="peek-chibi peek-right reveal-peek">
          <img src={peekAsset.src} alt="" aria-hidden="true" loading="lazy" />
        </div>
      ) : null}
    </div>
  );
}
