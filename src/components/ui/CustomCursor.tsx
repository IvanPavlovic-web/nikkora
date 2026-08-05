import { useEffect, useRef, useState } from "react";
import "./CustomCursor.css";

export default function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const [isEnabled, setIsEnabled] = useState(false);

  useEffect(() => {
    const isCoarse = window.matchMedia("(pointer: coarse)").matches;
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    setIsEnabled(!isCoarse && !prefersReducedMotion);
  }, []);

  useEffect(() => {
    if (!isEnabled) return;

    const cursor = cursorRef.current;
    if (!cursor) return;

    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let currentX = mouseX;
    let currentY = mouseY;
    let rafId: number;

    const onMove = (event: MouseEvent) => {
      mouseX = event.clientX;
      mouseY = event.clientY;
    };

    const tick = () => {
      currentX += (mouseX - currentX) * 0.15;
      currentY += (mouseY - currentY) * 0.15;
      cursor.style.transform = `translate3d(${currentX}px, ${currentY}px, 0)`;
      rafId = requestAnimationFrame(tick);
    };

    const onOver = (event: MouseEvent) => {
      const target = event.target as HTMLElement;
      const exploreElement = target.closest("[data-cursor-explore]");

      if (exploreElement) {
        cursor.textContent = "Explore";
        cursor.className = "custom-cursor explore";
        return;
      }

      cursor.textContent = "";

      const interactiveElement = target.closest(
        'a, button, [role="button"], input, select, textarea, [data-cursor-interactive]',
      );

      cursor.className = interactiveElement
        ? "custom-cursor hover"
        : "custom-cursor";
    };

    cursor.style.transform = `translate3d(${currentX}px, ${currentY}px, 0)`;

    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("mouseover", onOver, { passive: true });
    rafId = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseover", onOver);
      cancelAnimationFrame(rafId);
    };
  }, [isEnabled]);

  if (!isEnabled) return null;

  return (
    <>
      <style>{`
        * {
          cursor: none !important;
        }
        input, textarea, [contenteditable="true"] {
          cursor: text !important;
        }
      `}</style>
      <div ref={cursorRef} className="custom-cursor" aria-hidden="true" />
    </>
  );
}
