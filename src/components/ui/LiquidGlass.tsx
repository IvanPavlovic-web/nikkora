import type { ReactNode } from "react";
import "./LiquidGlass.css";

interface LiquidGlassProps {
  children: ReactNode;
  className?: string;
  intensity?: "sm" | "md" | "lg";
  borderRadius?: string;
  /** Suptilnija verzija — manje stakla, više strukture */
  subtle?: boolean;
}

export default function LiquidGlass({
  children,
  className = "",
  intensity = "md",
  borderRadius = "1rem",
  subtle = false,
}: LiquidGlassProps) {
  return (
    <div
      className={[
        "liquid-glass",
        `liquid-glass--${intensity}`,
        subtle && "liquid-glass--subtle",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      style={{ borderRadius }}
    >
      {children}
    </div>
  );
}
