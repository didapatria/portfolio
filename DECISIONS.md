# Decisions

Newest first. Facts about the code live in `README.md`; this file says why.

| Date | Decision | Why |
|---|---|---|
| 2026-12-22 | MRT Station Dashboard shows as "Live", with a link to its read-only demo. | It is hosted at `mrt-dashboard.didapatria.com` now. |
| 2026-12-22 | The accent and the figures keep their own look instead of the MRT3D Sim design tokens. | Signal red marks only what is current, a teal accent would blur that, and a second mono font would add weight for no gain. |
| 2026-12-22 | Dependabot skips TypeScript 7. | `typescript-eslint` supports only versions below 6.1, so lint fails. |
| 2026-12-22 | The dashboard case study moved from `/mrt` to `/projects/mrt-station-dashboard`; `/mrt` redirects (308). No links to its old Vercel demo or GitHub Pages report. | One place for projects, and those two pages show the old branding. Undo: move the folder back and drop the redirect. |
| 2026-12-22 | `https://didapatria.com` is the canonical address; `www` and `didapatria.vercel.app` redirect to it (308). Steps: `docs/DOMAIN.md`. | One address of the owner's own. Vercel prefers `www` as the main name, but the apex is the owner's choice and works on its anycast address. |
| 2026-12-22 | This repo is the live site. `didapatria/didapatria` is only the GitHub profile README. | Every Vercel production deployment comes from this repo's `main`. |
| 2026-12-22 | Stay on Vercel. | The site is static, the plan is free and pushes deploy by themselves. The MRT3D server would add work and risk for no gain. |
| 2026-12-22 | The canonical domain changes in a separate pull request, merged only after `https://didapatria.com` answers. | Merging earlier would point search engines and link previews at a domain that does not resolve. |
| 2026-12-22 | Node 24 in `engines`, `.nvmrc` and CI. | Current LTS line, and the same version in all three places. |
| 2026-12-22 | Keep TypeScript 5 and ESLint 9. | The newer majors bring nothing this site needs. Dependabot proposes them as separate pull requests. |
| 2026-12-22 | MRT3D Sim shows as "Live", in plain text. | Signal red now marks only the current job, so two live projects look the same. |
| 2026-12-22 | The case study says that most MRT3D Sim code was written with AI coding agents. | The project's public READMEs say so; the portfolio must not claim otherwise. |
| 2026-12-22 | Contact icons: lucide (ISC), Simple Icons (CC0) for GitHub, Bootstrap Icons (MIT) for LinkedIn. | lucide has no brand icons. Two inline paths are smaller than another package. |
| 2026-12-22 | (Replaced the same day, see above.) MRT Station Dashboard shows as "Source", without links to its demo or API. | The API host does not answer, so nobody can sign in to the demo. |
