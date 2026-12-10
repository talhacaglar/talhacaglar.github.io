# talhacaglar.github.io

Personal portfolio. Next.js 16 (App Router) + Tailwind v4, built as a static
export.

Live at **https://talhacaglar.github.io/**

The public repository contains the source and deploys its static export through
GitHub Actions. The Pages artifact contains only the generated `out/` directory.

## Develop

```bash
npm install
npm run dev          # http://localhost:3000
```

## Design system

V4 Modular Bento: a 12-column architectural bento layout on a mineral stone
canvas, pairing crisp white modular tiles with matte dark showcase tiles and a
sticky plain top bar.

- Palette: four colours, `#2c3e50` (ink, dark tiles), `#34495e` (body, dark
  wells, accent), `#bdc3c7` (borders, body text on dark) and `#ecf0f1` (canvas,
  text on dark), plus white tiles. Two derived greys keep small text legible:
  `#5b6b7a` (muted on light) and `#a9b4bb` (muted on dark). There is no hue
  accent; hover and focus read through the navy tones, borders and underlines
- Typography: Bricolage Grotesque for display and card titles, DM Sans for body
  copy and UI, and IBM Plex Mono (400 and 500) for dates, stacks and statuses. All three load through `next/font/google` with `latin` and
  `latin-ext` subsets
- Motion is limited to the hero rising once on load and small hover transitions,
  gated by `prefers-reduced-motion`
- Layout: 12-column CSS Grid (`max-width: 1280px`). Home page order is Hero
  Bento (8-col intro + 4-col status and current learning focus), Projects Bento,
  4-column horizontal Experience track, 6/6 Learning bento, 5-column Certificate
  wall, and a full-width dark Contact anchor. `/projects/` uses the same V4
  system for Selected, hairline-divided rows in a white tile for More, and a
  Contributions tile
- Bento layout config (column spans and light/dark/horizontal variants) lives in
  `src/components/Projects.tsx`, keyed by `project.id`, with a 4-column light
  fallback for future additions. Both primary showcases (`akilli-ekstre` and
  `burun-3d`) use equal 7-column dark tiles
- Every project has a 16:9 image in `public/projects/*.webp`, 1600×900. Real
  screenshots are preferred (lugat, archsweep and RV32I were captured from the
  running software). When that is impossible the image is drawn and labelled
  through `visual` in `src/data/projects.ts`: `"concept"` for a private
  project's unshipped UI (Akıllı Ekstre, Short Video Automation, sources in
  `design-lab/prototypes/`), `"illustration"` for published software drawn from
  its README (sources in `design-lab/illustrations/`). Labelled images show a
  badge on the card and a note under the image on the project page
- Every project has its own page at `/projects/<id>/`
  (`src/app/projects/[id]/page.tsx`, built from `allProjects` with
  `generateStaticParams` and `dynamicParams = false`). Cards and rows link
  there, the whole card is clickable, and the GitHub and AUR buttons live only
  on the project page
- `src/data/learning.ts` tracks the current learning focus and planned courses.
  Completed Claude Academy courses use the dates and verification links in
  `src/data/certifications.ts`
- Copy stays short, plain and factual
- Open Graph image, sitemap and structured data ship with the export

Personal facts and work records live in `src/data/`. Keep them factual, in step
with the current CV, and do not add decorative or invented claims.

The CV source is `print/cv-ai.html`; `scripts/build-print.sh` renders it to
`public/resume/`. The portfolio PDFs in `public/portfolio/` still describe the
earlier positioning and are not linked from the site.

## Verify before deploying

```bash
npm run lint
npm run build
npx serve@latest out -p 4321
```

Check 320 / 390 / 768 / 1440 widths: no horizontal overflow, Turkish glyphs
(`Ç ğ ı ş İ`) render correctly, every project, course and certificate link
resolves, both CVs download, and reduced motion leaves all content visible.

In restricted sandboxes Turbopack may be unable to bind its internal CSS worker
port. That is an environment limitation; use `next build --webpack` for the
equivalent production verification there.

## Deploy

```bash
./scripts/deploy.sh -n   # lint + build without pushing
./scripts/deploy.sh      # verify, then push main to trigger Pages
```

Deployment is an explicit operation. The script refuses to deploy a dirty tree;
the workflow performs the production build and publishes `out/` as a Pages
artifact without rewriting Git history.

## Gotchas

- Never add an unlayered rule to `globals.css`. Tailwind v4 utilities live in
  `@layer utilities`, so unlayered rules silently outrank them.
- All fonts need `latin-ext`, or Turkish characters fall back to a system face.
- The project stays compatible with `output: "export"`; do not introduce server
  actions, cookies, runtime route handlers or the default image optimizer.
