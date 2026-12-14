import React from "react";
import "../styles/Porfolio.css";
import CTA from "../components/CTA";

const projects = [
  {
    id: 1,
    title: "Autonomous Delivery Robot",
    desc: "Prototype rover for last-mile campus delivery and logistics.",
    img: "/test.png",
    link: "#",
  },
  {
    id: 2,
    title: "Inspection Drone",
    desc: "Multi-sensor drone for aerial inspection and mapping.",
    img: "/Inspection-Drone.png",
    link: "#",
  },
  {
    id: 3,
    title: "Warehouse Sorting Arm",
    desc: "High-throughput robotic arm for sorting and packing.",
    img: "/Warehouse-Sorting-Arm.png",
    link: "#",
  },
  {
    id: 4,
    title: "Educational Kit",
    desc: "STEM kit for learning robotics and AI in classrooms.",
    img: "/Educational-Kit.png",
    link: "#",
  },
];

export default function Portfolio() {
  return (
    <>
      <section className="portfolio" id="portfolio">
        <div className="container">
          <h2 className="section-title">QuBotics Portfolio</h2>
          <p className="section-sub">
            Selected projects showcasing our robotics, autonomy and AI
            solutions.
          </p>

          <div className="projects-grid">
            {projects.map((p) => (
              <article key={p.id} className="project-card-glass">
                <div className="project-media">
                  <img
                    src={p.img}
                    alt={p.title}
                    onError={(e) => {
                      e.currentTarget.style.display = "none";
                    }}
                  />
                </div>
                <div className="project-body">
                  <h3 className="project-title">{p.title}</h3>
                  <p className="project-desc">{p.desc}</p>
                  <a className="project-link" href={p.link}>
                    Learn more
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
      <CTA />
    </>
  );
}
