import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { CustomEase } from "gsap/CustomEase";
import { SplitText } from "gsap/SplitText";
import "./Preloader.css";

gsap.registerPlugin(CustomEase, SplitText);

interface PreloaderProps {
  onComplete: () => void;
}

const SLIDES = [
  {
    src: "/preloader/think-bigger-motivational-poster-business-concept.png",
    label: "UX/UI Design",
  },
  {
    src: "/preloader/niva-public-market-web-design-mockup-laptop.png",
    label: "Web Development",
  },
  {
    src: "/preloader/mobile-ui-design-mockup-different-lighting-conditions.png",
    label: "Marketing",
  },
  {
    src: "/preloader/job-search-mobile-app-ui-mockup-isometric-layout.png",
    label: "Branding",
  },
];

/**
 * Cinematic preloader: progress bar fills, 9:16 mockup images reveal one
 * by one via clip-path with a caption underneath each, then the brand
 * name + short description animate in below. Everything then wipes away,
 * onComplete() fires, and the preloader unmounts itself. Skips instantly
 * if the user prefers reduced motion.
 */
export default function Preloader({ onComplete }: PreloaderProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (prefersReduced) {
      onCompleteRef.current();
      setVisible(false);
      return;
    }

    if (!CustomEase.get("hop")) {
      CustomEase.create("hop", "0.9, 0, 0.1, 1");
    }

    const ctx = gsap.context(() => {
      const splitBrand = SplitText.create(".preloader-brand a", {
        type: "chars",
        charsClass: "char",
        mask: "chars",
      });
      const splitCopy = SplitText.create(".preloader-copy p", {
        type: "lines",
        linesClass: "line",
        mask: "lines",
      });

      const chars = splitBrand.chars;
      const lines = splitCopy.lines;

      chars.forEach((char, index) => {
        gsap.set(char, { yPercent: index % 2 === 0 ? -100 : 100 });
      });
      gsap.set(lines, { yPercent: 100 });

      const images = gsap.utils.toArray<HTMLElement>(".preloader-images .img");
      const imagesInner = gsap.utils.toArray<HTMLElement>(
        ".preloader-images .img img",
      );
      const captions = gsap.utils.toArray<HTMLElement>(
        ".preloader-images .img-caption",
      );
      gsap.set(captions, { yPercent: 100 });

      const tl = gsap.timeline({
        delay: 0.2,
        onComplete: () => {
          onCompleteRef.current();
          setVisible(false);
        },
      });

      tl.to(".progress-bar", {
        scaleX: 1,
        duration: 3,
        ease: "power3.inOut",
      })
        .set(".progress-bar", { transformOrigin: "right" })
        .to(".progress-bar", {
          scaleX: 0,
          duration: 0.8,
          ease: "power3.in",
        })
        .addLabel("reveal", "-=3.2");

      images.forEach((img, index) => {
        tl.to(
          img,
          {
            clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
            duration: 1.4,
            ease: "hop",
          },
          `reveal+=${index * 0.22}`,
        );
      });

      imagesInner.forEach((imgInner, index) => {
        tl.to(
          imgInner,
          {
            scale: 1,
            duration: 1.7,
            ease: "hop",
          },
          `reveal+=${index * 0.22}`,
        );
      });

      captions.forEach((caption, index) => {
        tl.to(
          caption,
          {
            yPercent: 0,
            duration: 1.2,
            ease: "hop",
          },
          `reveal+=${index * 0.22 + 0.35}`,
        );
      });

      tl.to(
        chars,
        {
          yPercent: 0,
          duration: 1.2,
          ease: "hop",
          stagger: 0.03,
        },
        "reveal+=1.5",
      );

      tl.to(
        lines,
        {
          yPercent: 0,
          duration: 1.4,
          ease: "hop",
          stagger: 0.1,
        },
        "reveal+=2",
      );

      // hold so it's readable
      tl.to({}, { duration: 1.1 });

      // exit
      tl.to(lines, {
        yPercent: -125,
        duration: 1.1,
        ease: "hop",
        stagger: 0.08,
      });

      tl.to(
        chars,
        {
          yPercent: (index) => (index % 2 === 0 ? -100 : 100),
          duration: 0.9,
          ease: "hop",
          stagger: 0.02,
        },
        "<",
      );

      tl.to(
        captions,
        {
          yPercent: 100,
          duration: 0.9,
          ease: "hop",
          stagger: 0.06,
        },
        "<",
      );

      tl.to(
        ".preloader-images .img",
        {
          clipPath: "polygon(0% 0%, 100% 0%, 100% 0%, 0% 0%)",
          duration: 0.9,
          ease: "hop",
          stagger: 0.06,
        },
        "-=0.6",
      );

      tl.to(
        ".preloader",
        {
          clipPath: "polygon(0% 0%, 100% 0%, 100% 0%, 0% 0%)",
          duration: 1.2,
          ease: "hop",
        },
        "-=0.3",
      );
    }, rootRef);

    return () => ctx.revert();
  }, []);

  if (!visible) return null;

  return (
    <div ref={rootRef} className="preloader">
      <div className="progress-bar" />

      <div className="preloader-images">
        {SLIDES.map((slide) => (
          <div className="img-group" key={slide.label}>
            <div className="img">
              <img src={slide.src} alt="" />
            </div>
            <div className="img-caption-mask">
              <span className="img-caption">{slide.label}</span>
            </div>
          </div>
        ))}
      </div>

      <div className="preloader-brand">
        <a href="#">Nikkora Design Agency</a>
      </div>

      <div className="preloader-copy">
        <p>
          Digital experiences engineered for growth — premium websites, brands
          and products built to perform.
        </p>
      </div>
    </div>
  );
}
