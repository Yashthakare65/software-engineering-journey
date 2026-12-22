import React from "react";

const Disclaimer = () => (
  <main className="disclaimer-page">
    <header className="disclaimer-hero">
      <span className="disclaimer-eyebrow">THE IMPORTANT DETAILS</span>
      <h1>Disclaimer</h1>
      <p>A few things to keep in mind when browsing and shopping with Cartify.</p>
      <span className="disclaimer-mark" aria-hidden="true">!</span>
    </header>

    <div className="disclaimer-content">
      <aside className="disclaimer-note">
        <span className="disclaimer-note-icon" aria-hidden="true">i</span>
        <p>
          The information on this website is provided for general informational
          purposes. Please review the details below before relying on it.
        </p>
      </aside>

      <section className="disclaimer-section">
        <span className="disclaimer-index">01</span>
        <div>
          <h2>Product information</h2>
          <p>
            We aim to present product descriptions, images, and prices as
            accurately as possible. Colors and appearance may vary depending on
            your device or screen settings, and product details may change over
            time. If you have a question about an item, please contact us before
            placing your order.
          </p>
        </div>
      </section>

      <section className="disclaimer-section">
        <span className="disclaimer-index">02</span>
        <div>
          <h2>Availability and pricing</h2>
          <p>
            Product availability and prices shown on the site can change.
            Adding an item to your cart does not guarantee that it will remain
            available. The final order details are shown during checkout.
          </p>
        </div>
      </section>

      <section className="disclaimer-section">
        <span className="disclaimer-index">03</span>
        <div>
          <h2>Website use</h2>
          <p>
            We work to keep the website useful and up to date, but we cannot
            guarantee that all content will always be complete, current, or
            available without interruption. You use the site and its information
            at your own discretion.
          </p>
        </div>
      </section>

      <section className="disclaimer-section">
        <span className="disclaimer-index">04</span>
        <div>
          <h2>Third-party links</h2>
          <p>
            The website may include links to external websites for convenience.
            Those sites are managed by others, and Cartify does not control or
            take responsibility for their content or practices. Visiting them
            is your choice.
          </p>
        </div>
      </section>

      <section className="disclaimer-section disclaimer-last">
        <span className="disclaimer-index">05</span>
        <div>
          <h2>Questions?</h2>
          <p>
            If anything on this page is unclear, please get in touch with our
            team before relying on the information or completing a purchase.
          </p>
        </div>
      </section>

      <p className="disclaimer-updated">Last updated: December 2026</p>
    </div>

    <style>{`
      .disclaimer-page { --disclaimer-orange: #f97316; --disclaimer-muted: #a1a1aa; color: #fafafa; }
      .disclaimer-hero { position: relative; overflow: hidden; padding: clamp(38px, 6vw, 72px); border: 1px solid rgba(255,255,255,.07); border-radius: 18px; background: radial-gradient(ellipse at 90% 50%, rgba(249,115,22,.14), transparent 34%), linear-gradient(135deg, #18181b, #101012 68%); }
      .disclaimer-eyebrow { color: var(--disclaimer-orange); font-size: .76rem; font-weight: 600; letter-spacing: .16em; }
      .disclaimer-hero h1 { position: relative; z-index: 1; margin: 17px 0 10px; font-size: clamp(2.6rem, 6vw, 4.2rem); line-height: 1.08; letter-spacing: -.05em; }
      .disclaimer-hero > p { position: relative; z-index: 1; max-width: 490px; color: var(--disclaimer-muted); font-size: 1rem; line-height: 1.75; }
      .disclaimer-mark { position: absolute; right: 10%; top: 50%; display: grid; width: clamp(105px, 15vw, 175px); aspect-ratio: 1; place-items: center; border: 1px solid rgba(249,115,22,.27); border-radius: 50%; background: rgba(249,115,22,.07); color: rgba(249,115,22,.75); font-size: clamp(4rem, 8vw, 7rem); font-weight: 500; transform: translateY(-50%); box-shadow: 0 0 0 20px rgba(249,115,22,.025); }
      .disclaimer-content { max-width: 960px; margin: 0 auto; padding: 38px 5px 18px; }
      .disclaimer-note { display: flex; align-items: flex-start; gap: 16px; margin-bottom: 15px; padding: 20px 22px; border: 1px solid rgba(249,115,22,.2); border-radius: 12px; background: rgba(249,115,22,.055); }
      .disclaimer-note-icon { display: grid; flex: 0 0 26px; width: 26px; height: 26px; place-items: center; border-radius: 50%; background: rgba(249,115,22,.16); color: #fb923c; font-size: .9rem; font-weight: 700; }
      .disclaimer-note p { color: #d4d4d8; line-height: 1.7; }
      .disclaimer-section { display: grid; grid-template-columns: 55px 1fr; gap: 18px; padding: 27px 5px; border-bottom: 1px solid rgba(255,255,255,.07); }
      .disclaimer-index { padding-top: 4px; color: var(--disclaimer-orange); font-size: .8rem; font-weight: 600; letter-spacing: .1em; }
      .disclaimer-section h2 { margin: 0 0 9px; color: #fafafa; background: none; -webkit-text-fill-color: currentColor; font-size: 1.25rem; letter-spacing: -.02em; }
      .disclaimer-section p { max-width: 760px; color: var(--disclaimer-muted); line-height: 1.8; }
      .disclaimer-last { border-bottom: 0; }
      .disclaimer-updated { margin: 12px 0 0 78px; color: #71717a; font-size: .82rem; }
      @media (max-width: 600px) { .disclaimer-hero { padding: 35px 24px; } .disclaimer-mark { right: -35px; top: 22%; opacity: .45; } .disclaimer-content { padding-top: 25px; } .disclaimer-section { grid-template-columns: 35px 1fr; gap: 12px; padding: 23px 0; } .disclaimer-updated { margin-left: 47px; } }
    `}</style>
  </main>
);

export default Disclaimer;
