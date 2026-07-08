# Nova Portfolio

An award-winning, immersive portfolio landing page for a multidisciplinary creative professional. Built with Next.js, featuring cinematic animations, 3D effects, and a premium dark aesthetic.

## Features

- **Immersive Hero** — Full-screen layout with Three.js floating shapes, morphing text animation, and mouse-parallax effects
- **Story-Driven About** — Philosophy cards, creative interests timeline, and personal manifesto
- **Magazine-Style Projects** — Horizontal scrolling gallery with category filtering and hover reveals
- **Skill Constellation** — Interactive floating technology bubbles with connected nodes
- **Experience Timeline** — Expandable cards with GSAP scroll-triggered animations
- **Testimonials** — Glassmorphic praise cards with gradient avatars
- **Creative Extras** — Custom cursor, scroll progress, particle background, noise overlay, Lenis smooth scroll

## Tech Stack

- React 19 + Next.js 15
- TypeScript
- Tailwind CSS
- Framer Motion
- GSAP + ScrollTrigger
- Three.js / React Three Fiber
- Lenis (smooth scrolling)

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Customization

Edit content in `src/data/`:

- `site.ts` — Name, tagline, philosophy, fun facts
- `projects.ts` — Project showcase and case studies
- `skills.ts` — Technical stack and constellation
- `experience.ts` — Career timeline
- `testimonials.ts` — Client praise

## Color Palette

| Token | Value |
|-------|-------|
| Background | `#0A0A0A` |
| Surface | `#151515` |
| Electric Blue | `#4F46E5` |
| Neon Purple | `#A855F7` |
| Cyan | `#06B6D4` |
| Muted Text | `#B3B3B3` |

## Build

```bash
npm run build
npm start
```
