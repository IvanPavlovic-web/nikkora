"use client";

import { motion, useReducedMotion } from "framer-motion";
import Reveal from "../ui/Reveal";
import HeroHeader from "../layout/HeroHeader";
import R3FBlob from "../ui/R3FBlob";
import "./Hero.css";

interface HeroProps {
  startAnimation: boolean;
}

export default function Hero({ startAnimation }: HeroProps) {
  const shouldReduceMotion = useReducedMotion();
  const visibleState = { y: 0, opacity: 1, filter: "blur(0px)" };

  return (
    <section id="top" className="hero-section">
      <HeroHeader />

      <div className="hero-glow" aria-hidden="true" />

      <div className="shell hero-content">
        <h1 className="hero-title">
          {["Moderna web rješenja", "razvijena za dugoročan rast."].map(
            (line, index) => (
              <span key={line} className="hero-title-line">
                <motion.span
                  initial={
                    shouldReduceMotion
                      ? visibleState
                      : { y: "110%", opacity: 0, filter: "blur(10px)" }
                  }
                  animate={
                    startAnimation || shouldReduceMotion
                      ? visibleState
                      : { y: "110%", opacity: 0, filter: "blur(10px)" }
                  }
                  transition={{
                    duration: 1,
                    delay: 0.15 + index * 0.1,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="block"
                >
                  {line}
                  {index === 1 && <span className="hero-title-accent">.</span>}
                </motion.span>
              </span>
            ),
          )}
        </h1>

        <motion.p
          initial={
            shouldReduceMotion
              ? visibleState
              : { opacity: 0, y: 16, filter: "blur(8px)" }
          }
          animate={
            startAnimation || shouldReduceMotion
              ? visibleState
              : { opacity: 0, y: 16, filter: "blur(8px)" }
          }
          transition={{ duration: 0.8, delay: 0.5 }}
          className="hero-description"
        >
          Razvijamo web sajtove i brendove koji povećavaju vidljivost na
          Google-u i donose više upita. Fokusiramo se na sigurnost, brzinu i
          dugoročnu vrijednost za vaš biznis.
        </motion.p>

        <div className="hero-actions">
          <motion.a
            href="#services"
            initial={
              shouldReduceMotion
                ? visibleState
                : { opacity: 0, y: 16, filter: "blur(8px)" }
            }
            animate={
              startAnimation || shouldReduceMotion
                ? visibleState
                : { opacity: 0, y: 16, filter: "blur(8px)" }
            }
            transition={{ duration: 0.8, delay: 0.6 }}
            className="hero-services-link"
          >
            <span>Naše usluge</span>
          </motion.a>

          <motion.a
            href="#contact"
            initial={
              shouldReduceMotion
                ? visibleState
                : { opacity: 0, y: 16, filter: "blur(8px)" }
            }
            animate={
              startAnimation || shouldReduceMotion
                ? visibleState
                : { opacity: 0, y: 16, filter: "blur(8px)" }
            }
            transition={{ duration: 0.8, delay: 0.65 }}
            className="hero-cta"
          >
            <span>Kreirajmo rješenje koje donosi rezultate</span>
            <span className="hero-cta-arrow" aria-hidden="true">
              →
            </span>
          </motion.a>
        </div>
      </div>

      <Reveal delay={0.2} className="shell hero-video-container">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="hero-video"
          title="Nikkora portfolio video - web i app dizajn"
          aria-label="Dinamičan video prikaz web aplikacija, responzivnih web sajtova i UX/UI dizajna koje izrađuje digitalna agencija Nikkora."
        >
          <source
            src="/videos/nikkora-digital-agency-web-app-portfolio-showreel.mp4"
            type="video/mp4"
          />
          Vaš pregledač ne podržava video tag. Pogledajte Nikkora portfolio na
          našoj stranici.
        </video>
      </Reveal>

      <div className="shell hero-blob-section">
        <Reveal className="hero-blob-container">
          <R3FBlob />
        </Reveal>

        <Reveal delay={0.1} className="hero-blob-text">
          <p>
            Od 2024. godine Nikkora pomaže biznisima da rastu kroz moderne web
            sajtove, snažan branding, SEO optimizaciju i custom web aplikacije
            koje pretvaraju posjetioce u korisnike i donose mjerljive rezultate.
          </p>

          <p>
            Spajamo frontend i backend development, UX/UI dizajn, dizajn
            logotipa i kompletan identitet brenda kako bismo kreirali digitalne
            proizvode koji su brzi, skalabilni i spremni za rast. Svaki projekat
            gradimo od početka sa fokusom na vidljivost u pretrazi, korisničko
            iskustvo i dugoročan poslovni rezultat, bez prečica i generičkih
            template-a.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
