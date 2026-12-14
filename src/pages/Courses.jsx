import "../styles/courses.css";
import Footer from "../components/Contact_Footer";

const COURSES = [
  {
    title: "Web Development (React)",
    logo: "/logos/react.svg",
    cost: "$199",
    duration: "8 weeks",
  },
  {
    title: "Node.js Backend",
    logo: "/logos/nodejs.svg",
    cost: "$149",
    duration: "6 weeks",
  },
  {
    title: "HTML / CSS / JS",
    logo: "/logos/react.svg",
    cost: "$99",
    duration: "4 weeks",
  },
  {
    title: "Mobile App (Flutter)",
    logo: "/logos/flutter.svg",
    cost: "$249",
    duration: "10 weeks",
  },
  {
    title: "Web App Development",
    logo: "/logos/bootstrap.svg",
    cost: "$179",
    duration: "7 weeks",
  },
  {
    title: "Python Programming",
    logo: "/logos/python.svg",
    cost: "$129",
    duration: "6 weeks",
  },
  {
    title: "Java Programming",
    logo: "/logos/java.svg",
    cost: "$129",
    duration: "6 weeks",
  },
  {
    title: "C++ / C# Programming",
    logo: "/logos/cpp.svg",
    cost: "$149",
    duration: "6 weeks",
  },
  {
    title: "AI Development",
    logo: "/logos/ai.svg",
    cost: "$299",
    duration: "12 weeks",
  },
];

const TEAM = [
  {
    name: "John Doe",
    school: "Harvard University",
    img: "https://i.pravatar.cc/150?img=12",
  },
  {
    name: "Jane Smith",
    school: "MIT",
    img: "https://i.pravatar.cc/150?img=32",
  },
  {
    name: "Alex Johnson",
    school: "Yale University",
    img: "https://i.pravatar.cc/150?img=47",
  },
  {
    name: "Priya Kumar",
    school: "Princeton University",
    img: "https://i.pravatar.cc/150?img=5",
  },
  {
    name: "Wei Chen",
    school: "Columbia University",
    img: "https://i.pravatar.cc/150?img=25",
  },
  {
    name: "Samuel Lee",
    school: "University of Pennsylvania",
    img: "https://i.pravatar.cc/150?img=8",
  },
];

export default function Courses() {
  return (
    <main className="services-page">
      <section className="services-hero">
        <div className="services-hero-inner">
          <h1>Courses & Professional Training</h1>
          <p>
            Short, hands-on courses with certificates on completion — for
            learners and professionals.
          </p>
        </div>
      </section>

      <section className="courses-section">
        <h2>Our Courses</h2>
        <div className="courses-grid">
          {COURSES.map((c) => {
            return (
              <article key={c.title} className="course-card">
                <div className="course-card-top">
                  <div className="course-icon">
                    <img src={c.logo} alt={c.title} className="course-logo" />
                  </div>
                  <div className="course-meta">
                    <h3>{c.title}</h3>
                    <div className="course-cost">{c.cost}</div>
                  </div>
                </div>
                <p className="course-desc">
                  Practical short course covering fundamentals and real-world
                  projects. Certificate awarded on completion.
                </p>
                <div className="course-footer">
                  <div className="course-duration">{c.duration}</div>
                  <a className="enroll-btn" href="/contacts">
                    Enroll
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section className="team-section">
        <h2>Meet Our Instructors</h2>
        <p className="lead">
          Experienced professionals from top institutions guiding your learning.
        </p>
        <div className="team-grid">
          {TEAM.map((m) => (
            <div className="team-card" key={m.name}>
              <img src={m.img} alt={m.name} loading="lazy" />
              <div className="team-info">
                <strong>{m.name}</strong>
                <span className="team-school">{m.school}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      <Footer />
    </main>
  );
}
