import { CaseStudy, CaseSection, RouteDiagram, ExternalLink } from '@/components/CaseStudy';
import Link from 'next/link';
import { SITE } from '@/lib/site';

const LIVE = 'https://mrt-dashboard.didapatria.com';
const REPO = 'https://github.com/didapatria/mrt-station-dashboard';

const TOC = [
  { id: 'overview', title: 'Overview' },
  { id: 'architecture', title: 'Architecture' },
  { id: 'interface', title: 'Interface' },
  { id: 'challenges', title: 'Engineering problems' },
  { id: 'testing', title: 'Testing' },
];

const ROUTE = [
  { stop: 'Browser app', via: 'React 19 + Vite', does: 'Fifteen pages; TanStack Query for server state, Zustand for client state, Leaflet for the station map.' },
  { stop: 'API', via: 'Express + Prisma', does: 'JWT and Google OAuth, Spatie-style RBAC, incident lifecycle, and a Server-Sent Events stream back to every open dashboard.' },
  { stop: 'PostgreSQL', does: 'Stations, schedules, users, roles and permissions, incidents.', terminus: true },
];

const CHALLENGES = [
  {
    title: 'SSE reconnection',
    problem: 'Server-Sent Events drop silently when the server restarts or a connection times out, so a dashboard can show stale data without the operator knowing.',
    solution: 'Automatic exponential-backoff reconnection on the client (1 second, doubling to a 30-second cap) with a visible connection-state indicator. The API sends a heartbeat every 30 seconds to keep idle connections open.',
    outcome: 'Connection health is always visible, and the client recovers on its own.',
  },
  {
    title: 'Role-based access per component',
    problem: 'Roles needed different views and actions across the same pages: not just route guards, but per-button and per-panel checks.',
    solution: "RBAC modelled on Laravel Spatie's five-table schema (roles, permissions, model_has_roles, model_has_permissions, role_has_permissions) in PostgreSQL via Prisma. GET /api/permissions/me returns the user's permissions on login; the React app keeps them in Zustand and renders actions, fields and panels from them, with no hard-coded frontend config. The API itself guards writes by role.",
    outcome: 'A new permission is a seed change on the API; the interface follows.',
  },
  {
    title: 'Live station map',
    problem: 'The map shows live status for all stations at once, colour-coded by incident state, and must update in real time without re-rendering everything.',
    solution: 'Station state lives in a Zustand store fed by the SSE stream. Each marker is its own React component keyed by station ID and subscribes only to its own slice of the store.',
    outcome: 'Only markers whose state changed re-render.',
  },
];

export default function MrtPage() {
  return (
    <CaseStudy
      title="MRT Station Dashboard"
      lead="A full-stack web application for managing MRT Jakarta stations and train schedules, built end to end as an independent project. Concept/demo with simulated data."
      toc={TOC}
      facts={[
        { label: 'Provenance', value: <>Independent personal project by <Link href="/" className="link">{SITE.name}</Link> ({SITE.handle})</> },
        { label: 'Period', value: <span className="t-figure">Apr – May 2026</span> },
        { label: 'Live', value: <><ExternalLink href={LIVE}>mrt-dashboard.didapatria.com</ExternalLink> · read-only demo, no sign-up</> },
        { label: 'Status', value: <>Live · <span className="t-figure">v2.18.0</span></> },
        { label: 'Built with', value: 'React 19, TypeScript, Vite, Tailwind CSS, shadcn/ui, Zustand, TanStack Query, Leaflet, Express, Prisma, PostgreSQL, Playwright, Docker' },
        {
          label: 'Links',
          value: (
            <>
              <ExternalLink href={REPO}>Source</ExternalLink> ·{' '}
              <ExternalLink href={`${REPO}/tree/main/e2e`}>E2E tests</ExternalLink>
            </>
          ),
        },
      ]}
    >
      <p className="notice">
        Concept/demo — not an official MRT Jakarta product. All operational data is simulated. MRT Station Dashboard is an
        independent personal project, built independently of my contract role at PT MRT Jakarta (Perseroda).
      </p>

      <CaseSection id="overview" title="Overview">
        <p>
          Fifteen pages and more than forty features: JWT and Google OAuth sign-in, role-based access control, an incident
          lifecycle (open, monitoring, resolved) broadcast in real time, a Leaflet station map, English and Indonesian, PWA
          support and PDF export. Built end to end, from interface design to deployment pipeline, up to v2.18.0.
        </p>
      </CaseSection>

      <CaseSection id="architecture" title="Architecture">
        <RouteDiagram label="Request path from browser to database" stops={ROUTE} />
        <p className="route-note">
          Updates travel back over SSE from the API to every open dashboard. The hosted demo is one Docker container that
          serves both the app and the API; GitHub Actions runs typecheck, unit and E2E tests.
        </p>
      </CaseSection>

      <CaseSection id="interface" title="Interface">
        <p>
          A dark operations-board theme called Operations Terminal, built on Tailwind CSS and shadcn/ui: Bebas Neue, Sora and
          JetBrains Mono, LED status dots and a light mode.
        </p>
      </CaseSection>

      <CaseSection id="challenges" title="Engineering problems">
        {CHALLENGES.map((c) => (
          <div key={c.title}>
            <h3>{c.title}</h3>
            <p><strong>Problem.</strong> {c.problem}</p>
            <p><strong>Approach.</strong> {c.solution}</p>
            <p><strong>Result.</strong> {c.outcome}</p>
          </div>
        ))}
      </CaseSection>

      <CaseSection id="testing" title="Testing">
        <p>
          127 Playwright end-to-end tests cover sign-in (JWT and Google OAuth), every page, the incident lifecycle, each
          role&apos;s permitted and forbidden actions, real-time updates, and a mobile project on a Pixel 7 profile.
        </p>
        <p>
          End-to-end tests were chosen over unit tests for most of this domain because the behaviour that matters is a
          sequence of interactions across pages and real API responses. The suite runs on every push in{' '}
          <ExternalLink href={`${REPO}/actions/workflows/ci.yml`}>GitHub Actions</ExternalLink>.
        </p>
      </CaseSection>
    </CaseStudy>
  );
}
