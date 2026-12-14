import React, { useState, useEffect, useRef } from "react";
import "../styles/hero.css";
import { Link } from "react-router-dom";

export default function Hero() {
  const fullParagraph =
    "From industrial-grade automation to DIY kits for the next generation of engineers. We build the tools, you build the world.";
  const [paraText, setParaText] = useState("");
  const paraRef = useRef(null);

  // Heading is shown instantly; paragraph typing starts when it scrolls into view.
  useEffect(() => {
    let pIdx = 1;
    const pDelay = 18;
    let pTimer = null;
    // If IntersectionObserver is not available (SSR or old browsers), start typing immediately
    if (typeof IntersectionObserver === "undefined") {
      pTimer = setInterval(() => {
        if (pIdx <= fullParagraph.length) {
          setParaText(fullParagraph.slice(0, pIdx));
          pIdx++;
        } else {
          clearInterval(pTimer);
          pTimer = null;
        }
      }, pDelay);

      return () => {
        if (pTimer) clearInterval(pTimer);
      };
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !pTimer) {
            pTimer = setInterval(() => {
              if (pIdx <= fullParagraph.length) {
                setParaText(fullParagraph.slice(0, pIdx));
                pIdx++;
              } else {
                clearInterval(pTimer);
                pTimer = null;
              }
            }, pDelay);
          }
        });
      },
      { threshold: 0.15 },
    );

    if (paraRef.current) observer.observe(paraRef.current);

    return () => {
      observer.disconnect();
      if (pTimer) clearInterval(pTimer);
    };
  }, []);

  return (
    <section className="hero">
      <div className="hero-content">
        <div className="badge">SYSTEM READY: V2.5</div>
        <h1>
          Engineering the <span>Future</span> of Robotics.
        </h1>
        <p ref={paraRef}>
          {paraText}
          <span className="typing-cursor small" />
        </p>
        <div className="hero-btns">
          <Link to="/courses" className="btn-primary">
            Get Started
          </Link>
          <Link to="/about" className="btn-secondary">
            Explore More
          </Link>
        </div>
      </div>

      <div className="hero-image">
        <img src="/ROBOTIC_ARM.png" alt="Robotic Arm" />
        <div className="glow-sphere"></div>
      </div>
    </section>
  );
}
