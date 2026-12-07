import type { Metadata } from 'next';
import Link from 'next/link';
import { JsonLd } from '@/components/JsonLd';
import { CaseStudy, CaseSection, RouteDiagram, ExternalLink } from '@/components/CaseStudy';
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

const TOC = [
  { id: 'problem', title: 'Why it exists' },
  { id: 'world', title: 'One simulated world' },
  { id: 'capabilities', title: 'What works today' },
  { id: 'architecture', title: 'Architecture' },
  { id: 'data-flow', title: 'Data flow' },
  { id: 'stack', title: 'Technology choices' },
  { id: 'status', title: 'Progress' },
  { id: 'developer', title: 'Who builds it' },
  { id: 'links', title: 'Sources' },
];

const CAPABILITIES = [
  ['3D station', 'A React Three Fiber scene of Bundaran HI Bank Jakarta: trains on both tracks, platform crowd density, a cutaway overview and camera presets, in the browser.'],
  ['Timetable-driven trains', 'A headless Go simulator advances a seeded world in one-simulated-second ticks at 1× to 60×, running trains to the public weekday and weekend/holiday timetable.'],
  ['Crowds and alerts', 'Platform crowds build up at peak hours; crowding and injected incidents raise alerts in both views.'],
  ['Inspection', 'Every train, platform and facility in the 3D view opens a popup with live stats, crowding and active alerts.'],
  ['Operations dashboard', 'A React + Vite panel with headway, platform load, facility status and an alert feed, plus demo controls for speed, pause, time jumps and incidents.'],
  ['Standalone mode', 'Viewer and dashboard each replay a recorded event fixture without a backend, so either runs from a fresh clone. Both are bilingual (Indonesian / English).'],
] as const;

const ROUTE = [
  { stop: 'Simulator', via: 'Go', does: 'Single owner of live state. Advances the world tick by tick and publishes snapshot and delta events.' },
  { stop: 'RabbitMQ', via: 'topic exchange + command queue', does: 'Carries events out to the API and demo commands back to the simulator.' },
  { stop: 'API', via: 'Go + Gin · PostgreSQL', does: 'Caches the latest snapshot, serves reference data and alert history, never owns live state.' },
  { stop: 'WebSocket stream', via: <code style={{ fontFamily: 'var(--font-mono)', fontSize: 13 }}>/api/v1/stream</code>, does: 'Every client gets a full snapshot first, then ordered deltas with sequence numbers.' },
  { stop: '3D viewer and operations dashboard', via: 'React Three Fiber · React + Vite', does: 'Both render the same stream, so they agree by construction.', terminus: true },
];

const STATUS = [
  ['0', 'Research, requirements, architecture, design system, repo skeletons', 'Done'],
  ['1', 'Bundaran HI Bank Jakarta (underground terminus), milestones M1.1–M1.8', 'Done'],
  ['2', 'Dukuh Atas BNI (interchange station)', 'Planned, parked'],
  ['3', 'Full North–South line with drill-down into stations', 'Planned, parked'],
] as const;

export default function Mrt3dSimPage() {
  return (
    <>
      <JsonLd graph={MRT3D_SIM_NODES} />
      <CaseStudy
        title={MRT3D_SIM.name}
        lead={MRT3D_SIM.subtitle}
        toc={TOC}
        facts={[
          { label: 'Provenance', value: <>Independent personal project by <Link href="/" className="link">{SITE.name}</Link> ({SITE.handle})</> },
          { label: 'Period', value: <span className="t-figure">{MRT3D_SIM.period}</span> },
          { label: 'Status', value: <span style={{ color: 'var(--signal)', fontWeight: 600 }}>{MRT3D_SIM.status}</span> },
          { label: 'Built with', value: MRT3D_SIM.stack.join(', ') },
          { label: 'Source', value: <><ExternalLink href={MRT3D_SIM.org}>github.com/mrt3d-sim</ExternalLink> · 7 public repositories, MIT</> },
          { label: 'Demo', value: 'No public hosted demo yet; viewer and dashboard run locally.' },
        ]}
      >
        <p className="notice">{MRT3D_SIM.disclaimer}</p>

        <CaseSection id="problem" title="Why it exists">
          <p>{MRT3D_SIM.summary}</p>
          <p>
            The engineering question behind it: how do you keep two very different views of a live system, a 3D scene and an
            operations panel, consistent without each computing its own version of the truth? The first station modelled is
            Bundaran HI Bank Jakarta, the underground terminus of the North–South line. Station facts and the timetable come
            from public sources; everything operational is generated by the simulator.
          </p>
        </CaseSection>

        <CaseSection id="world" title="One simulated world">
          <ul>
            <li><strong>Consistent by construction.</strong> One service owns live state; every view reads the same ordered stream.</li>
            <li><strong>Contract-first.</strong> REST and event contracts (OpenAPI 3.1 and AsyncAPI) change first; consumers follow.</li>
            <li><strong>Reproducible 3D assets.</strong> The station and its props are built by script and checked against a payload budget.</li>
            <li><strong>Public data only.</strong> No credentials, internal systems or confidential information.</li>
          </ul>
        </CaseSection>

        <CaseSection id="capabilities" title="What works today">
          <p>Implemented in Phase 1, for Bundaran HI Bank Jakarta:</p>
          <dl className="dl-grid">
            {CAPABILITIES.map(([k, v]) => (
              <div key={k} style={{ display: 'contents' }}>
                <dt>{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
        </CaseSection>

        <CaseSection id="architecture" title="Architecture">
          <p>
            Seven public repositories plus a private companion repo holding the shared contracts and a one-command Docker
            Compose stack. Live data travels one way:
          </p>
          <RouteDiagram label="Live data path from simulator to views" stops={ROUTE} />
          <p className="route-note">
            Commands travel back: dashboard → API → RabbitMQ → simulator, as request–reply with a two-second timeout.
            3D assets join separately: headless Blender and Tripo3D → glTF → viewer.
          </p>
          <h3>Repositories</h3>
          <dl className="dl-grid">
            {MRT3D_SIM.repos.map((r) => (
              <div key={r.name} style={{ display: 'contents' }}>
                <dt><ExternalLink href={`${MRT3D_SIM.org}/${r.name}`}>{r.name}</ExternalLink></dt>
                <dd>{r.role}</dd>
              </div>
            ))}
          </dl>
        </CaseSection>

        <CaseSection id="data-flow" title="Data flow">
          <p>
            The simulator publishes <code>snapshot</code> and <code>delta</code> events to a RabbitMQ topic exchange. The API
            caches the latest snapshot, stores reference data and alert history in PostgreSQL, and streams state over WebSocket.
            A gap in the sequence numbers or a simulator restart makes clients resync from a fresh snapshot, so no view drifts.
          </p>
          <p>
            Demo controls (speed, pause, time jump, day type, incidents) reach the simulator as commands. Time jumps rebuild the
            world deterministically from the same seed.
          </p>
        </CaseSection>

        <CaseSection id="stack" title="Technology choices">
          <p>
            Go only where the simulation and the API live; React + TypeScript on Vite for the two browser apps; static Astro
            sites for the landing page and the API reference. 3D assets come from headless Blender scripts and Tripo3D,
            optimized with gltf-transform. Code is MIT-licensed; documentation and generated assets are CC BY 4.0.
          </p>
        </CaseSection>

        <CaseSection id="status" title="Progress">
          <p>Actively developed. Phase 1 is complete; later phases are planned but parked.</p>
          <table className="tt">
            <caption className="sr-only">Development phases and their state</caption>
            <thead>
              <tr><th scope="col">Phase</th><th scope="col">Scope</th><th scope="col">State</th></tr>
            </thead>
            <tbody>
              {STATUS.map(([phase, scope, state]) => (
                <tr key={phase}>
                  <td className="when t-figure" data-label="Phase">{phase}</td>
                  <td className="what" data-label="Scope">{scope}</td>
                  <td className="status" data-label="State">{state}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </CaseSection>

        <CaseSection id="developer" title="Who builds it">
          <p>
            MRT3D Sim is designed and developed by <Link href="/" className="link">{SITE.name}</Link>, known online as{' '}
            {SITE.handle}, a Software Engineer in {SITE.location}. It explores real-time simulation, interactive 3D
            visualization, multi-service architecture and railway operations interfaces.
          </p>
          <ul>
            <li><ExternalLink href={SITE.github}>{SITE.handle} on GitHub</ExternalLink></li>
            <li><ExternalLink href={SITE.linkedin}>{SITE.name} on LinkedIn</ExternalLink></li>
            <li><Link href="/#experience" className="link">Experience</Link></li>
          </ul>
        </CaseSection>

        <CaseSection id="links" title="Sources">
          <ul>
            <li><ExternalLink href={MRT3D_SIM.org}>MRT3D Sim on GitHub</ExternalLink>: project overview and all public repositories</li>
            <li><ExternalLink href={`${MRT3D_SIM.org}/viewer`}>3D viewer source</ExternalLink></li>
            <li><ExternalLink href={`${MRT3D_SIM.org}/dashboard`}>Operations dashboard source</ExternalLink></li>
            <li><ExternalLink href={`${MRT3D_SIM.org}/simulator`}>Simulator source</ExternalLink></li>
          </ul>
          <p className="notice">{MRT3D_SIM.disclaimer}</p>
        </CaseSection>
      </CaseStudy>
    </>
  );
}
