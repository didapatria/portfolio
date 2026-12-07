import { CaseStudy, CaseSection, RouteDiagram, ExternalLink } from '@/components/CaseStudy';
import Link from 'next/link';
import { SITE } from '@/lib/site';

const REPO = 'https://github.com/didapatria/mrt-station-dashboard';

const TOC = [
  { id: 'overview', title: 'Overview' },
  { id: 'architecture', title: 'Architecture' },
  { id: 'interface', title: 'Interface' },
  { id: 'challenges', title: 'Engineering problems' },
  { id: 'testing', title: 'Testing' },
];

const ROUTE = [
  { stop: 'Browser app', via: 'React 19 + Vite · Vercel', does: 'Fifteen pages; TanStack Query for server state, Zustand for client state, Leaflet for the station map.' },
  { stop: 'API', via: 'Express + Prisma · Fly.io', does: 'JWT and Google OAuth, Spatie-style RBAC, incident lifecycle, and a Server-Sent Events stream back to every open dashboard.' },
  { stop: 'PostgreSQL', via: 'Supabase', does: 'Stations, schedules, users, roles and permissions, incidents.', terminus: true },
];

const CHALLENGES = [
  {
    title: 'SSE reconnection',
    problem: 'Server-Sent Events drop silently when the server restarts or a connection times out, so a dashboard can show stale data without the operator knowing.',
    solution: 'Automatic exponential-backoff reconnection on the client with a visible connection-state indicator. The API sends a heartbeat every 15 seconds; the client treats more than 20 seconds of silence as a disconnect and reconnects.',
    outcome: 'Connection health is always visible, and the client recovers on its own.',
  },
  {
    title: 'Role-based access per component',
    problem: 'Roles needed different views and actions across the same pages: not just route guards, but per-button and per-panel checks.',
    solution: "RBAC modelled on Laravel Spatie's five-table schema (roles, permissions, model_has_roles, model_has_permissions, role_has_permissions) in PostgreSQL via Prisma. GET /api/permissions/me returns the user's permissions on login; the React app keeps them in Zustand and renders actions, fields and panels from them, with no hard-coded frontend config.",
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
      lead="A full-stack web application for managing MRT Jakarta stations and train schedules, built end to end as an independent project."
      toc={TOC}
      facts={[
        { label: 'Provenance', value: <>Independent personal project by <Link href="/" className="link">{SITE.name}</Link> ({SITE.handle})</> },
        { label: 'Period', value: <span className="t-figure">Apr – May 2026</span> },
        { label: 'Status', value: <>Live · <span className="t-figure">v2.18.0</span> · <span className="t-figure">298</span> commits</> },
        { label: 'Built with', value: 'React 19, TypeScript, Vite, Tailwind CSS, shadcn/ui, Zustand, TanStack Query, Leaflet, Express, Prisma, PostgreSQL, Playwright, Docker' },
        {
          label: 'Links',
          value: (
            <>
              <ExternalLink href="https://mrt-station-dashboard.vercel.app">Live dashboard</ExternalLink> ·{' '}
              <ExternalLink href="https://mrt-station-backend.fly.dev/api/docs">API docs</ExternalLink> ·{' '}
              <ExternalLink href="https://didapatria.github.io/mrt-station-dashboard">E2E report</ExternalLink> ·{' '}
              <ExternalLink href={REPO}>Source</ExternalLink>
            </>
          ),
        },
      ]}
    >
      <p className="notice">
        MRT Station Dashboard is an independent personal project. It is not an official product of PT MRT Jakarta
        (Perseroda) and was built independently of my contract role there.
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
          Updates travel back over SSE from the API to every open dashboard. Docker for local development; GitHub Actions
          runs lint, typecheck, unit and E2E tests, then deploys.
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
          sequence of interactions across pages and real API responses. The suite runs on every push in GitHub Actions and
          its HTML report is published to <ExternalLink href="https://didapatria.github.io/mrt-station-dashboard">GitHub Pages</ExternalLink>.
        </p>
      </CaseSection>
    </CaseStudy>
  );
}
