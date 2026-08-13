# Farmtek Solar — Website

Marketing site for Farmtek Solar Pvt Ltd (Dehradun). Same stack as the parent
Dev Bhoomi site: React 19 + TypeScript + Vite + Tailwind v4 + react-router.

## Getting started

```bash
npm install
npm run dev      # start dev server
npm run build    # typecheck + production build
npm run preview  # preview the build
npm run lint     # oxlint
```

## Building with Claude Code

Open this folder in Claude Code and read **CLAUDE.md** first — it's the full
build brief: design system, page-by-page content mapping, component list, and
build order. Then ask Claude Code to build the pages in the order given there.

## Repo layout

```
CLAUDE.md                 ← build brief (read this first)
content/                  ← page copy in markdown (source of truth for wording)
design-reference/         ← Hyer layout reference: DESIGN.md, tokens.json, css
public/assets/logo/       ← Farmtek logo (transparent PNG)
src/
  data/                   ← typed content (company facts, products, home copy)
  styles/tokens.css       ← Farmtek color + type tokens (peach + red)
  routes.tsx              ← page routes
  index.css, main.tsx     ← entry
  pages/ components/ ...   ← to be built per CLAUDE.md
```

## Notes

- All copy is original to Farmtek. The design *structure* references Hyer; the
  words and colors are Farmtek's own.
- The hero object is a placeholder — a render or looping video gets dropped into
  `public/assets/` later and swapped into `components/HeroObject.tsx`.
- Search for `[PLACEHOLDER]` for details the client still needs to supply
  (product specs, certifications, form delivery target).
