import React from "react";
import { Link } from "react-router-dom";

const Footer = () => (
  <>
    <footer className="cartify-footer">
      <div className="cartify-footer__inner">
        <div className="cartify-footer__top">
          <section className="cartify-footer__brand" aria-label="About Cartify">
            <Link className="cartify-footer__logo" to="/" aria-label="Cartify home">
              <span className="cartify-footer__logo-mark" aria-hidden="true">C</span>
              <span>Cartify</span>
            </Link>
            <p>Good finds, fair prices, and a little joy in every delivery.</p>
          </section>

          <nav className="cartify-footer__nav" aria-label="Footer navigation">
            <div className="cartify-footer__column">
              <h2>Explore</h2>
              <Link to="/products">Shop all</Link>
              <Link to="/about">About us</Link>
            </div>
            <div className="cartify-footer__column">
              <h2>Help</h2>
              <Link to="/contact">Contact us</Link>
              <Link to="/orders">Your orders</Link>
            </div>
            <div className="cartify-footer__column">
              <h2>Policies</h2>
              <Link to="/privacy">Privacy policy</Link>
              <Link to="/terms">Terms of service</Link>
            </div>
          </nav>
        </div>

        <div className="cartify-footer__bottom">
          <p>© {new Date().getFullYear()} Cartify. All rights reserved.</p>
          <p className="cartify-footer__note">Made for your everyday.</p>
        </div>
      </div>
    </footer>

    <style>{`
      .cartify-footer {
        margin-top: 4rem;
        color: #dbe4f0;
        background: #111827;
      }

      .cartify-footer__inner {
        width: min(1120px, calc(100% - 2.5rem));
        margin: 0 auto;
        padding: 3rem 0 1.25rem;
      }

      .cartify-footer__top {
        display: flex;
        justify-content: space-between;
        gap: 3rem;
        padding-bottom: 2.5rem;
      }

      .cartify-footer__brand { max-width: 280px; }

      .cartify-footer__logo {
        display: inline-flex;
        align-items: center;
        gap: 0.65rem;
        color: #fff;
        font-size: 1.45rem;
        font-weight: 750;
        letter-spacing: -0.04em;
        text-decoration: none;
      }

      .cartify-footer__logo-mark {
        display: grid;
        width: 2rem;
        height: 2rem;
        place-items: center;
        color: #111827;
        background: #a7f3d0;
        border-radius: 0.65rem;
        font-size: 1.1rem;
      }

      .cartify-footer__brand p {
        margin: 1rem 0 0;
        color: #9ca3af;
        font-size: 0.95rem;
        line-height: 1.65;
      }

      .cartify-footer__nav {
        display: grid;
        grid-template-columns: repeat(3, minmax(100px, 1fr));
        gap: 2.5rem;
      }

      .cartify-footer__column { display: flex; flex-direction: column; gap: 0.7rem; }

      .cartify-footer__column h2 {
        margin: 0 0 0.35rem;
        color: #fff;
        font-size: 0.85rem;
        font-weight: 700;
        letter-spacing: 0.04em;
        text-transform: uppercase;
      }

      .cartify-footer__column a {
        width: fit-content;
        color: #9ca3af;
        font-size: 0.92rem;
        text-decoration: none;
        transition: color 160ms ease;
      }

      .cartify-footer__column a:hover,
      .cartify-footer__column a:focus-visible,
      .cartify-footer__logo:focus-visible { color: #a7f3d0; }

      .cartify-footer__bottom {
        display: flex;
        justify-content: space-between;
        gap: 1rem;
        padding-top: 1.25rem;
        border-top: 1px solid #293344;
        color: #9ca3af;
        font-size: 0.85rem;
      }

      .cartify-footer__bottom p { margin: 0; }
      .cartify-footer__note { color: #cbd5e1; }

      @media (max-width: 640px) {
        .cartify-footer__inner { width: min(100% - 2rem, 1120px); padding-top: 2.25rem; }
        .cartify-footer__top { flex-direction: column; gap: 2rem; }
        .cartify-footer__nav { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 1.75rem 1rem; }
        .cartify-footer__bottom { flex-direction: column; gap: 0.5rem; }
      }
    `}</style>
  </>
);

export default Footer;
