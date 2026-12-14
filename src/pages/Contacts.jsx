import "../styles/Contacts.css";
import Footer from "../components/Contact_Footer";

export default function Contacts() {
  const handleSubmit = (e) => {
    e.preventDefault();
    const f = e.currentTarget;
    const name = f.elements.name.value;
    const email = f.elements.email.value;
    const msg = f.elements.message.value;
    const body = encodeURIComponent(
      `Name: ${name}%0AEmail: ${email}%0A%0A${msg}`,
    );
    window.location.href = `mailto:quantamrobotics@gmail.com?subject=Contact%20from%20site&body=${body}`;
  };

  return (
    <main className="contacts-page">
      <section className="contacts-hero">
        <div className="contacts-hero-glass">
          <h1 className="contacts-title">Get in touch</h1>
          <p className="contacts-sub">
            Whether you have a project, partnership idea or a question — we'd
            love to hear from you. Share a few details and we'll reply shortly.
          </p>
        </div>
      </section>

      <section className="contacts-content">
        <div className="contacts-grid">
          <div className="contacts-card contacts-form-card">
            <h2>Start a conversation</h2>
            <form className="contact-form" onSubmit={handleSubmit}>
              <label>
                <span className="visually-hidden">Name</span>
                <input
                  name="name"
                  type="text"
                  placeholder="Your name"
                  required
                />
              </label>
              <label>
                <span className="visually-hidden">Email</span>
                <input
                  name="email"
                  type="email"
                  placeholder="you@company.com"
                  required
                />
              </label>
              <label>
                <span className="visually-hidden">Message</span>
                <textarea
                  name="message"
                  rows={6}
                  placeholder="Tell us about your needs"
                  required
                />
              </label>

              <div className="form-actions">
                <button type="submit" className="contacts-cta">
                  Send message
                </button>
              </div>
            </form>
          </div>

          <aside className="contacts-card contacts-info">
            <h3>Contact Details</h3>
            <p className="info-item">
              <strong>Email:</strong>{" "}
              <a href="mailto:quantamrobotics@gmail.com">
                quantamrobotics@gmail.com
              </a>
            </p>
            <p className="info-item">
              <strong>Phone:</strong>{" "}
              <a href="tel:+254717547764">+254 717 547 764</a>
            </p>
            <p className="info-item">
              <strong>Address:</strong> Nairobi, Kenya
            </p>

            <div className="info-block">
              <h4>Office hours</h4>
              <p>Mon–Fri: 08:30 — 17:30</p>
              <p>Support (email): 24/7</p>
            </div>

            <div className="map-wrap" aria-hidden>
              <div className="map-placeholder">
                <img src="/map-placeholder.png" alt="Map placeholder" />
              </div>
            </div>
          </aside>
        </div>
      </section>

      <Footer />
    </main>
  );
}
