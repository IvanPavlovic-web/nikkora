import { useRef, useState, useEffect, useCallback } from "react";
import ScrollReveal from "./ScrollReveal";
import "./Projects.css";

interface Project {
  name: string;
}

interface FloatingImage {
  src: string;
  projectIndex: number;
  top?: string;
  left?: string;
  right?: string;
  bottom?: string;
  width: number;
  zIndex: number;
  parallax: number;
}

const PROJECTS: Project[] = [
  { name: "ROLO PRODUCT" },
  { name: "Reset Coffe - QR Menu" },
  { name: "Ivan Pavlovic Portfolio" },
  { name: "Reparacije Letve Volana" },
  { name: "SK Enterijeri" },
  { name: "NCR VOYIX Agent Tool" },
];

// 4 picsum seed-a po projektu (bilo 2)
const PROJECT_IMAGE_SEEDS: string[][] = [
  ["teletech1", "teletech2", "teletech3", "teletech4"],
  ["t11a", "t11b", "t11c", "t11d"],
  ["spectragl1", "spectragl2", "spectragl3", "spectragl4"],
  ["primal1", "primal2", "primal3", "primal4"],
  ["nikkora1", "nikkora2", "nikkora3", "nikkora4"],
  ["velox1", "velox2", "velox3", "velox4"],
];

type Corner = Pick<
  FloatingImage,
  "top" | "left" | "right" | "bottom" | "width" | "zIndex" | "parallax"
>;

// 4 ugla, isti raspored za svaki projekat (samo se menja slika).
// Širine su ~2x u odnosu na prethodnu verziju (koja je imala 2 slike,
// najviše 320px).
const CORNERS: Corner[] = [
  { top: "8%", left: "6%", width: 620, zIndex: 3, parallax: 0.3 },
  { top: "10%", right: "8%", width: 460, zIndex: 2, parallax: 0.5 },
  { bottom: "10%", left: "16%", width: 520, zIndex: 4, parallax: 0.25 },
  { bottom: "12%", right: "14%", width: 400, zIndex: 1, parallax: 0.58 },
];

const IMAGES: FloatingImage[] = PROJECT_IMAGE_SEEDS.flatMap(
  (seeds, projectIndex) =>
    seeds.map((seed, i) => {
      const corner = CORNERS[i];
      const height = Math.round(corner.width / 1.4);
      return {
        src: `https://picsum.photos/seed/${seed}/${corner.width}/${height}`,
        projectIndex,
        ...corner,
      };
    }),
);

const ITEM_HEIGHT = 90;
const DAMPING = 0.1;
const TEXT_FADE_RANGE = ITEM_HEIGHT * 3.2;
const BLUR_RANGE = ITEM_HEIGHT * 3;
const MAX_BLUR = 10;
const MAX_OFFSET = (PROJECTS.length - 1) * ITEM_HEIGHT;

// Koliko "vh" scroll-a stranice odgovara jednom projektu.
const VH_PER_ITEM = 55;

function clamp(v: number, min: number, max: number) {
  return Math.max(min, Math.min(max, v));
}

export default function Projects() {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const targetOffset = useRef(0);
  const currentOffset = useRef(0);
  const rafId = useRef<number | null>(null);
  const [offset, setOffset] = useState(0);
  const [openProject, setOpenProject] = useState<Project | null>(null);

  const animate = useCallback(() => {
    currentOffset.current +=
      (targetOffset.current - currentOffset.current) * DAMPING;
    setOffset(currentOffset.current);
    rafId.current = requestAnimationFrame(animate);
  }, []);

  useEffect(() => {
    rafId.current = requestAnimationFrame(animate);
    return () => {
      if (rafId.current !== null) cancelAnimationFrame(rafId.current);
    };
  }, [animate]);

  // Globalni scroll stranice -> napredak kroz projekte.
  // .projects-track je visok wrapper; .projects je "sticky" unutra pa
  // ostaje zalepljen za ekran dok se prolazi kroz njegovu visinu.
  // Lenis (postavljen na <ReactLenis root>) i dalje pokreće pravi
  // native scroll ispod haube, pa ovaj listener radi bez izmena i
  // automatski dobija Lenis-ovo glatko ubrzanje/usporavanje.
  useEffect(() => {
    const computeAndSet = () => {
      const track = trackRef.current;
      if (!track) return;

      const rect = track.getBoundingClientRect();
      const viewportH = window.innerHeight;
      const scrollableDistance = track.offsetHeight - viewportH;

      if (scrollableDistance <= 0) {
        targetOffset.current = 0;
        return;
      }

      const progress = clamp(-rect.top / scrollableDistance, 0, 1);
      targetOffset.current = progress * MAX_OFFSET;
    };

    computeAndSet();
    window.addEventListener("scroll", computeAndSet, { passive: true });
    window.addEventListener("resize", computeAndSet);

    return () => {
      window.removeEventListener("scroll", computeAndSet);
      window.removeEventListener("resize", computeAndSet);
    };
  }, []);

  // Escape zatvara otvoreni projekat, bez obzira na fokus.
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenProject(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  // Zaključaj scroll stranice dok je otvorena pojedinačna projekat-stranica.
  useEffect(() => {
    document.body.style.overflow = openProject ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [openProject]);

  const activeIndex = clamp(
    Math.round(offset / ITEM_HEIGHT),
    0,
    PROJECTS.length - 1,
  );

  const handleProjectClick = (project: Project) => {
    setOpenProject(project);
  };

  return (
    <div
      className="projects-track"
      ref={trackRef}
      style={{ height: `${PROJECTS.length * VH_PER_ITEM}vh` }}
    >
      <div className="projects">
        <div className="projects__images">
          {IMAGES.filter((img) => img.projectIndex === activeIndex).map(
            (img, i) => {
              const microDelta = offset - activeIndex * ITEM_HEIGHT;
              const translateY = microDelta * img.parallax;

              return (
                <div
                  key={`${activeIndex}-${i}`}
                  className="projects__image projects__image--enter"
                  style={{
                    top: img.top,
                    left: img.left,
                    right: img.right,
                    bottom: img.bottom,
                    width: img.width,
                    zIndex: img.zIndex,
                    transform: `translateY(${translateY}px)`,
                    animationDelay: `${i * 0.08}s`,
                  }}
                >
                  <img src={img.src} alt="" draggable={false} />
                </div>
              );
            },
          )}
        </div>

        <div className="projects__list">
          {PROJECTS.map((project, i) => {
            const delta = i * ITEM_HEIGHT - offset;
            const dist = Math.abs(delta);
            const isActive = i === activeIndex;

            const scale = isActive
              ? 1.22
              : Math.max(0.42, 1 - dist / TEXT_FADE_RANGE);
            const opacity = isActive
              ? 1
              : Math.max(0, 1 - dist / TEXT_FADE_RANGE);
            const blur = isActive
              ? 0
              : Math.min(MAX_BLUR, (dist / BLUR_RANGE) * MAX_BLUR);
            const rotateX = Math.max(
              -70,
              Math.min(70, (delta / ITEM_HEIGHT) * 22),
            );
            const translateZ = -dist * 1.4;

            return (
              <div
                key={i}
                className={`projects__item${isActive ? " projects__item--active" : ""}`}
                style={{
                  transform: `translate3d(0, ${delta}px, ${translateZ}px) rotateX(${rotateX}deg) scale(${scale})`,
                  opacity,
                  filter: `blur(${blur}px)`,
                }}
                onClick={() => handleProjectClick(project)}
              >
                {project.name}
              </div>
            );
          })}
        </div>

        {openProject && (
          <div className="projects__page" onClick={() => setOpenProject(null)}>
            <button
              className="projects__page-close"
              onClick={() => setOpenProject(null)}
            >
              ✕ ZATVORI
            </button>
            <ScrollReveal
              containerClassName="projects__page-name"
              baseOpacity={0.2}
              baseRotation={0}
              enableBlur={true}
            >
              {openProject.name}
            </ScrollReveal>
            <div className="projects__page-hint">Stranica projekta uskoro</div>
          </div>
        )}
      </div>
    </div>
  );
}
