import React from "react";
import { Link } from "react-router-dom";

const About = () => (
  <main className="about-page">
    <section className="about-hero">
      <span className="about-eyebrow">GET TO KNOW US</span>
      <h1>Shopping that feels <span>good.</span></h1>
      <p>
        Cartify makes finding the things you need simple. We bring together a
        thoughtful selection, fair prices, and an easy way to shop, all in one
        place.
      </p>
      <Link to="/" className="about-cta">Explore the store <span aria-hidden="true">→</span></Link>
      <div className="about-orbit" aria-hidden="true"><span>c</span></div>
    </section>

    <section className="about-story">
      <div className="about-section-label">OUR STORY</div>
      <div>
        <h2>A better everyday<br />starts here.</h2>
        <p>
          We created Cartify with a simple idea: online shopping should be
          straightforward and enjoyable. No fuss, just useful products, clear
          choices, and a smooth experience from the first browse to checkout.
        </p>
        <p>
          Whether you are picking up a little something for yourself or finding
          a gift for someone else, we are here to make the experience feel easy.
        </p>
      </div>
    </section>

    <section className="about-values">
      <div className="about-values-heading">
        <div className="about-section-label">WHAT MATTERS TO US</div>
        <h2>Simple things.<br />Done well.</h2>
      </div>
      <div className="about-value-grid">
        <article className="about-value-card">
          <span className="about-value-number">01</span>
          <h3>Thoughtful selection</h3>
          <p>A considered range of everyday finds, so it is easier to discover what you need.</p>
        </article>
        <article className="about-value-card">
          <span className="about-value-number">02</span>
          <h3>Easy by design</h3>
          <p>A clear, smooth shopping experience that keeps the focus on what you came for.</p>
        </article>
        <article className="about-value-card">
          <span className="about-value-number">03</span>
          <h3>Here for you</h3>
          <p>We want every visit to Cartify to feel welcoming, useful, and worth coming back to.</p>
        </article>
      </div>
    </section>

    <section className="about-bottom">
      <p>Ready to find your next favorite?</p>
      <Link to="/" className="about-cta">Start exploring <span aria-hidden="true">→</span></Link>
    </section>

    <style>{`
      .about-page { --about-orange: #f97316; --about-muted: #a1a1aa; color: #fafafa; }
      .about-hero { position: relative; overflow: hidden; min-height: 390px; padding: clamp(42px, 7vw, 90px); border: 1px solid rgba(255,255,255,.07); border-radius: 18px; background: radial-gradient(ellipse at 85% 48%, rgba(249,115,22,.15), transparent 38%), linear-gradient(135deg, #18181b, #101012 65%); }
      .about-eyebrow, .about-section-label { color: var(--about-orange); font-size: .76rem; font-weight: 600; letter-spacing: .16em; }
      .about-hero h1 { position: relative; z-index: 1; max-width: 690px; margin: 20px 0 16px; font-size: clamp(2.5rem, 6vw, 4.6rem); line-height: 1.05; letter-spacing: -.055em; }
      .about-hero h1 span { color: var(--about-orange); }
      .about-hero > p { position: relative; z-index: 1; max-width: 510px; color: var(--about-muted); font-size: 1.05rem; line-height: 1.8; }
      .about-cta { position: relative; z-index: 1; display: inline-flex; align-items: center; gap: 14px; margin-top: 27px; padding: 12px 18px; border: 1px solid rgba(249,115,22,.55); border-radius: 8px; background: rgba(249,115,22,.1); color: #fb923c; font-size: .94rem; font-weight: 600; }
      .about-cta:hover { transform: translateY(-2px); background: rgba(249,115,22,.18); }
      .about-cta span { font-size: 1.15rem; }
      .about-orbit { position: absolute; right: 8%; top: 50%; display: grid; width: clamp(130px, 20vw, 245px); aspect-ratio: 1; place-items: center; border: 1px solid rgba(249,115,22,.22); border-radius: 50%; transform: translateY(-50%); box-shadow: 0 0 0 24px rgba(249,115,22,.025), 0 0 0 48px rgba(249,115,22,.018); }
      .about-orbit span { display: grid; width: 55%; aspect-ratio: 1; place-items: center; border: 1px solid rgba(249,115,22,.4); border-radius: 50%; background: rgba(249,115,22,.11); color: var(--about-orange); font-size: clamp(3rem, 8vw, 6rem); font-weight: 700; letter-spacing: -.08em; }
      .about-story { display: grid; grid-template-columns: .75fr 1.25fr; gap: 45px; padding: clamp(58px, 9vw, 105px) 5px; border-bottom: 1px solid rgba(255,255,255,.07); }
      .about-story h2, .about-values h2 { margin: 13px 0 20px; font-size: clamp(2rem, 4vw, 3rem); line-height: 1.13; letter-spacing: -.04em; }
      .about-story p { max-width: 660px; margin: 0 0 14px; color: var(--about-muted); line-height: 1.85; }
      .about-values { display: grid; grid-template-columns: .75fr 1.25fr; gap: 45px; padding: clamp(58px, 8vw, 90px) 5px; }
      .about-values h2 { margin-bottom: 0; }
      .about-value-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 14px; }
      .about-value-card { padding: 22px 18px; border: 1px solid rgba(255,255,255,.07); border-radius: 12px; background: linear-gradient(145deg, #151518, #101012); }
      .about-value-number { color: var(--about-orange); font-size: .78rem; font-weight: 600; letter-spacing: .1em; }
      .about-value-card h3 { margin: 24px 0 9px; font-size: 1.08rem; }
      .about-value-card p { color: var(--about-muted); font-size: .9rem; line-height: 1.7; }
      .about-bottom { display: flex; align-items: center; justify-content: space-between; gap: 20px; margin-bottom: 20px; padding: 27px clamp(22px, 4vw, 44px); border: 1px solid rgba(249,115,22,.16); border-radius: 12px; background: rgba(249,115,22,.045); }
      .about-bottom p { font-size: 1.15rem; font-weight: 500; }
      .about-bottom .about-cta { margin: 0; }
      @media (max-width: 760px) { .about-hero { min-height: 350px; } .about-orbit { right: -35px; top: 22%; opacity: .55; } .about-hero h1, .about-hero > p, .about-hero .about-cta { position: relative; } .about-story, .about-values { grid-template-columns: 1fr; gap: 25px; } .about-value-grid { grid-template-columns: 1fr; } .about-value-card h3 { margin-top: 16px; } }
      @media (max-width: 480px) { .about-hero { padding: 35px 24px; } .about-bottom { align-items: flex-start; flex-direction: column; } }
    `}</style>
  </main>
);

export default About;
