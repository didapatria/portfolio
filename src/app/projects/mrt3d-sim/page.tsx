import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, ExternalLink } from 'lucide-react';
import { MonoChip } from '@/components/MonoChip';
import { StatusBadge } from '@/components/StatusBadge';
import { JsonLd } from '@/components/JsonLd';
import { MRT3D_SIM, MRT3D_SIM_NODES } from '@/data/mrt3dSim';
import { SITE, BASE_OPEN_GRAPH } from '@/lib/site';

export const metadata: Metadata = {
  title: MRT3D_SIM.title,
  description: MRT3D_SIM.metaDescription,
  keywords: [...MRT3D_SIM.keywords],
  alternates: { canonical: MRT3D_SIM.path },
  openGraph: {
    ...BASE_OPEN_GRAPH,
    type: 'article',
    url: MRT3D_SIM.path,
    title: `${MRT3D_SIM.title} | ${SITE.handle}`,
    description: MRT3D_SIM.metaDescription,
  },
  twitter: {
    card: 'summary_large_image',
    title: `${MRT3D_SIM.title} | ${SITE.handle}`,
    description: MRT3D_SIM.metaDescription,
  },
};

const CAPABILITIES = [
  { title: 'Interactive 3D station', body: 'A React Three Fiber scene of Bundaran HI Bank Jakarta station: trains on both tracks, platform crowd density, a cutaway overview and camera presets, all in the browser.' },
  { title: 'Timetable-driven trains', body: 'A headless Go simulator advances a seeded world in one-simulated-second ticks at 1× to 60× speed, running trains to the public weekday and weekend/holiday timetable.' },
  { title: 'Crowds and alerts', body: 'Platform crowds build up at peak hours; crowding and injected incidents raise alerts in both views.' },
  { title: 'Click anything', body: 'Every train, platform and facility in the 3D view opens a popup with live stats, crowding and active alerts.' },
  { title: 'Operations dashboard', body: 'A React + Vite panel showing headway, platform load, facility status and an alert feed, plus demo controls for speed, pause, time jumps and incidents.' },
  { title: 'Runs without a backend', body: 'The viewer and dashboard each have a mock mode that replays a recorded event fixture, so either one runs from a fresh clone. Both UIs are bilingual (Indonesian / English).' },
] as const;

const PIPELINE = [
  { label: 'SIMULATOR', sub: 'Go · owns live state' },
  { label: 'RABBITMQ',  sub: 'events + commands' },
  { label: 'API',       sub: 'Go + Gin · PostgreSQL' },
  { label: 'WEBSOCKET', sub: 'snapshot, then deltas' },
  { label: 'VIEWER + DASHBOARD', sub: '3D view · ops panel' },
] as const;

const STATUS_ROWS = [
  { phase: '0', scope: 'Research, requirements, architecture, design system, repo skeletons', state: 'Done' },
  { phase: '1', scope: 'Bundaran HI Bank Jakarta (underground terminus), milestones M1.1–M1.8', state: 'Done' },
  { phase: '2', scope: 'Dukuh Atas BNI (interchange station)', state: 'Planned (parked)' },
  { phase: '3', scope: 'Full North–South line with drill-down into stations', state: 'Planned (parked)' },
] as const;

const PAGE_CSS = `
.p-btn { display:inline-flex; align-items:center; gap:6px; height:34px; padding:0 16px; border-radius:var(--radius-sm); font-family:var(--font-sans); font-size:12px; text-decoration:none; white-space:nowrap; transition:opacity var(--dur-fast) ease, border-color var(--dur-fast) ease, color var(--dur-fast) ease; }
.p-btn-primary { background:var(--fg-1); color:var(--bg); font-weight:600; }
.p-btn-primary:hover { opacity:.85; }
.p-btn-ghost { border:1px solid var(--border); color:var(--fg-2); }
.p-btn-ghost:hover { border-color:var(--primary); color:var(--primary); }
.p-link { color:var(--fg-1); text-decoration:underline; text-underline-offset:3px; transition:color var(--dur-fast) ease; }
.p-link:hover { color:var(--primary); }
.p-back { display:inline-flex; align-items:center; gap:6px; font-family:var(--font-mono); font-size:11px; color:var(--fg-4); letter-spacing:.06em; text-decoration:none; transition:color var(--dur-fast) ease; }
.p-back:hover { color:var(--primary); }
.p-grid { display:grid; grid-template-columns:1fr 1fr; gap:12px; }
@media (max-width: 640px) { .p-grid { grid-template-columns:1fr; } }
`;

function SectionTitle({ number, id, children }: { number: string; id: string; children: React.ReactNode }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16 }}>
      <span aria-hidden="true" style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--fg-4)', letterSpacing: '0.1em' }}>{number}</span>
      <h2 id={id} style={{ fontFamily: 'var(--font-sans)', fontSize: 18, fontWeight: 700, letterSpacing: '-0.01em', color: 'var(--fg-1)', margin: 0 }}>
        {children}
      </h2>
    </div>
  );
}

function Section({ number, id, title, children }: { number: string; id: string; title: string; children: React.ReactNode }) {
  return (
    <section aria-labelledby={id} style={{ marginBottom: 40 }}>
      <SectionTitle number={number} id={id}>{title}</SectionTitle>
      {children}
    </section>
  );
}

const prose: React.CSSProperties = { fontFamily: 'var(--font-sans)', fontSize: 14, color: 'var(--fg-2)', lineHeight: 1.65, maxWidth: 680, margin: '0 0 12px' };
const card: React.CSSProperties = { background: 'var(--card)', border: '1px solid var(--border)', borderRadius: 'var(--radius-md)', padding: '14px 16px' };
const monoLabel: React.CSSProperties = { fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--fg-4)', letterSpacing: '0.14em', textTransform: 'uppercase', margin: '0 0 8px' };

function Disclaimer() {
  return (
    <aside
      aria-label="Disclaimer"
      style={{ borderLeft: '2px solid var(--amber)', background: 'rgba(245,158,11,0.06)', padding: '12px 16px', borderRadius: 'var(--radius-sm)', margin: '0 0 24px' }}
    >
      <p style={{ fontFamily: 'var(--font-sans)', fontSize: 13, color: 'var(--fg-2)', lineHeight: 1.55, margin: 0 }}>
        {MRT3D_SIM.disclaimer}
      </p>
    </aside>
  );
}

export default function Mrt3dSimPage() {
  return (
    <main id="main">
      <JsonLd graph={MRT3D_SIM_NODES} />
      <style>{PAGE_CSS}</style>
      <article style={{ borderTop: '1px solid var(--border)' }}>
        <div style={{ maxWidth: 800, margin: '0 auto', padding: '56px 24px 96px' }}>
          <nav aria-label="Back to projects" style={{ marginBottom: 32 }}>
            <Link href="/#projects" className="p-back"><ArrowLeft size={11} aria-hidden="true" /> Back to Projects</Link>
          </nav>

          <header>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 16 }}>
              <StatusBadge variant="building" />
              <StatusBadge variant="personal" />
            </div>
            <h1 style={{ fontFamily: 'var(--font-sans)', fontSize: 40, fontWeight: 700, letterSpacing: '-0.03em', color: 'var(--fg-1)', margin: '0 0 8px', lineHeight: 1.05 }}>
              {MRT3D_SIM.name}
            </h1>
            <p style={{ fontFamily: 'var(--font-sans)', fontSize: 17, color: 'var(--fg-2)', margin: '0 0 8px', lineHeight: 1.4 }}>
              {MRT3D_SIM.subtitle}
            </p>
            <p style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--fg-3)', letterSpacing: '0.04em', margin: '0 0 24px' }}>
              {MRT3D_SIM.period} · {MRT3D_SIM.status} · by{' '}
              <Link href="/" className="p-link">{SITE.name}</Link> ({SITE.handle})
            </p>
            <p style={prose}>
              MRT3D Sim is an independent personal software engineering project by {SITE.name}, known online as {SITE.handle}.
              It explores how an interactive 3D railway station and a live operations dashboard can share a single simulated
              world — train movements, passenger crowds, station facilities and operational alerts — so the two views always agree.
            </p>
            <Disclaimer />
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              <a href={MRT3D_SIM.org} target="_blank" rel="noopener noreferrer" className="p-btn p-btn-primary">
                MRT3D Sim on GitHub <ExternalLink size={12} aria-hidden="true" />
              </a>
              <a href={SITE.github} target="_blank" rel="noopener noreferrer" className="p-btn p-btn-ghost">
                Developer on GitHub <ExternalLink size={12} aria-hidden="true" />
              </a>
            </div>
          </header>

          <div style={{ height: 1, background: 'var(--border)', margin: '40px 0' }} />

          <Section number="01" id="overview" title="Overview">
            <p style={prose}>{MRT3D_SIM.summary}</p>
            <p style={prose}>
              The first station modelled is Bundaran HI Bank Jakarta, the underground terminus of the North–South line.
              Station facts and the timetable come from public sources; everything operational — train positions,
              crowds, incidents and alerts — is generated by the simulator.
            </p>
          </Section>

          <Section number="02" id="objectives" title="Engineering Objectives">
            <ul style={{ ...prose, paddingLeft: 18 }}>
              <li><strong style={{ color: 'var(--fg-1)' }}>Consistent by construction.</strong> One service owns live state; every view reads the same ordered stream instead of computing its own.</li>
              <li><strong style={{ color: 'var(--fg-1)' }}>Contract-first.</strong> REST and event contracts (OpenAPI 3.1 and AsyncAPI) change first, and consumers follow.</li>
              <li><strong style={{ color: 'var(--fg-1)' }}>Reproducible 3D assets.</strong> The station and its props are built by script and checked against a performance budget, not modelled by hand.</li>
              <li><strong style={{ color: 'var(--fg-1)' }}>Public data only.</strong> No credentials, internal systems or confidential information — ever.</li>
            </ul>
          </Section>

          <Section number="03" id="capabilities" title="Key Capabilities">
            <p style={prose}>Implemented in Phase 1 for Bundaran HI Bank Jakarta:</p>
            <div className="p-grid">
              {CAPABILITIES.map((c) => (
                <div key={c.title} style={card}>
                  <h3 style={{ fontFamily: 'var(--font-sans)', fontSize: 14, fontWeight: 600, color: 'var(--fg-1)', margin: '0 0 6px' }}>{c.title}</h3>
                  <p style={{ fontFamily: 'var(--font-sans)', fontSize: 13, color: 'var(--fg-2)', lineHeight: 1.55, margin: 0 }}>{c.body}</p>
                </div>
              ))}
            </div>
          </Section>

          <Section number="04" id="architecture" title="System Architecture">
            <p style={prose}>
              Seven public repositories plus a private companion repo that holds the shared contracts and a one-command local
              Docker Compose stack. The simulator is the single owner of live state; the API is a bridge that never owns it.
            </p>
            <figure style={{ background: 'var(--surface-0)', border: '1px solid var(--border)', borderRadius: 'var(--radius-lg)', padding: '24px 20px', margin: '16px 0' }}>
              <ol aria-label="Live data path" style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap', justifyContent: 'center', listStyle: 'none', padding: 0, margin: 0 }}>
                {PIPELINE.map((p, i) => (
                  <li key={p.label} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <div style={{ background: 'var(--card)', border: '1px solid var(--border)', borderTop: '2px solid var(--primary)', borderRadius: 'var(--radius-md)', padding: '10px 14px', textAlign: 'center' }}>
                      <p style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--primary)', letterSpacing: '0.08em', margin: '0 0 4px' }}>{p.label}</p>
                      <p style={{ fontFamily: 'var(--font-sans)', fontSize: 12, color: 'var(--fg-2)', margin: 0 }}>{p.sub}</p>
                    </div>
                    {i < PIPELINE.length - 1 && <ArrowRight size={14} aria-hidden="true" style={{ color: 'var(--fg-4)' }} />}
                  </li>
                ))}
              </ol>
              <figcaption style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--fg-4)', textAlign: 'center', margin: '14px 0 0', letterSpacing: '0.04em' }}>
                Commands flow back: dashboard → API → RabbitMQ → simulator · Assets: Blender → glTF → viewer
              </figcaption>
            </figure>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gap: 8 }}>
              {MRT3D_SIM.repos.map((r) => (
                <li key={r.name} style={{ fontFamily: 'var(--font-sans)', fontSize: 13, color: 'var(--fg-2)', lineHeight: 1.55 }}>
                  <a href={`${MRT3D_SIM.org}/${r.name}`} target="_blank" rel="noopener noreferrer" className="p-link" style={{ fontFamily: 'var(--font-mono)', fontSize: 12 }}>
                    mrt3d-sim/{r.name}
                  </a>{' '}
                  — {r.role}
                </li>
              ))}
            </ul>
          </Section>

          <Section number="05" id="stack" title="Technology Stack">
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5, marginBottom: 12 }}>
              {MRT3D_SIM.stack.map((c) => <MonoChip key={c}>{c}</MonoChip>)}
            </div>
            <p style={prose}>
              Go is used only in the simulator and API. The browser apps are React + TypeScript on Vite; the landing page and
              API reference are static Astro sites. 3D assets come from headless Blender scripts and Tripo3D, optimized with
              gltf-transform. Code is MIT-licensed; documentation and generated assets are CC BY 4.0.
            </p>
          </Section>

          <Section number="06" id="data-flow" title="Simulation and Data Flow">
            <p style={prose}>
              The simulator publishes <code>snapshot</code> and <code>delta</code> events to a RabbitMQ topic exchange. The API
              caches the latest snapshot, stores reference data and alert history in PostgreSQL, and streams state over WebSocket:
              each client gets a full snapshot first, then ordered deltas with sequence numbers. A gap in the sequence or a
              simulator restart makes clients resync from a fresh snapshot, so no view drifts from the shared world.
            </p>
            <p style={prose}>
              Demo controls (speed, pause, time jump, day type, incidents) go from the dashboard through the API to the simulator
              as request–reply commands with a two-second timeout. Time jumps rebuild the world deterministically from the same seed.
            </p>
          </Section>

          <Section number="07" id="status" title="Development Status">
            <p style={prose}>
              Actively developed. Phase 1 is complete; later phases are planned but parked. There is no public hosted demo yet —
              the viewer and dashboard run locally, including in standalone mock mode.
            </p>
            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontFamily: 'var(--font-sans)', fontSize: 13, color: 'var(--fg-2)' }}>
                <thead>
                  <tr>
                    {['Phase', 'Scope', 'State'].map((h) => (
                      <th key={h} scope="col" style={{ ...monoLabel, textAlign: 'left', padding: '8px 12px 8px 0', borderBottom: '1px solid var(--border)' }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {STATUS_ROWS.map((r) => (
                    <tr key={r.phase}>
                      <td style={{ padding: '10px 12px 10px 0', borderBottom: '1px solid var(--border-subtle)', fontFamily: 'var(--font-mono)' }}>{r.phase}</td>
                      <td style={{ padding: '10px 12px 10px 0', borderBottom: '1px solid var(--border-subtle)', lineHeight: 1.5 }}>{r.scope}</td>
                      <td style={{ padding: '10px 0', borderBottom: '1px solid var(--border-subtle)', whiteSpace: 'nowrap', color: r.state === 'Done' ? 'var(--green)' : 'var(--fg-3)' }}>{r.state}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Section>

          <Section number="08" id="developer" title="About the Developer">
            <p style={prose}>
              MRT3D Sim is an independent personal project designed and developed by{' '}
              <Link href="/" className="p-link">{SITE.name}</Link>, also known online as {SITE.handle} — a Software Engineer
              based in {SITE.location}. The project explores real-time simulation, interactive 3D visualization, multi-service
              architecture and railway operations interfaces.
            </p>
            <ul style={{ ...prose, paddingLeft: 18 }}>
              <li><a href={SITE.github} target="_blank" rel="noopener noreferrer" className="p-link">{SITE.handle} on GitHub</a></li>
              <li><a href={SITE.linkedin} target="_blank" rel="noopener noreferrer" className="p-link">{SITE.name} on LinkedIn</a></li>
              <li><Link href="/#about" className="p-link">Experience and skills</Link></li>
            </ul>
          </Section>

          <Section number="09" id="links" title="Project Links">
            <ul style={{ ...prose, paddingLeft: 18 }}>
              <li><a href={MRT3D_SIM.org} target="_blank" rel="noopener noreferrer" className="p-link">MRT3D Sim GitHub organization</a> — project overview and all public repositories</li>
              <li><a href={`${MRT3D_SIM.org}/viewer`} target="_blank" rel="noopener noreferrer" className="p-link">3D viewer source</a></li>
              <li><a href={`${MRT3D_SIM.org}/dashboard`} target="_blank" rel="noopener noreferrer" className="p-link">Operations dashboard source</a></li>
              <li><a href={`${MRT3D_SIM.org}/simulator`} target="_blank" rel="noopener noreferrer" className="p-link">Simulator source</a></li>
            </ul>
            <Disclaimer />
          </Section>

          <div style={{ height: 1, background: 'var(--border)', margin: '0 0 32px' }} />
          <Link href="/#projects" className="p-back"><ArrowLeft size={11} aria-hidden="true" /> Back to Projects</Link>
        </div>
      </article>
    </main>
  );
}
