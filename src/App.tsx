import { useState } from "react";
import { useSmoothScroll } from "./hooks/useSmoothScroll";
import CustomCursor from "./components/ui/CustomCursor";
import Preloader from "./components/ui/Preloader";
import Hero from "./components/sections/Hero";
import FeaturedWork from "./components/sections/Featuredwork";
import ProofSection from "./components/sections/ProofSection";
// import Projects from "./components/sections/Projects";
import ProcessSection from "./components/sections/ProcessSection";
import Services from "./components/sections/Services";
import Contact from "./components/sections/Contact";
import Footer from "./components/sections/Footer";
import "./App.css";

export default function App() {
  const [loaded, setLoaded] = useState(false);
  useSmoothScroll();

  return (
    <>
      <a className="skip-link" href="#main-content">
        Preskoči na sadržaj
      </a>
      <Preloader onComplete={() => setLoaded(true)} />
      <CustomCursor />
      <div aria-hidden="true" className="noise-overlay" />

      <div
        style={{
          opacity: loaded ? 1 : 0,
          transition: "opacity 0.8s ease",
        }}
        className="app-main"
      >
        <main id="main-content">
          <Hero startAnimation={loaded} />
          <FeaturedWork />
          <ProofSection />
          <ProcessSection />
          <Services />
          <Contact />
          <Footer />
        </main>
      </div>
    </>
  );
}
