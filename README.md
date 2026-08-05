# Nikkora — Digital Agency Portfolio

A premium, Awwwards-grade portfolio website scaffold for Nikkora, a digital
agency. Built with React, TypeScript, Vite, Tailwind CSS, Framer Motion,
GSAP and Lenis smooth scroll.

This is a **structure-only** build: every section uses placeholder copy,
imagery and project entries so you can drop in your real content without
fighting the design.

## Quick start

```bash
npm install
npm run dev
```

Open the printed local URL (defaults to `http://localhost:5173`).

Build for production:

```bash
npm run build
npm run preview
```

## Stack

- **React 18 + TypeScript + Vite** — app shell and tooling
- **Tailwind CSS** — design tokens (colors, type scale, spacing) in `tailwind.config.js`
- **Framer Motion** — scroll reveals, accordion/carousel transitions, preloader
- **GSAP + ScrollTrigger** — pinned horizontal-scroll filmstrip in Featured Projects
- **Lenis** — buttery smooth scrolling, respects `prefers-reduced-motion`
- **react-icons** — Feather icon set throughout

## Folder structure

```
src/
  components/
    layout/      Header, Footer
    sections/    Hero, About, Services, FeaturedProjects, Process,
                 WhyChooseUs, Technologies, Testimonials, FAQ, Contact
    ui/          Reusable primitives: Reveal, MagneticButton, SectionHeading,
                 PlaceholderMedia, CustomCursor, Preloader
  hooks/         useSmoothScroll (Lenis setup)
  styles/        index.css (Tailwind layers + custom cursor/noise/utility CSS)
  App.tsx        Section assembly
  main.tsx       React entry point
```

## Design tokens

Defined in `tailwind.config.js`:

- `ink` (#0A0A0B) — primary dark background
- `paper` (#F4F3EF) — primary light / text-on-dark color
- `bronze` (#C8A463) — single accent color, used sparingly
- `mist` (#8C8C92) — muted secondary text
- Fonts: **Inter** (all text), **JetBrains Mono** (labels/eyebrows)

## Customizing content

Every section component contains a small, clearly-named array or block of
placeholder copy at the top of the file (e.g. `SERVICES`, `PROJECTS`,
`STEPS`, `FAQS`, `TESTIMONIALS`). Edit those directly — the layout,
animation and responsiveness are already wired up.

Placeholder imagery uses the `PlaceholderMedia` component
(`src/components/ui/PlaceholderMedia.tsx`). Swap it for an `<img>` /
`<picture>` once you have real assets — it accepts the same `className`
and `ratio` props for easy drop-in replacement.

## Accessibility & performance notes

- Respects `prefers-reduced-motion` (cursor, Lenis, preloader, Reveal all degrade gracefully)
- Visible focus states on all interactive elements
- Semantic headings and landmark elements (`header`, `main`, `footer`, `nav`)
- Custom cursor automatically disables on touch/coarse-pointer devices
- GSAP horizontal scroll only activates on desktop viewports
