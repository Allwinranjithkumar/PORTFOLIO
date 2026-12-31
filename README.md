# Allwin R: portfolio

Next.js (App Router), TypeScript, Tailwind CSS, GSAP, Lenis and Framer Motion.

## Run it

Needs Node.js 20.9 or newer.

```bash
npm install
npm run dev        # http://localhost:3000
```

Before you publish:

```bash
npm run lint
npm run build
npm start          # serves the production build
```

## Publish it on Vercel

Push this folder to a GitHub repository and import it at vercel.com/new. No settings are needed.
The live site is https://allwinr.vercel.app. If the address changes, update `url` in `data/site.ts`
so that the sitemap and share previews use the new one.

## What to edit

| What | Where |
| --- | --- |
| Project screenshots | `public/projects/<slug>.png` |
| Architecture diagrams (optional) | `public/projects/<slug>-architecture.png` |
| GitHub and LinkedIn profiles | `github` and `linkedin` in `data/site.ts` |
| A project's GitHub or live link | `github` and `live` on that project in `data/projects.ts` |
| Timeline dates | `period` in `data/experience.ts` |
| Site colors and the background shapes' colors | `lib/theme.ts` |
| Which projects are on the site | `mainProjects` in `data/projects.ts` |
| Project colors | `theme` on each project in `data/projects.ts` |
| Shapes the dots form at each section | `lib/dotShapes.ts`, placed with `DotStop` |
| Funny project cartoons | `components/ProjectLoop.tsx`, one scene per project |
| Technology logos | SVG files in `public/logos`, matched to names in `data/logos.ts` |
| Case study text | `caseStudy` in `data/projects.ts` |

The site shows five main projects and links to GitHub for the rest. The others keep their text in
`data/projects.ts`, so adding a slug to `mainProjects` brings one back.

Slugs: `codeitanywhere`, `pharmasynk`, `matlab-to-embedded-c`, `team-fusionfleet`, `ai-integrated-lms`,
`mfc-ordering-app`, `asterix-vehicle-electronics`, `abaja-lane-keep-assist`,
`adaptive-matrix-headlight`, `docsync`, `zynq-7000-power-quality-analyzer`,
`multilevel-inverter-research`, `outpass`.

CodeItAnywhere, PharmaSynk and m2c already have screenshots, taken from the code in their
repositories with sample data. The logos are trademarks of their owners.

Images must be PNG. 1600 × 1000 fits the frames well. Files are picked up by name when the site is
built, so there is no code to change. Until a file exists, the site shows a drawn placeholder.

"My Role" is empty for Adaptive Matrix Headlight, DocSync, Zynq-7000 Power Quality Analyzer and
Multilevel Inverter Research. Empty sections are hidden on the live site, and `npm run dev` shows a
reminder in their place.

## Where things are

- `app/`: pages, layout, global styles, share image, sitemap and robots
- `components/`: one file per section or effect
- `data/`: all content
- `components/Background.tsx`: the floating shapes, their positions and sizes
- `components/SectionWheel.tsx`: the rolling list of sections after the front page; a click opens one
- `components/CTA.tsx`: the hanging pass and the email link
- `data/portrait.ts`: the photos the dot portrait changes through
- `components/PageTransition.tsx`: the shape reveal between pages
- `lib/gsap.ts`: GSAP setup and the desktop, mobile and reduced-motion rules
- `lib/theme.ts`: all colors
- `tailwind.config.ts`: font and sizes
