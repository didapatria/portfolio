---
version: 1
slug: "src-components-homecontent-tsx"
primary_target: "src/components/HomeContent.tsx"
related_targets: ["src/app/mrt/page.tsx","src/app/projects/mrt3d-sim/page.tsx"]
---

# Surface brief: portfolio (home, /mrt, /projects/mrt3d-sim)

Mode: Experience (portfolio). Build path: code-led (no image generation).
Audience/job: recruiters and engineering interviewers deciding, in minutes, what this engineer has built and whether it holds up; collaborators looking for source and contact.
Constraints: PRODUCT.md (two MRT projects never confused; MRT3D Sim and MRT Station Dashboard are independent, each carries its not-official disclaimer; no fabricated facts); SEO/JSON-LD infrastructure and entity IDs unchanged; Geist kept; light/dark both supported.
Memorable moment: the work table read like a timetable page, and the route-strip architecture diagrams on the case studies.
Unresolved: none.

## Direction contract

THESIS: The portfolio is a printed timetable of work. Every project and role is a ruled row read across: period, what, provenance, built with, status; each opens its case study. It refuses the dark dev-portfolio of cards, pills, LEDs, counters and skill bars.

OWN-WORLD: Timetable-book paper and ink. Day edition: neutral paper ground, black ink, two greys, one signal red reserved for "current" marks and focus. Night edition inverts to near-black paper and warm off-white ink. Heavy 2–3px ink rules open tables and sections; hairlines separate rows. Geist for all text; Geist Mono only for periods and figures, tabular. No cards, pills, shadows, gradients or radius above 2px.

STORY: The visitor reads the name and one factual sentence, scans the work table and sees at once what is contract, independent, academic or confidential employment, opens a case study, follows its route diagram and title block, then finds repos or email.

FIRST VIEWPORT: A 48px header (AFP monogram left; Work, Experience, Contact and theme toggle right). Name in Geist Bold at clamp(44px, 7vw, 96px) top-left; beneath it a two-line plain-fact intro and a contact line (email, GitHub, LinkedIn). A heavy rule, then the "Selected work" table; at 1440×900 its column heads and first rows sit inside the fold. Primary action: the project-name links in the table rows.

FORM: The Printed Timetable, position 4 on the ordered list; seed:a433fae7db48449e. Signature interaction: row hover/focus tints the whole row and draws the signal arrow. Motion grammar: no entrance or ambient motion; 120ms colour/tint transitions only.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
