import Hero from "../components/Hero";
import Stats from "../components/Stats";
import LatestProjects from "../components/LatestProjects";
import Testimonials from "../components/Testimonials";
import CTA from "../components/CTA";
import HowItWorks from "../components/HowItWorks";
import Partners from "../components/Partners";
import Footer from "../components/Contact_Footer";

export default function Home() {
  return (
    <>
      <Hero />
      <LatestProjects />
      <Stats />
      <HowItWorks />
      <Partners />
      <Testimonials />
      <CTA />
      <Footer />
    </>
  );
}
