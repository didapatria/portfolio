---
name: Adinda Fadhil Patria · Portfolio
description: A printed timetable of work. Ruled rows of paper and ink, read across, each opening its case study.
colors:
  paper: "#f6f6f3"
  tint: "#ebebe6"
  ink: "#141414"
  ink-2: "#45453f"
  ink-3: "#66665f"
  hairline: "#d3d3cc"
  signal: "#b8301c"
  night-paper: "#121211"
  night-tint: "#1c1c1a"
  night-ink: "#ecebe6"
  night-ink-2: "#b9b8b1"
  night-ink-3: "#94938c"
  night-hairline: "#34342f"
  night-signal: "#f06a4f"
typography:
  display:
    fontFamily: "Geist, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(44px, 7vw, 96px)"
    fontWeight: 700
    lineHeight: 0.98
    letterSpacing: "-0.035em"
  headline:
    fontFamily: "Geist, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(32px, 4.4vw, 56px)"
    fontWeight: 700
    lineHeight: 1.02
    letterSpacing: "-0.03em"
  title:
    fontFamily: "Geist, ui-sans-serif, system-ui, sans-serif"
    fontSize: "22px"
    fontWeight: 650
    lineHeight: 1.2
    letterSpacing: "-0.015em"
  row-title:
    fontFamily: "Geist, ui-sans-serif, system-ui, sans-serif"
    fontSize: "17px"
    fontWeight: 600
    letterSpacing: "-0.01em"
  lead:
    fontFamily: "Geist, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(18px, 1.6vw, 21px)"
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: "-0.005em"
  body:
    fontFamily: "Geist, ui-sans-serif, system-ui, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Geist, ui-sans-serif, system-ui, sans-serif"
    fontSize: "13px"
    fontWeight: 600
    lineHeight: 1.3
  figure:
    fontFamily: "Geist Mono, ui-monospace, monospace"
    fontSize: "13px"
    fontWeight: 400
    letterSpacing: "0"
    fontFeature: "tnum"
rounded:
  max: "2px"
spacing:
  gutter: "clamp(20px, 4vw, 48px)"
  page-max: "1240px"
  measure: "36em"
  row: "16px"
  section: "56px"
components:
  site-header:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    height: "52px"
  nav-link:
    textColor: "{colors.ink-2}"
    typography: "{typography.body}"
    padding: "12px 0"
  nav-link-hover:
    textColor: "{colors.ink}"
  timetable-head:
    textColor: "{colors.ink-2}"
    typography: "{typography.label}"
    padding: "10px 20px 10px 0"
  timetable-row:
    textColor: "{colors.ink-2}"
    padding: "16px 20px 16px 0"
  timetable-row-hover:
    backgroundColor: "{colors.tint}"
  status-current:
    textColor: "{colors.signal}"
  notice:
    backgroundColor: "{colors.tint}"
    textColor: "{colors.ink}"
    padding: "14px 16px"
    rounded: "0"
  theme-toggle:
    textColor: "{colors.ink-2}"
    size: "40px"
---

# Design System: Adinda Fadhil Patria · Portfolio

## Overview

**Creative North Star: "The Printed Timetable"**

The portfolio is set like a railway timetable book: paper ground, black ink, heavy ink rules that open each table and section, hairlines between rows. Every project and role is one ruled row read left to right (period, what, provenance, built with, status), and each linked row opens a case study. Content is the interface; there is no chrome beyond a thin header and a ruled footer.

Two editions share one structure. The **day edition** is the default (`:root`, `color-scheme: light`): neutral paper, black ink, two greys. The **night edition** (`:root.dark`, `color-scheme: dark`) is the same book printed on near-black paper in warm off-white ink. Only the token values change between editions; no component carries edition-specific rules.

The world exists to refuse the generic dark developer portfolio: no cards, pills, status LEDs, count-up stats, skill bars, gradients, glow or entrance animation. Credibility comes from the facts in the rows, set plainly. Density is that of a reference document: generous measure, tight rows, nothing decorative.

**Key Characteristics:**
- Ruled tables are the primary layout device; a heavy 3px ink rule opens every table, section and title block, 1px hairlines separate rows.
- One sans family (Geist) for everything; Geist Mono only for periods, dates and figures, tabular.
- One accent, signal red, used only for "current" marks and the focus ring.
- Flat, unrounded (2px maximum), unshadowed; depth is never simulated.
- Motion is limited to 120ms colour, tint and 2px arrow transitions on hover/focus.

## Colors

Paper and ink with two greys and one signal red; the night edition is the same roles re-inked.

### Primary
- **Signal Red** (day `signal`, night `night-signal`): marks what is current (an in-development project status, the current role's period) and draws the focus ring and text caret. It also colours the row arrow that appears on row hover/focus. Nothing else.

### Neutral
- **Timetable Paper** (`paper` / `night-paper`): page ground, header ground, route-diagram stop fill.
- **Press Tint** (`tint` / `night-tint`): hovered/focused row background and the disclaimer notice ground. The only fill besides paper.
- **Ink** (`ink` / `night-ink`): headings, row titles, emphasis, and every heavy rule (`--rule` resolves to ink).
- **Second Ink** (`ink-2` / `night-ink-2`): running text, table cells, column heads, nav links at rest.
- **Third Ink** (`ink-3` / `night-ink-3`): notes under row titles, section-head asides, route "via" lines, footer meta.
- **Hairline** (`hairline` / `night-hairline`): row separators, link underlines at rest, notice border, TOC rail, header bottom edge.

### Named Rules
**The One Signal Rule.** Signal red means "current" or "focus". A link, a heading, a button, a brand mark or a decorative accent never takes it.

**The Two Editions Rule.** Day is `:root`; night is `:root.dark`. Components reference role tokens (`--paper`, `--ink`, `--signal`...) only; no hex value appears in a component.

**The Ink Hierarchy Rule.** Text steps down ink, ink-2, ink-3 by importance. Do not add a fourth grey or tint text with colour.

## Typography

**Display Font:** Geist (with ui-sans-serif, system-ui)
**Body Font:** Geist
**Label/Mono Font:** Geist Mono (with ui-monospace), figures only

**Character:** A single grotesque set tight and bold for names and titles, plain for reading; the mono appears only where a timetable would print figures.

### Hierarchy
- **Display** (700, clamp(44px, 7vw, 96px), 0.98, -0.035em, balanced): the name on the home masthead only.
- **Headline** (700, clamp(32px, 4.4vw, 56px), 1.02, -0.03em, balanced): case-study titles.
- **Title** (650, 22px, 1.2, -0.015em): section heads under a heavy rule; minor section heads drop to 18px under a 1px rule.
- **Row title** (600, 17px, -0.01em): project, role and institution names in table rows; case-study h3.
- **Lead** (400, clamp(18px, 1.6vw, 21px), 1.5; 17px under 560px): masthead intro and case-study lead, max 52–58ch, in ink-2 with ink for strong words.
- **Body** (400, 16px, 1.6): prose capped at the 36em measure; table cells 15px; notes 14px.
- **Label** (600, 13px, 1.3, ink-2, sentence case): table column heads, footer column heads, "On this page".
- **Figure** (Geist Mono 400, 13px, tabular-nums): periods and dates in the first table column. Inline `code` in prose also uses the mono at 0.9em.

### Named Rules
**The Mono-For-Figures Rule.** Geist Mono sets periods, dates and code only. Never a label, heading, nav item, tag or "terminal" flourish.

**The Sentence-Case Label Rule.** Labels are 13px semibold sentence case in ink-2. No uppercase, no letter-spaced tracking, no eyebrow or kicker above a heading.

## Layout

A single centred column (max 1240px) with a fluid gutter of clamp(20px, 4vw, 48px). The home page reads top to bottom: masthead (name, identity line, short lead, contact line), then ruled sections (Selected work, Experience, Skills, Education, Certifications), each a section head followed by a full-width timetable or definition grid. Sections are spaced 56px apart; rows pad 16px vertically, 20px between columns.

Case studies use a two-column grid: a sticky 200px "On this page" rail (top 76px) beside a body capped at 760px, gap clamp(32px, 5vw, 72px). The body opens with a title block (facts as a definition grid under a heavy rule), then sections 48px apart.

Responsive: under 900px the case rail is hidden and the grid becomes one column. Under 760px timetables unstack into blocks: the header row becomes screen-reader-only, the period moves first, and each secondary cell is prefixed with its column name ("Provenance · ..."); the footer grid (1.4fr 1fr 1fr) goes to one column. Under 560px definition grids stack term over value.

Anchors scroll smoothly with 64px scroll padding (auto under reduced motion). Running text uses `text-wrap: pretty`; display and headline use `balance`.

## Elevation & Depth

Flat. No shadows, no blur, no layered surfaces. Structure comes from rules: a 3px ink rule opens each major section head (Selected work, Experience), case-study h2, title block and the footer, with 1px ink under those tables' column heads. Minor sections (`.section.minor`: Tools, Education, Certifications) open with a 1px ink rule and use a hairline under their column heads, so a column-head rule is never heavier than its section rule. 1px hairlines separate rows and sit under the sticky header. The only fill change is the press tint on a hovered row or a notice.

### Named Rules
**The Rules-Not-Shadows Rule.** If something needs separation, draw a rule (3px ink to open, 1px hairline to divide). Never a shadow, glow, gradient or card.

## Shapes

Square. The radius ceiling is 2px, used only on the focus outline; boxes such as the notice are 0. The one round form is the route diagram's 17px stop circle (3px ink ring on a 3px ink line), which is a map glyph, not a container shape. Icons are lucide line icons at 14–16px, used only for direction (arrow), theme (sun/moon) and e-mail; the GitHub and LinkedIn glyphs (Simple Icons, Bootstrap Icons) appear only on contact links, 16px, in the text colour.

## Components

### Navigation
- **Style:** sticky 52px header on paper with a hairline bottom edge. "AFP" monogram (700, 15px) left; Work, Experience, Contact (14px, ink-2) and the theme toggle right.
- **States:** links and toggle go ink-2 to ink on hover in 120ms. No active pill, underline bar or background.
- **Theme toggle:** a bare 40px icon button (moon in day, sun in night) that swaps the `dark` class and stores the choice. No border, no fill.

### Links
- **Inline link:** inherits text colour, 1px underline in hairline offset 3px; underline darkens to currentColor on hover.
- **Arrow link:** semibold with a 14px arrow that moves 2px on hover (breadcrumb back to "Selected work").

### Timetable (signature)
- **Structure:** a semantic `<table>` with a screen-reader caption, label-style column heads over a 1px ink rule, rows divided by hairlines. First column is the period in the figure style, nowrap, shrink-to-fit.
- **Row title:** row-title type in ink with a note line beneath in ink-3.
- **Signature interaction:** when a row's link is hovered or keyboard-focused, the whole row takes the press tint and a signal-red arrow fades in and slides 4px to rest beside the title. 120ms.
- **Status cell:** plain text.

### Section Head
- 3px ink rule, 12px above a title-style h2, optional right-aligned aside in ink-3 14px ("Newest first"). The minor variant uses a 1px rule and an 18px h2.

### Definition Grid / Title Block
- Two columns, minmax(120px, 200px) term and value, each pair separated by a hairline; terms semibold ink, values ink-2. As a case-study title block it opens with a 3px ink rule.

### Footnotes
- Under a timetable, an `ol.tt-notes` of 14px ink-2 notes with the number in the figure style. A row points to its note with a small superscript number link. Carries the mandatory not-an-official-product disclaimers on the home work table, verbatim; never shortened.

### Skills table
- "Tools I work with" is a three-column timetable (Area · At work · Independent and academic projects). It states where a tool was used instead of how well; empty cells show a dash and are dropped when the table restacks on mobile. No logos, levels or percentages.

### Favicon
- The approved "Ink Monogram": two separate geometric letterforms, d and p, with square stroke caps, in paper `#f4f0e8` on an ink tile `#171717` (rx 12 on a 100 grid, glyph scaled 0.75 for padding). `src/app/icon.svg` is the source; `favicon.ico` (16/32/48) and `apple-icon.png` (180) are rendered from it. Use the SVG verbatim; never redraw, merge the letters, add red, a gradient or a shadow.

### Notice (disclaimer)
- Hairline border, press-tint ground, 14px 16px padding, 15px ink text, capped at the measure, square corners. Carries the mandatory not-an-official-product disclaimers on both MRT case studies.

### Contact link
- 16px icon, 8px gap, underlined label. The `aria-label` contains the visible label.

### Screenshot
- Real screenshots only, full measure width, 1px hairline frame, 14px ink-3 caption.

### Route Diagram
- A vertical strip map: stops joined by a 3px ink line, each stop a 17px ring (paper fill, ink fill for the terminus). Stop name semibold ink, "via" in ink-3 14px, description in ink-2 15px.

### Case Rail
- "On this page" label above an ordered list on a hairline left rail; links ink-3, turning ink with a 1px ink left mark on hover.

### Footer
- 3px ink rule, three columns (Contact, Profiles, Case studies) under label heads; email at 18px semibold; meta line 13px ink-3.

## Do's and Don'ts

### Do:
- **Do** present every project, role, course and degree as a row in a ruled `.tt` timetable: period first in Geist Mono, then what, then provenance/stack/status.
- **Do** open sections, title blocks and the footer with a 3px ink rule and divide rows with 1px hairlines.
- **Do** use only the role tokens (`--paper`, `--tint`, `--ink`, `--ink-2`, `--ink-3`, `--hairline`, `--rule`, `--signal`, `--focus`) so both editions work; check every new surface in day (`:root`) and night (`:root.dark`).
- **Do** keep signal red for "current" (current role) and the focus ring only.
- **Do** keep hover/focus states in CSS at 120ms (`--dur`), colour and tint only, and make every hover state reachable by keyboard focus.
- **Do** keep the MRT3D Sim and MRT Station Dashboard disclaimers in a `.notice` on their pages, and the MRT3D Sim disclaimer wherever that project is presented.
- **Do** state facts plainly in sentence case; let links to repos, deploys and reports carry the evidence.

### Don't:
- **Don't** use cards, tiles, bento grids or boxed panels for content; the notice is the only bordered box.
- **Don't** use pills, badges, tags or chips, including for tech stacks or statuses; list stacks as plain comma-separated text.
- **Don't** add status LEDs, pulsing or blinking dots, "online" indicators or terminal cursors.
- **Don't** add count-up numbers, stat tiles, KPI rows, skill percentage bars or proficiency meters.
- **Don't** put eyebrow or kicker labels above headings, number sections ("01 /"), or set labels in uppercase tracked mono.
- **Don't** use gradients, glow, box shadows, text shadows, blur or glass.
- **Don't** round anything above 2px.
- **Don't** add entrance, scroll-triggered, parallax, typewriter or ambient animation; no motion beyond the 120ms state transitions.
- **Don't** use Geist Mono for anything but periods, dates, figures and code.
- **Don't** use signal red for links, headings, buttons, the monogram or decoration.
- **Don't** add a third typeface, icon glyphs as decoration, or emoji.
- **Don't** hard-code hex in components or write JS hover handlers (`onMouseEnter`) for visual state.
