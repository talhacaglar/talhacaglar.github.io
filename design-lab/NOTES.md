# Design Lab Notes — Talha Çağlar Portfolio

Four layout directions for the home page (`src/app/page.tsx`), built as self-contained HTML mockups inside `design-lab/` using only real copy and data from `src/data/*.ts`.

All four directions preserve static export compatibility (`output: "export"`), keep motion subtle and gated by `prefers-reduced-motion`, load `latin-ext` subsets so Turkish glyphs (`Ç ğ ı ş İ`) render in the primary typefaces, and keep CSS cleanly separable into Tailwind v4 `@layer base` / `@layer components` rules (avoiding unlayered rules that override utilities).

---

## V1 — Split Dossier (`design-lab/v1-split-dossier.html`)

### Palette
- Ground: `#000000`
- Surface: `#0b0b0b` (`#111111` hover)
- Borders: `#1f1f1f` (hairline), `#333333` (strong)
- Text: `#fafafa` (ink), `#e5e5e5` (body), `#9e9e9e` (muted), `#7a7a7a` (faint)
- Accent (state, active section bar, LLM box, email underline): `#5b93ff` (`#93b9ff` text tint, `rgba(91,147,255,0.12)` wash)

### Type
- UI & Headings: `Geist` (400, 500, 600; `latin-ext`)
- Dates, stacks, state tags, SVG diagrams: `Geist Mono` (400, 500; `latin-ext`)

### Grid & Layout Skeleton
- **Desktop (`>= 1040px`)**: Full-height 2-column split (`356px` sticky left rail + `minmax(0, 1fr)` scrolling stream, max-width `1400px`). No top navbar or boxed vertical frame.
  - Left rail holds name, bio, direct EN/TR CV buttons, active-tracked anchor nav (`IntersectionObserver`), availability note, and social links.
  - Right stream leads with **Projects** in three deliberate visual scales: full-width split cards for private system diagrams (`Akıllı Ekstre`, `Short Video Automation`), 2-column showcase cards for visual AI projects (`3D Nose Simulation`, `MCP Chat for Gemini`), and 2-column + full-width closing card for the 5 desktop/Linux utilities so no orphan slot exists.
  - **Experience** uses a `168px` monospace date gutter beside details.
  - **Learning** separates active/planned cards (2-col) from completed Claude Academy rows.
  - **Certificates** collapse from 10 full cards into a compact thumbnail ledger (`92px` preview + title/issuer + date/verify).
- **Mobile (`< 1040px`)**: Rail becomes a static top intro header; a sticky horizontal anchor strip pins below it; cards and ledger rows collapse to single column.

### Mapping Back to Next.js Components
- `src/app/layout.tsx`: Keep existing `Geist` and `Geist_Mono` setup unchanged; no new fonts required.
- `src/components/Nav.tsx` & `src/components/CvMenu.tsx`: Replace sticky top bar with a new `IdentityRail.tsx` (small `"use client"` hook for `IntersectionObserver` active anchor state) + mobile sticky anchor bar; replace `CvMenu` dropdown with two direct download links (`CV · English`, `CV · Turkish`).
- `src/components/Section.tsx`: Simplify from 12-column row split (`col-span-3` / `col-span-9`) to full-width stream section with bottom-ruled header row.
- `src/components/Projects.tsx` & `src/components/Sketches.tsx`: Split `featuredProjects` rendering by layout tier (e.g. `project.sketch` renders `SplitFeatureCard`; AI visual cards render 2-col; Linux utilities render grouped grid with wide closing card for odd counts). Existing `Sketches.tsx` drops right in.
- `src/components/Certificates.tsx`: Convert `CertificateGrid` from 2-col card grid to `CertificateLedger` (`92px` `next/image` thumbnail + inline metadata + verify/PDF links).
- `src/app/page.tsx`: Reorder sections to `Projects -> Experience -> Learning -> Certificates -> Contact` inside a `.shell` grid wrapper; keep `Footer` compact inside the stream column.

---

## V2 — Technical Paper Monograph (`design-lab/v2-paper-monograph.html`)

### Palette
- Paper ground: `#f6f8fa`
- Sheet surface: `#ffffff`
- Recessed plate mount: `#eaedf2`
- Rules: `#d5dce4` (hairline), `#11151c` (structural heavy ink rule)
- Text: `#11151c` (ink), `#2c3542` (body), `#5a6575` (muted)
- Accent (drafting cobalt): `#1447c6` (`#0e3494` hover, `#e8effd` wash)

### Type
- Display name & section headings: `IBM Plex Serif` (400, 500; `latin-ext`)
- Body & UI: `IBM Plex Sans` (400, 500, 600; `latin-ext`)
- Specs, dates, stacks, schematics: `IBM Plex Mono` (400, 500; `latin-ext`)

### Grid & Layout Skeleton
- **Desktop (`max-width: 1220px`)**: Static double-ruled masthead (`wordmark` / inline nav / `CV · EN` `CV · TR`).
  - **Hero Spread**: Asymmetric 7/4.5 split pairing oversized serif name + intro + actions with a vertically ruled specification colophon (`Location`, `University`, `Degree`, `Focus`, `Direct`).
  - **Projects**: 4 core AI projects arranged as alternating 5/7 and 7/5 editorial plates (dark screenshots recessed inside `#eaedf2` mounts; private projects drawn as light-mode blueprint schematics on subtle technical graph paper). Below a heavy ink rule, the 5 desktop utilities + a 6th "Full project archive (17 projects)" card form a balanced 3×2 shelf.
  - **Experience & Learning**: Side-by-side `1.3fr / 1fr` editorial spread with a center hairline divider.
  - **Certificates**: 5-column archival contact sheet (all 10 certificates visible in two clean horizontal rows).
- **Mobile (`<= 600px`)**: Masthead wraps naturally; hero colophon stacks below intro; plates stack image-above-copy; utility shelf becomes 1-col; certificate sheet becomes 2-col.

### Mapping Back to Next.js Components
- `src/app/layout.tsx`: Swap `Geist` / `Geist_Mono` for `IBM_Plex_Serif`, `IBM_Plex_Sans`, and `IBM_Plex_Mono` from `next/font/google` (all with `subsets: ["latin", "latin-ext"]`). Update viewport `themeColor` to `#f6f8fa`.
- `src/app/globals.css`: Redefine `:root` tokens to the paper/cobalt palette and add `--font-serif` in `@theme inline`.
- `src/components/Nav.tsx`: Convert from sticky `nav-glass` to static double-ruled masthead with direct EN/TR CV links (retiring `CvMenu` or keeping it only on narrow routes).
- `src/components/Projects.tsx` & `src/components/Sketches.tsx`: Add `EditorialPlate` (for the first 4 projects, alternating `is-flipped`) and `UtilityShelf` (3-col grid with the `/projects/` archive tile in slot 6). Update `Sketches.tsx` stroke/fill tokens so diagrams render on light paper with `#1447c6` LLM highlights.
- `src/components/Certificates.tsx`: Update `CertificateGrid` to `grid-cols-2 md:grid-cols-3 lg:grid-cols-5` with tighter framing and typography.
- `src/app/page.tsx`: Place Experience and Learning inside a shared 2-column band wrapper; add the hero `<dl>` colophon populated from `roles` (education) and `site.ts`.

---

## V3 — Expandable Work Index (`design-lab/v3-work-index.html`)

### Palette
- Ground: `#111316` (deep obsidian-slate)
- Surface / Ledger panels: `#171a1f` (`#1d2128` row hover, `#13161a` expanded drawer, `#14171c` table chrome)
- Borders: `#262b33` (hairline), `#39414d` (strong)
- Text: `#f2f4f7` (ink), `#c7cdd6` (body), `#8b94a2` (muted)
- Accent (instrument amber): `#e09f3e` (`#f3c476` soft text tint, `rgba(224,159,62,0.13)` wash)

### Type
- Display, section headers, project names: `Space Grotesk` (400, 500, 600; `latin-ext`)
- Body & descriptions: `Inter` (400, 500; `latin-ext`)
- Columns, stacks, dates, filters, diagrams: `JetBrains Mono` (400, 500; `latin-ext`)

### Grid & Layout Skeleton
- **Desktop (`max-width: 1200px`)**: Compact sticky utility top bar (`3.5rem`).
  - **Hero**: 2-column horizontal band — display name + bio left, compact boxed status & CV card right.
  - **Projects Index**: Native semantic `<details>`/`<summary>` table with 5-track desktop grid (`caret | Project | 1-line Overview | Stack | Source`). Client-side filter controls (`All 9`, `AI & LLM 4`, `Linux & Desktop 5`) + `Expand all / Collapse all` toggle. `Akıllı Ekstre` opens by default to signal interactivity; opening any row reveals a 2-column drawer with its 16:9 screenshot or schematic, full description, stack pills, and GitHub/AUR links.
  - **Experience & Learning**: Equal 2-column framed ledger panels side by side.
  - **Certificates Archive**: Compact `<details>` rows (date, title, issuer, preview) with inline certificate image drawers and an `Expand previews` batch toggle; first credential starts open.
- **Mobile (`<= 960px`)**: Column header hides; each `<summary>` collapses to title + access badge on line 1 and wrapping snippet on line 2; drawers stack vertically; Experience/Learning stack vertically.

### Mapping Back to Next.js Components
- `src/app/layout.tsx`: Load `Space_Grotesk`, `Inter`, and `JetBrains_Mono` via `next/font/google` (`latin-ext`), set `themeColor: "#111316"`.
- `src/data/projects.ts`: Add an optional `category: "ai" | "desktop"` field (or derive from order/tags) and optional short `summary` string for collapsed rows.
- `src/components/Projects.tsx`: Build `"use client"` `ProjectIndex` wrapping semantic `<details>` rows with filter state and expand-all toggle; reuses `next/image` and `Sketches.tsx` inside expanded drawers.
- `src/components/Certificates.tsx`: Build `"use client"` `CertificateArchive` using `<details>` rows with inline `next/image` previews and batch toggle.
- `src/components/Section.tsx`: Replace the left-title column pattern with compact `.section-bar` headers and framed `.ledger-panel` wrappers.
- `src/app/page.tsx`: Render `Hero`, `ProjectIndex`, side-by-side `Experience` + `Learning` panels, `CertificateArchive`, and boxed `Contact` panel.

---

## V4 — Modular Bento (`design-lab/v4-modular-bento.html`)

### Palette
- Outer canvas: `#eceeeb` (cool architectural mineral stone)
- Light tiles: `#ffffff` (`#f4f6f3` recessed well, `#d7dcd6` border)
- Dark showcase tiles: `#14171a` (`#1b2024` inner pills, `#272e34` border)
- Text on light: `#14171a` (ink), `#343d38` (body), `#5d6862` (muted)
- Text on dark: `#f4f6f5` (ink), `#c3ccc7` (body), `#8a9690` (muted)
- Accent: `#0d7a5f` on light (`#e6f3ef` wash), `#3cc49f` on dark (`rgba(60,196,159,0.14)` wash)

### Type
- Display & card titles: `Bricolage Grotesque` (500, 600; `latin-ext`)
- Body & UI copy: `DM Sans` (400, 500; `latin-ext`)
- Metadata, stacks, dates, schematics: `IBM Plex Mono` (400, 500; `latin-ext`)

### Grid & Layout Skeleton
- **Desktop (`max-width: 1280px`, 12-column CSS Grid)**: Sticky floating pill bar (`border-radius: 14px`) at top.
  - **Hero Bento**: 8-col white statement card + 4-col right stack combining a dark status/location card and a teal-accented Current Focus learning card.
  - **Projects Bento**: Intentional visual weighting via varied column spans — Row 1 (`7 dark + 5 light`: `Akıllı Ekstre`, `3D Nose Simulation`), Row 2 (`5 light + 7 dark`: `MCP Chat for Gemini`, `Short Video Automation`), Row 3 (`4 + 4 + 4`: `Lexis`, `Omarchy Focus`, `Pritingo`), Row 4 (`6 + 6` horizontal cards: `ceviribro`, `Stretch Buddies`), Row 5 (`12` archive footer bar).
  - **Experience**: 4-column horizontal chronological track (`repeat(4, 1fr)`), scanning internships and university left-to-right at a glance.
  - **Learning**: 6/6 split bento (active + planned cards left, unified Completed Claude Academy card right).
  - **Certificates**: 5-column rounded card wall.
  - **Contact**: Full-width matte dark anodized anchor tile (`#14171a`).
- **Tablet / Mobile**: At `<= 1100px`, Experience drops to 2×2 and Certificates to 3-col; at `<= 920px`, all 12-col bento tiles stack full width; at `<= 600px`, Experience stacks 1-col and Certificates drop to 2-col.

### Mapping Back to Next.js Components
- `src/app/layout.tsx`: Load `Bricolage_Grotesque`, `DM_Sans`, and `IBM_Plex_Mono` via `next/font/google` (`latin-ext`), set `themeColor: "#eceeeb"`.
- `src/app/globals.css`: Define light/dark tile tokens and bento surface classes under `@layer components` (no unlayered rules).
- `src/components/Nav.tsx`: Render floating `.pill-bar` header with `favicon.svg` mark, pill nav links, and direct EN/TR CV pills.
- `src/components/Projects.tsx`: Map `featuredProjects` with a lightweight layout config map (`span: 7 | 5 | 4 | 6`, `variant: "dark" | "light" | "horizontal"`) keyed by `project.id`, falling back to `span-4` light cards for any future additions so maintenance stays safe.
- `src/components/Sketches.tsx`: Swap accent variables to `#3cc49f` and tile surface `#14171a` so dark showcase tiles stay cohesive.
- `src/components/Certificates.tsx`: Convert to 5-column rounded `.cert-card` grid.
- `src/app/page.tsx`: Assemble `HeroBento` (reading active course from `courses[0]` in `src/data/learning.ts`), `ProjectBento`, horizontal `ExperienceTrack`, `LearningBento`, `CertificateWall`, and dark `ContactTile`.
