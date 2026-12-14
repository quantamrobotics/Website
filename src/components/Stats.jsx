import "../styles/Stats.css";
import { useEffect, useRef } from "react";

export default function Stats() {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const stats = container.querySelectorAll(".stat-number");

    const runCounters = () => {
      stats.forEach((stat) => {
        const updateCount = () => {
          const target = +stat.getAttribute("data-target");
          const count = +stat.innerText.replace(/\+/g, "") || 0;
          const speed = 200; // Change for faster/slower
          const inc = Math.max(1, Math.floor(target / speed));

          if (count < target) {
            stat.innerText = Math.min(target, Math.ceil(count + inc));
            setTimeout(updateCount, 16);
          } else {
            stat.innerText = target + "+";
          }
        };
        updateCount();
      });
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          runCounters();
          observer.disconnect();
        }
      },
      { threshold: 0.5 },
    );

    observer.observe(container);

    // Reveal elements (use document to catch elements outside container if needed)
    const revealElements = document.querySelectorAll(".reveal");
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("active");
          }
        });
      },
      { threshold: 0.15 },
    );

    revealElements.forEach((el) => revealObserver.observe(el));

    return () => {
      observer.disconnect();
      revealObserver.disconnect();
    };
  }, []);

  return (
    <section ref={containerRef} className="stats-bar reveal">
      <div className="stat-item">
        <div className="stat-header">
          <span className="dot"></span>
          <span className="label">INDUSTRIAL</span>
        </div>
        <h2 className="stat-number" data-target="150">
          0
        </h2>
        <p>Arms Deployed</p>
      </div>

      <div className="stat-item">
        <div className="stat-header">
          <span className="dot"></span>
          <span className="label">EDUCATION</span>
        </div>
        <h2 className="stat-number" data-target="12000">
          0
        </h2>
        <p>Students Taught</p>
      </div>

      <div className="stat-item">
        <div className="stat-header">
          <span className="dot"></span>
          <span className="label">DIY KITS</span>
        </div>
        <h2 className="stat-number" data-target="85">
          0
        </h2>
        <p>Global Distributors</p>
      </div>

      <div className="stat-item">
        <div className="stat-header">
          <span className="dot"></span>
          <span className="label">COMMUNITY</span>
        </div>
        <h2 className="stat-number" data-target="5000">
          0
        </h2>
        <p>Active Makers</p>
      </div>
    </section>
  );
}
