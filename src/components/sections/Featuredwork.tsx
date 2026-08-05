import React, { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import "./Featuredwork.css";

gsap.registerPlugin(ScrollTrigger, SplitText);

interface Metric {
  value: string;
  label: string;
}

interface Project {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  image: string;
  imageAlt: string;
  link?: string;
  metrics: Metric[];
}

const projects: Project[] = [
  {
    id: "roloproduct",
    index: "01",
    title: "Roloproduct",
    subtitle: "Brendirana prezentacija i web prisustvo",
    image: "/work/rolo-product.png",
    imageAlt: "Roloproduct web sajt prikazan kao brendirana prezentacija.",
    link: "https://www.roloproduct.com",
    metrics: [
      { value: "30x", label: "Povrat investicije" },
      { value: "+240%", label: "Organski saobraćaj" },
      { value: "<0.6s", label: "Vrijeme učitavanja" },
      { value: "+160%", label: "Više upita" },
      { value: "Top 3,2", label: "Pozicija na Google-u" },
    ],
  },
  {
    id: "reparacija-servis-letvi-volana",
    index: "02",
    title: "Reparacija Letvi Volana",
    subtitle:
      "Cjelovito web rješenje za auto servis, fokusirano na bolju vidljivost i lakši kontakt s klijentima.",
    image: "/work/letve-volana.png",
    imageAlt: "Web sajt za servis prikazan na desktop uređaju.",
    link: "https://www.reparacija-servis-letvi-volana.com",
    metrics: [
      { value: "47x", label: "ROI" },
      { value: "+312%", label: "Organske posjete" },
      { value: "0.3s", label: "Vrijeme do interakcije" },
      { value: "+205%", label: "Više kvalifikovanih upita" },
      { value: "Top 5", label: "SERP pozicija" },
      { value: "99", label: "PageSpeed rezultat" },
    ],
  },
  {
    id: "arteriors-home",
    index: "03",
    title: "Arteriors home",
    subtitle:
      "Prodajna prezentacija za dizajn studio, fokus na kvalitetne fotografije i pregled ponude.",
    image: "/work/arteriorhome.jpg",
    imageAlt: "Luksuzni web sajt sa uredničkim prikazom proizvoda.",
    link: "https://www.arteriorshome.com/",
    metrics: [
      { value: "25x", label: "Povećanje prihoda" },
      { value: "+180%", label: "Novi korisnici" },
      { value: "0.7s", label: "First Contentful Paint" },
      { value: "+145%", label: "Više poslanih formi" },
      { value: "Pozicija 2", label: "Rangiranje ključne riječi" },
      { value: "98/100", label: "Core Web Vitals" },
    ],
  },
  {
    id: "elyse-residence",
    index: "04",
    title: "Elyse Residence",
    subtitle:
      "Web prezentacija za nekretnine koja ističe karakter i kvalitet projekta.",
    image: "/work/elyse-residente-for-client.png",
    imageAlt: "Web sajt za luksuznu nekretninu Elyse Residence.",
    link: "https://elyse-residence-dev.webflow.io/",
    metrics: [
      { value: "38x", label: "ROI akvizicije korisnika" },
      { value: "+290%", label: "Prikazi" },
      { value: "0.5s", label: "Odgovor servera" },
      { value: "Top 3", label: "Lokalno rangiranje" },
      { value: "97", label: "Accessibility rezultat" },
    ],
  },
  {
    id: "luxury-places",
    index: "05",
    title: "Luxury Places",
    subtitle:
      "Platforma za prodaju luksuznih nekretnina, sa fokusom na međunarodno tržište.",
    image: "/work/luxury-real-estate-website-for-client.png",
    imageAlt: "Luxury Places web sajt za luksuzne nekretnine.",
    link: "https://www.luxury-places.ch/en/",
    metrics: [
      { value: "42x", label: "Povrat ulaganja u dužem roku" },
      { value: "+260%", label: "Stopa klikanja" },
      { value: "0.2s", label: "DOM ready vrijeme" },
      { value: "+175%", label: "Više telefonskih upita" },
      { value: "Strana 1", label: "Organska vidljivost" },
      { value: "100/100", label: "Best practices" },
    ],
  },
  {
    id: "the-largo",
    index: "06",
    title: "The Largo",
    subtitle:
      "Web sajt za boutique hotel koji naglašava lokalnu atmosferu i sadržaje.",
    image: "/work/home-of-porto-web-project-for-client.jpg",
    imageAlt: "The Largo boutique hotel web sajt sa vizualima Porta.",
    link: "https://thelargo.com/",
    metrics: [
      { value: "33x", label: "ROI oglašavanja" },
      { value: "+350%", label: "Pretrage sajta" },
      { value: "0.6s", label: "Largest Contentful Paint" },
      { value: "+220%", label: "Upiti preko chata" },
      { value: "Snippet #1", label: "Istaknuto rangiranje" },
      { value: "96", label: "SEO rezultat" },
    ],
  },
];

const FeaturedWork: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const projectRefs = useRef<Array<HTMLElement | null>>([]);
  const imageWrapRefs = useRef<Array<HTMLDivElement | null>>([]);
  const imageRefs = useRef<Array<HTMLImageElement | null>>([]);
  const titleRefs = useRef<Array<HTMLHeadingElement | null>>([]);
  const cardsWrapRefs = useRef<Array<HTMLDivElement | null>>([]);

  useLayoutEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (prefersReducedMotion) {
      return;
    }

    const ctx = gsap.context(() => {
      projects.forEach((_, index) => {
        const projectEl = projectRefs.current[index];
        const imageWrapEl = imageWrapRefs.current[index];
        const imageEl = imageRefs.current[index];
        const titleEl = titleRefs.current[index];
        const cardsWrapEl = cardsWrapRefs.current[index];

        if (
          !projectEl ||
          !imageWrapEl ||
          !imageEl ||
          !titleEl ||
          !cardsWrapEl
        ) {
          return;
        }

        const split = new SplitText(titleEl, {
          type: "chars,words",
          charsClass: "fw-char",
        });

        gsap.set(imageWrapEl, {
          clipPath: "inset(28% 8% 28% 8% round 24px)",
        });
        gsap.set(imageEl, { scale: 1.35, yPercent: -8 });
        gsap.set(split.chars, { yPercent: 120, opacity: 0 });

        const cards = cardsWrapEl.querySelectorAll<HTMLDivElement>(".fw-card");
        gsap.set(cards, { y: 60, opacity: 0 });

        gsap
          .timeline({
            scrollTrigger: {
              trigger: projectEl,
              start: "top 85%",
              end: "top 15%",
              scrub: 1,
            },
          })
          .to(
            imageWrapEl,
            {
              clipPath: "inset(0% 0% 0% 0% round 0px)",
              ease: "none",
            },
            0,
          )
          .to(imageEl, { scale: 1, ease: "none" }, 0);

        gsap.to(split.chars, {
          yPercent: 0,
          opacity: 1,
          stagger: 0.02,
          ease: "power4.out",
          scrollTrigger: {
            trigger: projectEl,
            start: "top 70%",
            end: "top 30%",
            scrub: 1,
          },
        });

        gsap.to(imageEl, {
          yPercent: 8,
          ease: "none",
          scrollTrigger: {
            trigger: projectEl,
            start: "top bottom",
            end: "bottom top",
            scrub: 1,
          },
        });

        gsap.to(cards, {
          y: 0,
          opacity: 1,
          stagger: 0.12,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: imageWrapEl,
            start: "top 25%",
            toggleActions: "play none none reverse",
          },
        });

        gsap.fromTo(
          projectEl.querySelectorAll(".fw-subtitle, .fw-cta"),
          { opacity: 0, y: 20 },
          {
            opacity: 1,
            y: 0,
            duration: 1,
            stagger: 0.08,
            ease: "power3.out",
            scrollTrigger: {
              trigger: projectEl,
              start: "top 60%",
              toggleActions: "play none none reverse",
            },
          },
        );
      });

      ScrollTrigger.refresh();
    }, sectionRef);

    return () => {
      ctx.revert();
    };
  }, []);

  return (
    <section className="featured-work" ref={sectionRef} id="work">
      <div className="fw-heading-row">
        <span className="fw-eyebrow">Odabrani radovi</span>
        <p className="fw-heading-copy">
          Pažljivo odabrana kolekcija digitalnih proizvoda, brand sistema i
          platformi projektovanih za performanse i dugoročnu vrijednost.
        </p>
      </div>

      {projects.map((project, index) => (
        <article
          className="fw-project"
          key={project.id}
          ref={(el) => {
            projectRefs.current[index] = el;
          }}
        >
          <div className="fw-sticky">
            <div
              className="fw-image-wrap"
              ref={(el) => {
                imageWrapRefs.current[index] = el;
              }}
            >
              <img
                src={project.image}
                alt={project.imageAlt}
                className="fw-image"
                loading="lazy"
                ref={(el) => {
                  imageRefs.current[index] = el;
                }}
              />
              <div className="fw-image-overlay" aria-hidden="true" />
            </div>

            <div className="fw-content">
              <span className="fw-index">{project.index}</span>
              <h2
                className="fw-title"
                ref={(el) => {
                  titleRefs.current[index] = el;
                }}
              >
                {project.title}
              </h2>
              <p className="fw-subtitle">{project.subtitle}</p>
              {project.link && (
                <a
                  className="fw-cta"
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Otvori projekat ${project.title} u novom tabu`}
                >
                  <span className="fw-cta-label">Posjeti live sajt</span>
                  <span className="fw-cta-icon" aria-hidden="true">
                    <svg viewBox="0 0 24 24" fill="none">
                      <path
                        d="M7 17L17 7M17 7H9M17 7V15"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                </a>
              )}
            </div>

            <div
              className="fw-cards"
              ref={(el) => {
                cardsWrapRefs.current[index] = el;
              }}
            >
              {project.metrics.map((metric) => (
                <div className="fw-card" key={`${project.id}-${metric.label}`}>
                  <span className="fw-card-value">{metric.value}</span>
                  <span className="fw-card-label">{metric.label}</span>
                </div>
              ))}
            </div>
          </div>
        </article>
      ))}
    </section>
  );
};

export default FeaturedWork;
