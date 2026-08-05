import { useRef, useEffect } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import Lenis from "lenis";
import "./ProofSection.css";

const slides = [
  {
    number: "01",
    title: "Strategija",
    text: "Razumijemo vaše ciljeve, publiku i poziciju na tržištu kako bismo kreirali jasnu digitalnu strategiju koja donosi mjerljive rezultate.",
    image: "/images/business-strategy-chess-rivalry-illustration.png",
    alt: "Ilustracija šahovske table sa rukama koje pomjeraju figure, kao metafora strategije i poslovnog odlučivanja.",
  },
  {
    number: "02",
    title: "UX / UI dizajn",
    text: "Dizajniramo jasno strukturirane korisničke interfejse koji olakšavaju korištenje i podstiču konverziju.",
    image: "/images/nft-art-marketplace-mobile-app-ui-design-mockup.png",
    alt: "Mockup moderne mobilne aplikacije sa čistim interfejsom i fokusom na prikaz digitalnih radova.",
  },
  {
    number: "03",
    title: "Development",
    text: "Kvalitetan kod, provjerene arhitekture i optimizacija performansi rezultiraju brzim i pouzdanim rješenjima.",
    image: "/images/nikkora-digital-agency-ipad-mockup-web-design-showcase.png",
    alt: "iPad mockup sa responzivnim web dizajnom agencije Nikkora.",
  },
  {
    number: "04",
    title: "SEO rast",
    text: "Svaki projekat gradimo sa pretragom na umu, pomažući brendovima da povećaju vidljivost i privuku relevantan saobraćaj.",
    image: "/images/seo-marketing-let-google-find-you-binoculars-concept.png",
    alt: "SEO ilustracija sa dvogledom i Google pretragom, kao simbol bolje vidljivosti u pretraživačima.",
  },
  {
    number: "05",
    title: "Lansiranje",
    text: "Od objave do kontinuirane optimizacije — brinemo da vaše rješenje starta bez zastoja i ostane ažurno.",
    image: "/images/paper-airplane-fighter-jet-shadow-potential-concept.png",
    alt: "Ilustracija papirnog aviona sa sjenkom mlaznog aviona, kao simbol potencijala i ambicije.",
  },
];

function Slide({ slide }: { slide: (typeof slides)[number] }) {
  return (
    <article className="proof-slide">
      <div className="proof-slide-number">{slide.number}</div>
      <div className="proof-slide-content">
        <h3>{slide.title}</h3>
        <p>{slide.text}</p>
      </div>
      <div className="proof-slide-image">
        <img src={slide.image} alt={slide.alt} loading="lazy" />
      </div>
    </article>
  );
}

export default function ProofSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const shouldReduceMotion = useReducedMotion();

  // Lenis smooth scroll za ovu sekciju
  useEffect(() => {
    if (shouldReduceMotion) {
      return;
    }

    const lenis = new Lenis({
      duration: 1.8, // sporije skrolovanje
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 0.8, // još sporiji wheel scroll
      touchMultiplier: 1.1,
    });

    let rafId: number;

    function raf(time: number) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }

    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, [shouldReduceMotion]);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  // Ukupna širina svih slajdova + gapova - viewport
  // 5 slajdova * 90vw + 4 gapa * 8vw + padding 5vw = 450vw + 32vw + 5vw = 487vw
  // Treba da se pomjeri za 487vw - 100vw = 387vw → -387%
  const x = useTransform(
    scrollYProgress,
    [0, 1],
    shouldReduceMotion ? ["0%", "0%"] : ["0%", "-387%"],
  );

  return (
    <section ref={sectionRef} className="proof-section">
      <div className="proof-sticky">
        <div className="proof-heading">
          <span>Zašto Nikkora</span>
          <h2>Razvijamo web rješenja koja donose mjerljive rezultate.</h2>
        </div>

        <motion.div className="proof-track" style={{ x }}>
          {slides.map((slide) => (
            <Slide key={slide.number} slide={slide} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
