import "../styles/Testimonials.css";

const testimonialsData = [
  {
    id: 1,
    quote:
      "Qubotics kits transformed our lab curriculum — students engage faster and learn deeper.",
    author: "Jeremy Matai",
    role: "CEO & Founder, Qubotics",
  },
  {
    id: 2,
    quote:
      "Reliable hardware and excellent docs. Perfect for makers and educators.",
    author: "Edan Kieni",
    role: "STEM Educator",
  },
  {
    id: 3,
    quote:
      "Great community support — we iterated a classroom robot in a weekend.",
    author: "Shimon Nzindi",
    role: "Robotics PM",
  },
];
export default function Testimonials() {
  return (
    <section className="testimonials reveal">
      <div className="container">
        <h3 className="tp-title">Testimonials</h3>
        <p className="tp-sub">Feedback from us, our community and partners.</p>
        <div className="test-grid">
          {testimonialsData.map((t) => (
            <article className="test-card" key={t.id}>
              <p className="quote">“{t.quote}”</p>
              <p className="author">
                — {t.author} <span className="role">{t.role}</span>
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
