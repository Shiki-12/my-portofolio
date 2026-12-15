"use client";

import { PORTFOLIO_DATA } from "@/data/portfolio";

export default function FooterSection() {
  const footerData = PORTFOLIO_DATA.footer as {
    logoJp: string;
    logoSub: string;
    copyright: string;
    artistCredit?: string;
  };

  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <img
            src="/assets/img/icons/miku-logo-jp.png"
            alt="初音ミク"
            className="footer-jp-logo"
          />
          <div className="footer-miku-text">
            <span id="footer-logo-jp" className="footer-miku-kanji">
              {footerData.logoJp}
            </span>
            <span id="footer-logo-sub" className="footer-miku-sub">
              {footerData.logoSub}
            </span>
          </div>
        </div>

        <div className="footer-credits">
          <p id="footer-copyright" className="footer-copy">
            {footerData.copyright}
          </p>
          {footerData.artistCredit ? (
            <p id="footer-artist-credit" className="footer-artist">
              {footerData.artistCredit}
            </p>
          ) : null}
        </div>

        <button
          id="btn-back-to-top"
          type="button"
          className="negi-top-btn"
          aria-label="Back to top"
          title="Back to top (Negi!)"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        >
          <img src="/assets/img/icons/icon-negi.png" alt="Negi green onion" />
          <span>Back to top</span>
        </button>
      </div>
    </footer>
  );
}
