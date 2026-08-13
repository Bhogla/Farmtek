# Farmtek Solar — Build Brief

This is the working brief for building the Farmtek Solar website in Claude Code.
Read this fully before writing any component. Everything you need — content,
tokens, logo, design reference — is already in this repo.

---

## What this is

A marketing website for **Farmtek Solar Pvt Ltd**, a Dehradun-based solar
**manufacturer** focused on **commercial & industrial (C&I)** projects. Farmtek
makes the hardware behind large solar plants: mounting structures, ACDB/DCDB
distribution boards, and lighting.

Farmtek is part of the same family as **Dev Bhoomi** — this site deliberately
uses the **same tech stack and architecture** as the Dev Bhoomi site so the two
feel related. It borrows the editorial **layout language** of the Hyer Aviation
design reference (huge display type, oscillating light/dark bands, full-pill
buttons, one hard-edged featured card) but in **Farmtek's own colors and words**.

Do **not** copy Hyer's or Dev Bhoomi's actual text. All copy is original and
lives in `content/` and `src/data/`.

---

## Tech stack (fixed — matches the parent company)

- React 19 + TypeScript
- Vite
- Tailwind CSS v4 (CSS-first config via `@tailwindcss/vite`, tokens in `src/styles/tokens.css`)
- react-router (multi-page)
- motion (Framer Motion) for scroll reveals + subtle animation
- lucide-react for icons
- clsx + tailwind-merge for class composition

Content lives as typed data in `src/data/*.ts`, kept separate from components —
same pattern as the parent site.

---

## Design system

Colors are already defined in `src/styles/tokens.css`. Use the token names,
never raw hex:

- `farmtek-red` (#E4211B) — CTAs, links, the ONE featured card per page. Primary action color.
- `farmtek-red-deep` — hover/pressed red.
- `peach` (#FBEBE2) — warm page canvas (the main background).
- `peach-soft` (#F6D8C7) — soft peach fills, stat blocks.
- `surface-raised` (#FFF8F4) — cards on the canvas.
- `ink` (#241611) — primary text AND dark-band backgrounds.
- `ink-2` — lifted dark panels.
- `ink-muted` — secondary text.
- `sun` (#F5B301) — single-use accent, ONLY on dark bands (eyebrows, stat numbers). Never a second red.
- `panel-blue` — logo blue, sparingly, for a small detail only.

**Discipline (from the Hyer reference):**
- One accent per view. Red carries action; peach carries surface; sun appears once on dark bands. Don't turn it into a rainbow.
- No drop shadows. Separate surfaces by color shift (peach → red → dark ink), not shadow.
- Full-pill buttons (`rounded-full`). The one featured card is hard-edged (`rounded-none`) to contrast.
- End hero headlines with a period.

**Type:**
- Display face `--font-display` (Outfit) for headlines — weight 700–800, tight tracking (`-0.02em`), line-height ~1.
- Body `--font-sans` (Inter) at 18px, line-height 1.61.
- Hero wordmark is huge: `clamp(64px, 13vw, 150px)`.
- Section headings: `clamp(32px, 4.5vw, 52px)`.
- If the client licenses HelveticaNowDisplay (the reference's real face), swap `--font-display`.

**Rhythm:** sections alternate peach canvas ↔ dark ink bands. 80px section gaps.
Max width 1200px. See `design-reference/DESIGN.md` for the full Hyer spec and
`design-reference/tokens.json` for the original token values (reference only —
our live tokens are in `src/styles/tokens.css`).

---

## Logo

`public/assets/logo/farmtek-logo.png` (1860×978, transparent). Use it in the
nav (small) and optionally near the hero. The wordmark "FARMTEK®" may also be
set in type at large scale where the logo image would be too heavy.

---

## Pages & content mapping

Multi-page, via `src/routes.tsx`. Each page's copy is already written — full
prose in `content/NN-*.md`, and structured/typed where useful in `src/data/`.
Read the `content/` file for each page as the source of truth for wording.

| Route | Page component | Content source |
|-------|---------------|----------------|
| `/` | `pages/Home.tsx` | `content/01-home.md` + `src/data/home.ts` |
| `/about` | `pages/About.tsx` | `content/02-about.md` + `src/data/company.ts` |
| `/products` | `pages/Products.tsx` | `content/03-products.md` + `src/data/products.ts` |
| `/products/:slug` | `pages/ProductDetail.tsx` | `src/data/products.ts` (by slug) |
| `/projects` | `pages/Projects.tsx` | `content/04-ci-projects.md` |
| `/manufacturing` | `pages/Manufacturing.tsx` | `content/05-manufacturing.md` |
| `/contact` | `pages/Contact.tsx` | `content/06-contact.md` + `src/data/company.ts` |
| `*` | `pages/NotFound.tsx` | — |

Confirmed company facts (directors, CIN, address, phones, email) live in
`src/data/company.ts` — pull from there, never hardcode.

---

## The hero object (important)

The hero has a floating visual object. The client will supply a **3D render or a
short looping video later**. For now:

- Build a placeholder that reserves the exact space and uses the `.hero-float`
  animation class (already in tokens.css).
- Make it trivially swappable: a single component `components/HeroObject.tsx`
  that currently renders the placeholder box, later renders `<video>` or `<img>`.
- The parent site uses `public/assets/hero.MP4` — follow that convention when the
  real asset arrives (drop it in `public/assets/`).

---

## Components to build

Mirror the parent architecture:

- `layouts/RootLayout.tsx` — wraps every page; renders `<TopBar />`, `<Outlet />`, `<Footer />`, and floating call/WhatsApp buttons.
- `components/TopBar.tsx` — sticky nav: logo left, links center, "Get in touch" red pill right. Mobile hamburger.
- `components/Footer.tsx` — dark ink band: big FARMTEK® wordmark, Explore + Contact columns, legal line with CIN.
- `components/HeroObject.tsx` — the swappable hero visual (see above).
- `components/sections/*` — one section component per home block (Hero, Positioning, Teasers, ClosingCta).
- `components/ui/Section.tsx` — wrapper that applies the max-width + section gap, with a `tone="light" | "dark"` prop for the band alternation.
- `components/ui/Reveal.tsx` — motion wrapper for scroll-in reveals (respect `prefers-reduced-motion`).
- Floating `CallFloat` / `WhatsAppFloat` — optional, matches parent; use the phone numbers from `company.ts`.

---

## Build order

1. Scaffold verify: `npm install`, then `npm run dev` — confirm Vite boots.
2. `RootLayout` + `TopBar` + `Footer` so every page has chrome.
3. `Home` with its sections (this owns the first impression).
4. `HeroObject` placeholder.
5. About, Products (+ ProductDetail), Projects, Manufacturing, Contact.
6. NotFound.
7. Polish: reveals, focus states, mobile nav, responsive down to 360px.

## Quality floor

- Responsive to mobile (360px up). Test the nav collapse.
- Visible keyboard focus (already styled in tokens.css).
- `prefers-reduced-motion` respected (float + reveals disabled).
- Semantic HTML, alt text on the logo, labelled form fields.
- The contact form is non-functional until wired — on submit, show a clear
  message; leave a `// [PLACEHOLDER] wire to email/backend` note. Confirm the
  delivery target with the client before launch.

## Placeholders the client still owes

Search the repo for `[PLACEHOLDER]`. Main gaps: product specs (materials,
ratings, certifications), facility/capacity details, form delivery target,
business hours, optional map embed. Leave these clearly marked; don't invent
technical specifications.
