# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- Technical recruiters screening a candidate in a few minutes.
- Engineering managers, senior engineers and technical interviewers checking depth before or during an interview.
- Potential collaborators and other technology professionals.

They arrive from GitHub, LinkedIn, a CV link or a search for "didapatria", usually on a laptop between other tabs, sometimes on a phone.

## Product Purpose

The personal software engineering portfolio of Adinda Fadhil Patria, known online as didapatria. A visitor should quickly learn who the developer is, their specialism, what they have shipped professionally, what they are building independently (MRT3D Sim), which engineering decisions and tradeoffs they can explain, and where to find source code, documentation and contact details.

Success: the visitor leaves thinking "this engineer understands complex systems, cares about implementation quality, and communicates technical work clearly".

## Positioning

Credibility comes from verifiable work, not adjectives: an independent multi-service simulation project (MRT3D Sim), live and with public repositories; an independent full-stack station dashboard with a public repo and 127-test E2E report; two years of enterprise retail systems; a current contract role at PT MRT Jakarta.

## Operating Context

- Routes: `/` (Work · Experience anchors), `/projects/mrt-station-dashboard` (MRT Station Dashboard case study, independent project), `/projects/mrt3d-sim` (independent personal project).
- Search engines and AI answer engines read the same pages; content must be visible, crawlable and match the JSON-LD (see README → SEO & structured data).

## Capabilities and Constraints

- Three MRT-related things must never be confused: the owner's contract role at PT MRT Jakarta (enterprise and public-facing applications, a multi-application public engagement platform; described only in generic, sanitized terms, JavaScript not TypeScript), MRT Station Dashboard (independent full-stack project, public repo `didapatria/mrt-station-dashboard`), and MRT3D Sim (independent concept/demo). Neither project is an official PT MRT Jakarta product, and each says so.
- MRT3D Sim disclaimer is mandatory wherever the project is presented: "Concept/demo — not an official MRT Jakarta product. All operational data is simulated." No MRT logo or brand colours anywhere.
- MRT3D Sim facts come only from public READMEs in https://github.com/mrt3d-sim. It is live at https://mrt3d.didapatria.com; screenshots come from those READMEs (CC BY 4.0). Hosting facts were checked against the project's own docs.
- Professional positioning shown on the site is "Full-stack Software Engineer" (`SITE.role`); current job title is "Software Engineer (Contract)". Do not change either without the owner.

## Brand Commitments

- Name: Adinda Fadhil Patria; handle: didapatria; monogram "AFP".
- Personality: technical, precise, confident, mature, thoughtful, engineering-driven, authentic.
- Must not read as a SaaS landing page, dashboard template, startup marketing site or generic AI-generated developer portfolio.

## Evidence on Hand

- Work history, education, certifications and project facts in `src/components/HomeContent.tsx`.
- MRT3D Sim facts in `src/data/mrt3dSim.ts`.
- MRT Station Dashboard: live as a read-only demo at https://mrt-dashboard.didapatria.com (facts in `src/app/projects/mrt-station-dashboard/page.tsx`); facts verified against the repo README.
- Absent and not to be fabricated: portrait photo, testimonials, metrics beyond those already stated.

## Product Principles

1. Evidence over claims: every statement links to or is backed by something verifiable.
2. Distinguish clearly what is shipped, in development, planned, confidential or academic.
3. One identity everywhere: name, handle, title and links match across pages, metadata and structured data.
4. Respect the reader's time: the important facts are visible without interaction.

## Accessibility & Inclusion

Target WCAG 2.2 AA: keyboard navigation, visible focus, reduced-motion support, sufficient contrast in both themes.
