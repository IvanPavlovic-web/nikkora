"use client";

import { useState } from "react";
import ScrollReveal from "./ScrollReveal";
import "./Services.css";

interface ServiceItem {
  index: string;
  label: string;
  hoverWord: string;
  tag: string;
}

const services: ServiceItem[] = [
  {
    index: "(01)",
    label: "Marketing",
    hoverWord: "RAST",
    tag: "Strategija & oglasi",
  },
  {
    index: "(02)",
    label: "SEO optimizacija",
    hoverWord: "VIDLJIVOST",
    tag: "Pozicioniranje & posjete",
  },
  {
    index: "(03)",
    label: "UX/UI dizajn",
    hoverWord: "INTERAKCIJA",
    tag: "Interfejsi & tokovi",
  },
  {
    index: "(04)",
    label: "Razvoj web sajtova",
    hoverWord: "POUZDANOST",
    tag: "Frontend · Backend · SQL",
  },
  {
    index: "(05)",
    label: "Dizajn",
    hoverWord: "IDENTITET",
    tag: "Logo · Plakati · Flajeri",
  },
];

// Helper function to split text into individual characters for reveal animation
const splitIntoChars = (text: string) => {
  return text.split("").map((char, index) => (
    <span key={index} className="word" style={{ display: "inline-block" }}>
      {char === " " ? "\u00A0" : char}
    </span>
  ));
};

function Services() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  return (
    <section className="services-wrapper" id="services">
      <div className="services-header">
        <ScrollReveal
          enableBlur
          baseOpacity={0}
          blurStrength={8}
          baseRotation={0}
          rotationEnd="top 80%"
          wordAnimationEnd="top 45%"
          textClassName="services-reveal-text"
        >
          Naše usluge
        </ScrollReveal>
      </div>

      <div className="services-section">
        {services.map((item, idx) => (
          <div
            key={item.label}
            onMouseEnter={() => setActiveIndex(idx)}
            onMouseLeave={() => setActiveIndex(null)}
            className={`services-row ${activeIndex === idx ? "is-active" : ""}`}
          >
            <div className="services-content-wrapper">
              {/* Default content - visible normally */}
              <div className="services-default-content">
                <span className="services-index">
                  <span className="services-index-number">{item.index}</span>
                </span>
                <p className="services-label">{item.label}</p>
                <span className="services-tag">{item.tag}</span>
              </div>

              {/* Hover content - revealed on hover with blur reveal effect */}
              <div className="services-hover-content">
                <span className="services-hover-word">
                  {splitIntoChars(item.hoverWord)}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Services;
