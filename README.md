# Adinda Fadhil Patria — Portfolio

Portfolio of Adinda Fadhil Patria (didapatria), designed as a printed timetable of work: ruled tables, Geist, paper-and-ink day and night editions. See `DESIGN.md` and `PRODUCT.md`.

<p>
  <a href="https://didapatria.com">
    <img src="https://img.shields.io/badge/Live-didapatria.com-0a1322?logo=vercel&logoColor=white" alt="Live" />
  </a>
  <img src="https://img.shields.io/badge/version-4.2.0-1d6fe8" />
  <img src="https://img.shields.io/badge/Next.js-16-black?logo=next.js&logoColor=white" />
  <img src="https://img.shields.io/badge/Tailwind-v4-06B6D4?logo=tailwindcss&logoColor=white" />
</p>

**Live:** https://didapatria.com

## Routes

| Route | Content |
|---|---|
| `/` | Masthead, Selected work table, Experience, Tools, Education, Certifications; footer holds contact (`#contact`) |
| `/projects/mrt3d-sim` | MRT3D Sim case study (independent personal project) |
| `/projects/mrt-station-dashboard` | MRT Station Dashboard case study (independent project); `/mrt` redirects here |
| `/projects` | 307 redirect → `/#work` |
| `/sitemap.xml` · `/robots.txt` · `/llms.txt` | Generated from `src/app/sitemap.ts`, `robots.ts`, `llms.txt/route.ts` |

## Tech Stack

- Next.js 16 (App Router)
- Tailwind v4
- TypeScript strict
- lucide-react
- Google Fonts: Geist · Geist Mono
- Vercel

## Setup

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Node 24 (`.nvmrc`).

## Build

```bash
npm run build
npm run lint
```

## Environment

The site builds with no environment variables. The only optional one is listed in `.env.example`:

```bash
cp .env.example .env.local
```

| Variable | Description |
|---|---|
| `GOOGLE_SITE_VERIFICATION` | Optional. Google Search Console HTML-tag token; emits `<meta name="google-site-verification">` when set. Set it in Vercel → Environment Variables for production. |

## Deploy

Push to `main`; Vercel deploys through the GitHub integration. GitHub Actions runs lint and build on every push and pull request; Dependabot opens weekly update pull requests.

The domain is `didapatria.com`, with DNS at Cloudflare: see `docs/DOMAIN.md`.

## SEO & structured data

| What | Where |
|---|---|
| Canonical origin, identity, profile links | `src/lib/site.ts` (`SITE`) — the only place the domain is hardcoded |
| Global metadata, title template (`%s \| didapatria`), Person + WebSite JSON-LD | `src/app/layout.tsx` |
| Home canonical + `ProfilePage` JSON-LD | `src/app/page.tsx` (UI lives in `src/components/HomeContent.tsx`) |
| MRT3D Sim content, metadata and JSON-LD nodes | `src/data/mrt3dSim.ts` → used by the home table row, the case study and `/llms.txt` |
| JSON-LD rendering (escaped `<`) | `src/components/JsonLd.tsx` |
| OG/Twitter images | `opengraph-image.tsx` / `twitter-image.tsx` (root and `projects/mrt3d-sim/`) — text cards, not screenshots |

Stable entity IDs (same `@id` on every page):

| Entity | `@id` |
|---|---|
| Person | `https://didapatria.com/#person` |
| WebSite | `https://didapatria.com/#website` |
| ProfilePage (home) | `https://didapatria.com/#profile` |
| MRT3D Sim (CreativeWork, `hasPart` → 9 `SoftwareSourceCode` repos) | `https://didapatria.com/projects/mrt3d-sim#project` |
| MRT3D Sim WebPage | `https://didapatria.com/projects/mrt3d-sim#webpage` |
| Breadcrumb (Home → MRT3D Sim) | `https://didapatria.com/projects/mrt3d-sim#breadcrumb` |

The project links to the Person through `creator` / `author`, never `sameAs`. The sitemap has no `lastmod` on purpose (no reliable per-page date).

### Google Search Console

1. Search Console → Add property → URL prefix `https://didapatria.com/` → HTML tag method; copy only the `content` value.
2. Vercel → Environment Variables → `GOOGLE_SITE_VERIFICATION=<token>` (Production) → redeploy → Verify.
3. Sitemaps → submit `https://didapatria.com/sitemap.xml`.
4. URL Inspection → `https://didapatria.com/` and `https://didapatria.com/projects/mrt3d-sim` → Request indexing.

Check structured data with https://validator.schema.org (Schema.org validity) and https://search.google.com/test/rich-results (Google rich-result eligibility — a valid entity is not automatically eligible).

### Updating MRT3D Sim

Edit `src/data/mrt3dSim.ts` — the home table row, case study, metadata, JSON-LD and `/llms.txt` all read from it, so visible text and structured data stay in sync.

- **Status** — `status` and the `creativeWorkStatus` in `MRT3D_SIM_NODES`; phase table is `STATUS` in `src/app/projects/mrt3d-sim/page.tsx`; the home row is in `WORK` in `src/components/HomeContent.tsx`.
- **Stack / repos** — `stack`, `repos` (each repo becomes a `SoftwareSourceCode` node; keep language and licence accurate).
- **Description** — `summary`, `cardDescription`, `metaDescription`. Keep the `disclaimer` unchanged.
- **Live addresses** — `live` and `apps`.
- **Screenshots** — only real ones, copied from the mrt3d-sim READMEs to `public/projects/mrt3d-sim/` and shown with `Shot` in the page. No MRT logo or brand colours.
- **Identity links** — `SITE` in `src/lib/site.ts`.

## Changelog

### v4.2.0
- **MRT3D Sim is live**: status, links, nine repositories and a rewritten case study (architecture, accounts, hosting, what I built and learned, screenshots).
- **Contact links** have icons and accessible names, in the masthead and the footer.
- **MRT Station Dashboard** no longer links to the offline demo and API; the SSE description matches the code (30-second heartbeat).
- Next.js 16.5, React 19.3, Node 24; CI and Dependabot added; unused template SVGs removed.

### v4.1.0
- **Tools I work with** is a ruled table separating tools used at work from those used in independent and academic projects; adds Go, Gin, RabbitMQ, WebSocket, Three.js, React Three Fiber, Astro and others, each verified against a public repo.
- **Ruas** links both repositories (frontend and backend) instead of one ambiguous title link.
- **Location** is now Central Jakarta (site config, metadata, OG card, JSON-LD `homeLocation` at city level). Alturian Group's South Jakarta office is unchanged.
- **Favicon**: the approved Ink Monogram (`src/app/icon.svg`, with `favicon.ico` and `apple-icon.png` rendered from it); the 5 MB `public/didapatria.svg` is removed.
- **Disclaimers** on the work table are timetable footnotes with the exact mandatory wording.
- **Mobile hero**: identity line under the name, shorter lead.
- Removed the unused `NEXT_PUBLIC_BUILD_*` env values; added `.env.example`.

### v4.0.0
- **Redesign: The Printed Timetable** (Impeccable critique → concept roll → finish review). Ruled work table instead of cards; paper-and-ink day/night editions; signal red only for current items; case studies with title block, sticky contents and route-strip architecture diagrams.
- **Removed** status pills, pulsing availability dots, count-up stat tiles (rendered `0` in static HTML), skill percentage bars, eyebrow labels, keyboard shortcuts, scroll-to-top button, Framer Motion dependency. Home page is now a server component (only the theme toggle hydrates).
- **Facts corrected** — `/mrt` reframed as MRT Station Dashboard, an independent project (not contract work); stack and RBAC details fixed against the repo README; not-official disclaimer added. PT MRT Jakarta experience entry no longer claims the dashboard's metrics.
- **A11y** — every text tone ≥ 4.5:1 in both editions; one h1 per page with h2 sections; 40px theme-toggle target; mobile tables restack with labels.

### v3.0.0
- **Hybrid architecture** — `/mrt` extracted to dedicated Next.js route; home now scrolls only Home · About · Projects
- **Hero rebuild** — single-column, name `clamp(56px, 7vw, 80px)`, MRT card full-width below CTAs, 3 stat tiles in a row
- **Nav** — `IntersectionObserver` rootMargin `-40% 0px -55% 0px` + highest-ratio tiebreaker (accurate active state); "Available" dot left of AFP (desktop only)
- **Timeline** — 10px company dots with pulse on current role, 2px sub-stem, Alturian sub-entries indented 24px with 6px sub-dots, labeled "Education" divider
- **Skills** — ranked top-6 bar chart (proficiency % + level label), animated via Framer Motion `useInView`; full category grid hidden behind expand toggle
- **Polish** — `g`-prefix keyboard shortcuts (`g h/a/p/m`), dynamic `opengraph-image.tsx` + `twitter-image.tsx` via `next/og`, updated metadata description
- Bump `package.json` → `3.0.0`, footer version + CLAUDE.md architecture note

### v2.1.1
- UI/UX polish + design system audit — full review delivered, 12 issues fixed
- Fix: `ProjectCard` anchor links (`#mrt`) no longer open in new tab
- Fix: duplicate `<h1>` — MRT section now `<h2>`, subsections `<h3>`
- A11y: skip-to-content link + `:focus-visible` ring globally
- `StatusBadge` differentiation — `Building2` (enterprise) vs `Lock` (confidential) icons
- Text arrows (`↗ → ←`) replaced with lucide icons throughout
- Animation tokens unified — `--dur-fast` 150ms, `--dur-base` 250ms
- Theme-aware `--primary-glow` + `--focus-ring` tokens
- Availability pill with pulse (respects reduced-motion)
- Footer added with build hash commit link, nav, social
- Removed dead `PageTransition` code (no-op in SPA)

### v2.1.0
- SPA — all sections on single page with anchor navigation + IntersectionObserver active nav
- Theme toggle fix — `useSyncExternalStore` + MutationObserver eliminates two-click bug
- Alturian Group nested timeline — parent entry with SE Specialist + Junior SE sub-roles
- lucide-react icons throughout (Menu, X, ChevronDown, Sun, Moon, ExternalLink)
- `:root.light` token scoping, simplified anti-flash script

### v2.0.0
- Refined Minimal Dark redesign — zinc palette, Geist fonts
- Multi-page architecture (/, /about, /projects, /mrt)
- Dark/light toggle, StatTile count-up, Navbar
