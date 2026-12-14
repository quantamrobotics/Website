import "../styles/About.css";
import CTA from "../components/CTA";

export default function About() {
  return (
    <main className="about-page">
      <header className="about-hero">
        <div className="about-hero-glass">
          <h1 className="about-heading">QuBotics</h1>
          <p className="about-lead">
            We design practical robotics, autonomy and AI systems that solve
            real-world problems for industry and education.
          </p>

          <div className="about-hero-stats">
            <div className="about-stat">
              <span className="about-stat-value">50+</span>
              <span className="about-stat-label">Projects</span>
            </div>
            <div className="about-stat">
              <span className="about-stat-value">20</span>
              <span className="about-stat-label">Partners</span>
            </div>
            <div className="about-stat">
              <span className="about-stat-value">10k+</span>
              <span className="about-stat-label">Test Hours</span>
            </div>
          </div>
        </div>
      </header>

      <section className="about-content">
        <div className="about-columns">
          <article className="about-card">
            <h2>Mission</h2>
            <p>
              Deliver reliable robotic solutions that increase efficiency,
              safety, and access to automation.
            </p>
          </article>

          <article className="about-card">
            <h2>Approach</h2>
            <ul>
              <li>Rapid prototyping & iterative testing</li>
              <li>Custom hardware with open software stacks</li>
              <li>Human-centered deployment & support</li>
            </ul>
          </article>

          <article className="about-card about-team-card">
            <h2>Team</h2>
            <div className="about-team">
              <div className="about-member">
                <img
                  src="/Lead Engineer.png"
                  alt="Team member"
                  onError={(e) => {
                    e.currentTarget.style.display = "none";
                  }}
                />
                <span>Lead Engineer</span>
              </div>
              <div className="about-member">
                <img
                  src="/Robotics PM.png"
                  alt="Team member"
                  onError={(e) => {
                    e.currentTarget.style.display = "none";
                  }}
                />
                <span>Robotics PM</span>
              </div>
              <div className="about-member">
                <img
                  src="/AI Researcher.jpg"
                  alt="Team member"
                  onError={(e) => {
                    e.currentTarget.style.display = "none";
                  }}
                />
                <span>AI Researcher</span>
              </div>
            </div>
          </article>
        </div>
      </section>

      <CTA />
    </main>
  );
}
