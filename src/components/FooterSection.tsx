"use client";

import { PORTFOLIO_DATA } from "@/data/portfolio";

export default function FooterSection() {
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
              {PORTFOLIO_DATA.footer.logoJp}
            </span>
            <span id="footer-logo-sub" className="footer-miku-sub">
              {PORTFOLIO_DATA.footer.logoSub}
            </span>
          </div>
        </div>

        <div className="footer-credits">
          <p id="footer-copyright" className="footer-copy">
            {PORTFOLIO_DATA.footer.copyright}
          </p>
          <p id="footer-artist-credit" className="footer-artist">
            {PORTFOLIO_DATA.footer.artistCredit}
          </p>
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
