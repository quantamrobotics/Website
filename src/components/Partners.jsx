import "../styles/Partners.css";

const partners = [
  { id: 1, name: "Acme Robotics", href: "" },
  { id: 2, name: "EduLab", href: "" },
  { id: 3, name: "MakerWorks", href: "" },
  { id: 4, name: "ProtoTech", href: "" },
  { id: 5, name: "BuildIt", href: "" },
];

export default function Partners() {
  // Duplicate partners list to create a seamless looping track
  const looped = [...partners, ...partners];

  return (
    <section className="partners reveal" aria-label="Our partners">
      <div className="container">
        <h4 className="partners-title">Our Partners</h4>
        <p className="partners-sub">
          Organizations and makers collaborating with us.
        </p>

        <div className="partners-marquee" aria-hidden>
          <div className="partners-track">
            {looped.map((p, idx) => (
              <div key={`${p.id}-${idx}`} className="partner-item">
                <a /*href={p.href}*/ className="partner-link" tabIndex={-1}>
                  <div className="partner-logo">{p.name}</div>
                </a>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
