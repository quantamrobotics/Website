import "../styles/HowItWorks.css";

const steps = [
  {
    id: 1,
    title: "Plan & Learn",
    desc: "Explore use-cases, choose a kit or prototype, and review quick-start guides.",
  },
  {
    id: 2,
    title: "Assemble & Customize",
    desc: "Follow guided instructions, swap modules, and tune parameters for your project.",
  },
  {
    id: 3,
    title: "Deploy & Scale",
    desc: "Integrate into workflows, share designs, and scale with community support.",
  },
];

export default function HowItWorks() {
  return (
    <section className="how-it-works reveal" aria-labelledby="hiw-heading">
      <div className="container">
        <h3 id="hiw-heading" className="hiw-title">
          How It Works
        </h3>
        <p className="hiw-sub">
          A simple three-step process to get you from idea to functioning
          hardware.
        </p>

        <div className="hiw-grid">
          {steps.map((s) => (
            <div className="hiw-card" key={s.id}>
              <div className="hiw-number">{s.id}</div>
              <h4 className="hiw-step-title">{s.title}</h4>
              <p className="hiw-step-desc">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
