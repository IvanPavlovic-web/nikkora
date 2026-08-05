import { useId, type CSSProperties, type ReactNode } from "react";
import "./LiquidGlassCard.css";

type Intensity = "none" | "xs" | "sm" | "md" | "lg" | "xl" | "2xl";

interface LiquidGlassCardProps {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
  blurIntensity?: "sm" | "md" | "lg" | "xl";
  glowIntensity?: Intensity;
  shadowIntensity?: Intensity;
  borderRadius?: string;
}

const BLUR_MAP: Record<string, number> = { sm: 6, md: 12, lg: 18, xl: 26 };

const GLOW_MAP: Record<Intensity, string> = {
  none: "none",
  xs: "0 0 12px rgba(255,255,255,0.10)",
  sm: "0 0 20px rgba(255,255,255,0.14)",
  md: "0 0 32px rgba(255,255,255,0.18)",
  lg: "0 0 48px rgba(255,255,255,0.22)",
  xl: "0 0 64px rgba(255,255,255,0.26)",
  "2xl": "0 0 96px rgba(255,255,255,0.30)",
};

const SHADOW_MAP: Record<Intensity, string> = {
  none: "none",
  xs: "0 1px 2px rgba(0,0,0,0.04)",
  sm: "0 4px 12px rgba(0,0,0,0.06)",
  md: "0 8px 24px rgba(0,0,0,0.08)",
  lg: "0 16px 40px rgba(0,0,0,0.10)",
  xl: "0 24px 56px rgba(0,0,0,0.12)",
  "2xl": "0 32px 72px rgba(0,0,0,0.14)",
};

export default function LiquidGlassCard({
  children,
  className = "",
  style,
  blurIntensity = "md",
  glowIntensity = "sm",
  shadowIntensity = "md",
  borderRadius = "1rem",
}: LiquidGlassCardProps) {
  // jedinstven filter ID po instanci — bez ovoga sve kartice na strani
  // dele isti <filter>, što je čest bug u kopiranim glass komponentama
  const filterId = `glass-distort-${useId().replace(/:/g, "")}`;
  const blurPx = BLUR_MAP[blurIntensity] ?? 12;

  return (
    <div
      className={`lg-card ${className}`.trim()}
      style={{
        borderRadius,
        boxShadow: [SHADOW_MAP[shadowIntensity], GLOW_MAP[glowIntensity]]
          .filter((v) => v !== "none")
          .join(", "),
        ...style,
      }}
    >
      {/* SVG distortion filter — daje "liquid" talasasti refrakcioni efekat */}
      <svg className="lg-card-filter-defs" aria-hidden="true">
        <filter id={filterId}>
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.01 0.012"
            numOctaves="2"
            seed="7"
            result="noise"
          />
          <feGaussianBlur in="noise" stdDeviation="3" result="softNoise" />
          <feDisplacementMap
            in="SourceGraphic"
            in2="softNoise"
            scale="16"
            xChannelSelector="R"
            yChannelSelector="G"
          />
        </filter>
      </svg>

      <div
        className="lg-card-backdrop"
        style={{
          borderRadius,
          backdropFilter: `url(#${filterId}) blur(${blurPx}px) saturate(150%)`,
          WebkitBackdropFilter: `blur(${blurPx}px) saturate(150%)`, // Safari ignoriše url(), fallback na čist blur
        }}
      />
      <div className="lg-card-sheen" style={{ borderRadius }} />
      <div className="lg-card-border" style={{ borderRadius }} />
      <div className="lg-card-content">{children}</div>
    </div>
  );
}
