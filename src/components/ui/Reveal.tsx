import { motion, useReducedMotion, type Variants } from "framer-motion";
import type { ReactNode } from "react";
import "./Reveal.css";

interface RevealProps {
  children: ReactNode;
  delay?: number;
  y?: number;
  blur?: number;
  className?: string;
  as?: "div" | "span";
  once?: boolean;
}

/**
 * Scroll-triggered reveal: fades and slides content into place when it
 * enters the viewport. Centralized so every section animates consistently.
 */
export default function Reveal({
  children,
  delay = 0,
  y = 28,
  blur = 8,
  className = "",
  once = true,
}: RevealProps) {
  const shouldReduceMotion = useReducedMotion();

  const variants: Variants = {
    hidden: {
      opacity: 0,
      y: shouldReduceMotion ? 0 : y,
      filter: shouldReduceMotion ? "blur(0px)" : `blur(${blur}px)`,
    },
    visible: {
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      transition: {
        duration: 0.9,
        delay,
        ease: [0.16, 1, 0.3, 1],
      },
    },
  };

  return (
    <motion.div
      className={className}
      variants={variants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once, amount: 0.2 }}
    >
      {children}
    </motion.div>
  );
}
