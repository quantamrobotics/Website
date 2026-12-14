import {
  FiMail,
  FiPhone,
  FiMapPin,
  FiGithub,
  FiLinkedin,
  FiYoutube,
} from "react-icons/fi";
import "../styles/Contact_Footer.css";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="qb-footer">
      <div className="qb-decor-bg" aria-hidden />
      <div className="qb-footer-container">
        {/* Brand */}
        <div className="qb-footer-card qb-footer-brand">
          <h2 className="qb-logo">QuBotics</h2>
          <p className="qb-tag">
            Engineering intelligent robotics solutions for industry and
            education.
          </p>
          <p className="qb-small">
            Built with precision. Powered by innovation.
          </p>
          <div className="qb-quick-cta">
            <a className="qb-primary-btn" href="/contacts">
              Work with us
            </a>
            <a className="qb-ghost" href="/#latestprojects">
              Explore projects
            </a>
          </div>
        </div>

        {/* Contact Info */}
        <div className="qb-footer-card">
          <h3>Contact</h3>
          <ul className="qb-contact-list">
            <li>
              <FiMail className="qb-icon" />
              <a href="mailto:quantamrobotics@gmail.com">
                quantamrobotics@gmail.com
              </a>
            </li>
            <li>
              <FiPhone className="qb-icon" />
              <a href="tel:+254717547764">+254 717 547 764</a>
            </li>
            <li>
              <FiMapPin className="qb-icon" />
              Nairobi, Kenya
            </li>
          </ul>

          <div className="qb-hours">
            <strong>Hours</strong>
            <div>Mon–Fri: 08:30 — 17:30</div>
            <div>Support: 24/7 (email)</div>
          </div>
        </div>

        {/* Links & Socials */}
        <div className="qb-footer-card">
          <h3>Resources</h3>
          <ul className="qb-links">
            <li>
              <a href="/about">About Us</a>
            </li>
            <li>
              <a href="/services">Services</a>
            </li>
            <li>
              <a href="/merch">Merch</a>
            </li>
          </ul>

          <h3 style={{ marginTop: 16 }}>Connect</h3>
          <div className="qb-socials">
            <a href="https://github.com/qubotics" aria-label="GitHub">
              <FiGithub />
            </a>
            <a
              href="https://linkedin.com/company/qubotics"
              aria-label="LinkedIn"
            >
              <FiLinkedin />
            </a>
            <a href="https://youtube.com/@qubotics" aria-label="YouTube">
              <FiYoutube />
            </a>
          </div>
        </div>

        {/* Newsletter */}
        <div className="qb-footer-card qb-newsletter">
          <h3>Stay in the loop</h3>
          <p>
            Get occasional updates about new projects, community builds, and
            events.
          </p>

          <form
            className="qb-news-form"
            onSubmit={(e) => {
              e.preventDefault();
              const f = e.currentTarget;
              const email = f.elements.email.value;
              window.location.href = `mailto:info@qubotics.com?subject=Newsletter%20Signup&body=Please%20subscribe%20${encodeURIComponent(email)}`;
            }}
          >
            <label htmlFor="email" className="visually-hidden">
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              placeholder="you@company.com"
              required
            />
            <button type="submit" className="qb-primary-btn">
              Subscribe
            </button>
          </form>

          <div className="qb-partners">
            <strong>Partners</strong>
            <div className="qb-partner-logos">
              <div className="partner">ACME</div>
              <div className="partner">RoboLabs</div>
              <div className="partner">EduKit</div>
            </div>
          </div>
        </div>
      </div>

      <div className="qb-footer-bottom">
        <div>© {year} QuBotics. All rights reserved.</div>
        <div className="qb-credits">
          Designed & built with care • <a href="/privacy">Privacy</a>
        </div>
      </div>
    </footer>
  );
}
