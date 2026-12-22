import React from "react";
import { Link } from "react-router-dom";

const ReturnPolicy = () => (
  <main className="return-page">
    <header className="return-hero">
      <span className="return-eyebrow">HERE TO HELP</span>
      <h1>Returns, made simple.</h1>
      <p>Plans change. Here is how to get help with an order that is not quite right.</p>
      <span className="return-hero-mark" aria-hidden="true">↺</span>
    </header>

    <div className="return-content">
      <section className="return-intro">
        <span className="return-icon" aria-hidden="true">01</span>
        <div>
          <h2>Before you start</h2>
          <p>
            Return eligibility and timing can depend on the item and the terms
            shown when you placed your order. Check your order details first,
            then contact our support team with your order number so we can guide
            you through the next steps.
          </p>
        </div>
      </section>

      <section className="return-grid">
        <article className="return-card">
          <span className="return-card-mark">A</span>
          <h3>Request a return</h3>
          <p>Contact us with your order number and the item you would like to return. We will confirm the available options.</p>
        </article>
        <article className="return-card">
          <span className="return-card-mark">B</span>
          <h3>Pack your item</h3>
          <p>Wait for return instructions before sending anything. Keep the item and its included parts together and pack it securely.</p>
        </article>
        <article className="return-card">
          <span className="return-card-mark">C</span>
          <h3>Track the outcome</h3>
          <p>Once your return is received and reviewed, we will let you know the result and any next steps for your order.</p>
        </article>
      </section>

      <section className="return-details">
        <div className="return-details-heading">
          <span className="return-eyebrow">A FEW USEFUL NOTES</span>
          <h2>Good to know</h2>
        </div>
        <div className="return-detail-list">
          <article>
            <h3>Item condition</h3>
            <p>Please keep the item, packaging, and included accessories in good condition while your request is being reviewed.</p>
          </article>
          <article>
            <h3>Damaged or incorrect orders</h3>
            <p>If something arrived damaged or you received the wrong item, contact us and include clear photos where possible.</p>
          </article>
          <article>
            <h3>Refunds</h3>
            <p>Any approved refund is handled using the details and payment method associated with your order. Processing times may vary.</p>
          </article>
        </div>
      </section>

      <section className="return-contact">
        <div>
          <span className="return-eyebrow">NEED A HAND?</span>
          <h2>We can help you figure it out.</h2>
          <p>Have your order number ready so our team can look into your request.</p>
        </div>
        <Link to="/" className="return-cta">Back to Cartify <span aria-hidden="true">→</span></Link>
      </section>
    </div>

    <style>{`
      .return-page { --return-orange: #f97316; --return-muted: #a1a1aa; color: #fafafa; }
      .return-hero { position: relative; overflow: hidden; padding: clamp(40px, 6vw, 76px); border: 1px solid rgba(255,255,255,.07); border-radius: 18px; background: radial-gradient(ellipse at 88% 50%, rgba(249,115,22,.14), transparent 35%), linear-gradient(135deg, #18181b, #101012 68%); }
      .return-eyebrow { color: var(--return-orange); font-size: .76rem; font-weight: 600; letter-spacing: .16em; }
      .return-hero h1 { position: relative; z-index: 1; max-width: 680px; margin: 17px 0 10px; font-size: clamp(2.5rem, 6vw, 4.2rem); line-height: 1.08; letter-spacing: -.05em; }
      .return-hero > p { position: relative; z-index: 1; max-width: 500px; color: var(--return-muted); font-size: 1rem; line-height: 1.75; }
      .return-hero-mark { position: absolute; right: 10%; top: 50%; display: grid; width: clamp(110px, 16vw, 180px); aspect-ratio: 1; place-items: center; border: 1px solid rgba(249,115,22,.25); border-radius: 50%; background: rgba(249,115,22,.07); color: rgba(249,115,22,.75); font-size: clamp(4rem, 8vw, 7rem); font-weight: 300; transform: translateY(-50%); box-shadow: 0 0 0 22px rgba(249,115,22,.025); }
      .return-content { max-width: 1100px; margin: 0 auto; padding: 38px 5px 18px; }
      .return-intro { display: grid; grid-template-columns: 48px 1fr; gap: 18px; padding: 22px 24px; border: 1px solid rgba(249,115,22,.2); border-radius: 12px; background: rgba(249,115,22,.05); }
      .return-icon { display: grid; width: 42px; height: 42px; place-items: center; border: 1px solid rgba(249,115,22,.3); border-radius: 50%; color: var(--return-orange); font-size: .75rem; font-weight: 600; }
      .return-intro h2, .return-details h2, .return-contact h2 { margin: 0 0 9px; color: #fafafa; background: none; -webkit-text-fill-color: currentColor; font-size: 1.45rem; letter-spacing: -.025em; }
      .return-intro p, .return-card p, .return-detail-list p, .return-contact p { color: var(--return-muted); line-height: 1.75; }
      .return-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 15px; padding: 20px 0 54px; }
      .return-card { min-height: 205px; padding: 23px 21px; border: 1px solid rgba(255,255,255,.07); border-radius: 12px; background: linear-gradient(145deg, #151518, #101012); }
      .return-card-mark { color: var(--return-orange); font-size: .78rem; font-weight: 600; letter-spacing: .1em; }
      .return-card h3 { margin: 25px 0 9px; font-size: 1.1rem; }
      .return-card p { font-size: .9rem; }
      .return-details { display: grid; grid-template-columns: .7fr 1.3fr; gap: 36px; padding: 37px 5px; border-top: 1px solid rgba(255,255,255,.07); border-bottom: 1px solid rgba(255,255,255,.07); }
      .return-details h2 { margin-top: 12px; font-size: 2rem; }
      .return-detail-list article { padding: 0 0 19px; margin-bottom: 18px; border-bottom: 1px solid rgba(255,255,255,.06); }
      .return-detail-list article:last-child { padding-bottom: 0; margin-bottom: 0; border: 0; }
      .return-detail-list h3 { margin: 0 0 6px; font-size: 1rem; }
      .return-detail-list p { font-size: .92rem; }
      .return-contact { display: flex; align-items: center; justify-content: space-between; gap: 24px; margin-top: 30px; padding: 28px clamp(22px, 4vw, 42px); border: 1px solid rgba(249,115,22,.16); border-radius: 12px; background: rgba(249,115,22,.045); }
      .return-contact h2 { margin: 9px 0 5px; font-size: 1.35rem; }
      .return-contact p { font-size: .9rem; }
      .return-cta { display: inline-flex; flex: 0 0 auto; align-items: center; gap: 14px; padding: 12px 18px; border: 1px solid rgba(249,115,22,.55); border-radius: 8px; background: rgba(249,115,22,.1); color: #fb923c; font-size: .94rem; font-weight: 600; }
      .return-cta:hover { transform: translateY(-2px); background: rgba(249,115,22,.18); }
      @media (max-width: 760px) { .return-hero-mark { right: -30px; top: 24%; opacity: .5; } .return-grid { grid-template-columns: 1fr; } .return-card { min-height: auto; } .return-card h3 { margin-top: 16px; } .return-details { grid-template-columns: 1fr; gap: 22px; } }
      @media (max-width: 520px) { .return-hero { padding: 35px 24px; } .return-intro { grid-template-columns: 1fr; gap: 12px; padding: 20px; } .return-contact { align-items: flex-start; flex-direction: column; } }
    `}</style>
  </main>
);

export default ReturnPolicy;
