import "../styles/LatestProjects.css";

const sampleProjects = [
  {
    id: 1,
    title: "🦾Open-Source Lab Arm",
    desc: "Modular robotic arm for classroom experimentation.",
    href: "",
    image: "/Lab-Arm.png",
  },
  {
    id: 2,
    title: "🧰 DIY Conveyor Kit",
    desc: "Compact conveyor for makers and small businesses.",
    href: "",
    image: "/DIY-Kit.png",
  },
  {
    id: 3,
    title: "Community Build: 🖨️3D Printer Helper",
    desc: "Tooling to simplify multi-material printing setups.",
    href: "",
    image: "/3D-Helper.png",
  },
  {
    id: 4,
    title: "Community Build: ⚡LAN Share",
    desc: "Seemless file sharing across your Local Area Network.",
    href: "",
    image: "/LAN-Share.png",
  },
  {
    id: 5,
    title: "Community Build: 🗓️AI Planner",
    desc: "AI tool for your day-to-day planning",
    href: "",
    image: "/Qu-Planner.png",
  },
  {
    id: 6,
    title: "♻️Recycling Station♻️",
    desc: "AI-powered recycling station for classroom experimentation.",
    href: "",
    image: "/Recycling-Station.png",
  },
];

export default function LatestProjects() {
  return (
    <section className="latest-projects reveal" id="latestprojects">
      <div className="container">
        <h3 className="lp-title">Latest Projects</h3>
        <p className="lp-sub">
          Recent builds, open-source designs, and community highlights.
        </p>

        <div className="projects-grid">
          {sampleProjects.map((p) => (
            <article key={p.id} className="project-card">
              <div className="thumb">
                {p.image ? (
                  <img src={p.image} alt={p.title} />
                ) : (
                  <div className="thumb-fallback" />
                )}
                <div className="thumb-overlay">
                  <h4>{p.title}</h4>
                  <p>{p.desc}</p>
                </div>
              </div>
              <div className="card-body">
                <a
                  className="lp-btn"
                  // href={p.href}
                  aria-label={`View ${p.title}`}
                >
                  View
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
