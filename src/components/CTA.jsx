import "../styles/CTA.css";

export default function CTA() {
  return (
    <section className="cta reveal" aria-labelledby="cta-heading">
      <div className="container cta-inner">
        <div className="cta-content">
          <h2 id="cta-heading">Ready to build something together?</h2>
          <p className="cta-sub">
            Get a quote, request a demo, or browse kits — we're here to help you
            start.
          </p>
        </div>

        <div className="cta-actions">
          <a className="btn primary" href="/contacts">
            Get in touch
          </a>
          <a className="btn secondary" href="/merch">
            Shop Kits
          </a>
        </div>
      </div>
    </section>
  );
}
