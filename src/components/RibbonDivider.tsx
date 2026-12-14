"use client";

import { PORTFOLIO_DATA } from "@/data/portfolio";

interface RibbonDividerProps {
  tilt: "left" | "right";
  reverse?: boolean;
  peekSide?: "left" | "right";
}

export default function RibbonDivider({ tilt, reverse = false, peekSide }: RibbonDividerProps) {
  const units = Array.from({ length: 12 }, (_, i) => i);
  const peekAsset =
    peekSide === "left"
      ? PORTFOLIO_DATA.images.peekLeft
      : peekSide === "right"
        ? PORTFOLIO_DATA.images.peekRight
        : null;

  return (
    <div className="ribbon-bridge" aria-hidden="true">
      {peekSide === "left" && peekAsset ? (
        <div id="peek-left-slot" className="peek-chibi peek-left reveal-peek">
          <img src={peekAsset.src} alt={peekAsset.alt} loading="lazy" />
        </div>
      ) : null}

      <div className={`angled-ribbon ${tilt === "left" ? "ribbon-tilt-left" : "ribbon-tilt-right"}`}>
        <div className={`ribbon-track${reverse ? " reverse" : ""}`}>
          {units.map((idx) => (
            <span key={idx} className="ribbon-item">
              {PORTFOLIO_DATA.ribbonText} <span className="ribbon-dot">★</span>
            </span>
          ))}
        </div>
      </div>

      {peekSide === "right" && peekAsset ? (
        <div id="peek-right-slot" className="peek-chibi peek-right reveal-peek">
          <img src={peekAsset.src} alt={peekAsset.alt} loading="lazy" />
        </div>
      ) : null}
    </div>
  );
}
