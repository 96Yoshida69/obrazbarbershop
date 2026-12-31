import React from "react";
import { BARBERSHOP_INFO } from "../../data/obrazData";
import "./Footer.scss";

const INSTAGRAM_URL = "https://www.instagram.com/obraz_barbershop_/";

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
    window.scrollTo(0, 0);
  };

  return (
    <footer className="footer" id="contacts">
      <div className="footer__inner">
        <div className="footer__brand-block">
          <div className="footer__brand">
            {BARBERSHOP_INFO.brandName} <span>{BARBERSHOP_INFO.subLabel}</span>
          </div>
          <p className="footer__address">
            {BARBERSHOP_INFO.city} · {BARBERSHOP_INFO.address}
          </p>
        </div>

        <div className="footer__actions">
          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="footer__ig-btn"
          >
            Instagram
          </a>
          <button
            type="button"
            className="footer__top-btn"
            onClick={scrollToTop}
            aria-label="Наверх"
          >
            ↑ Наверх
          </button>
        </div>
      </div>
    </footer>
  );
};
