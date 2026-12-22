# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev      # local dev server
npm run build    # production build (runs type-check)
npm run lint     # ESLint (must pass before commit)
```

No test suite — UI-only portfolio. CI (`.github/workflows/ci.yml`) runs lint and build. Node 24 (`.nvmrc`, `engines`). Decisions: `DECISIONS.md`.

## Stack

Next.js 16 · App Router · React 19 · Tailwind v4 (preflight only) · TypeScript strict · lucide-react (UI icons); GitHub and LinkedIn glyphs inline in `ContactLink`

## Architecture

Routes: `/` (Work · Experience · Contact anchors), `/projects/mrt-station-dashboard` (MRT Station Dashboard case study, independent project), `/projects/mrt3d-sim` (MRT3D Sim, independent project). Everything is a server component except `ThemeToggle`.

**SEO** — domain and identity live only in `src/lib/site.ts`; MRT3D Sim facts live only in `src/data/mrt3dSim.ts` (table row, page, metadata, JSON-LD, `/llms.txt`). Page-level `openGraph` replaces the root one, so spread `BASE_OPEN_GRAPH`. JSON-LD via `JsonLd` in server components only. Entity `@id`s are stable; do not rename them. Details: README → SEO & structured data.

**Design** — "The Printed Timetable": see `DESIGN.md` (authoritative) and `PRODUCT.md` (product truth). Short version:
- Tokens in `src/styles/tokens.css` (`--paper`, `--tint`, `--ink`, `--ink-2`, `--ink-3`, `--hairline`, `--rule`, `--signal`); day edition is `:root`, night edition is `:root.dark`. No hex values in components.
- Component classes in `src/styles/timetable.css` (`.tt` ruled tables, `.section-head`, `.dl-grid`, `.route`, `.case-*`, `.notice`, `.link`). Hover/focus states are CSS, never `onMouseEnter`.
- Case studies use `CaseStudy`, `CaseSection`, `RouteDiagram` from `src/components/CaseStudy.tsx`.
- Do not reintroduce: cards, pills/badges, status LEDs or pulsing dots, count-up stats, skill percentage bars, eyebrow/kicker labels, section numbers, gradients, glow, shadows, radius above 2px, entrance or scroll animation, uppercase tracked mono labels. Geist Mono only for periods and figures.
- Signal red marks only "current" (current role) and focus.

**Truth** — MRT3D Sim and MRT Station Dashboard are independent projects; both keep their not-official PT MRT Jakarta disclaimers. The owner's PT MRT Jakarta contract role is separate. Facts come from the public repos; never invent metrics.

## Conventions

- Commit format: `feat(scope):`, `fix(scope):`, `chore:` — subject ≤72 chars
