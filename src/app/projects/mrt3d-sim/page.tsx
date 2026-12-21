import type { Metadata } from 'next';
import Image from 'next/image';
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
  { id: 'overview', title: 'What it is' },
  { id: 'capabilities', title: 'What you can do' },
  { id: 'architecture', title: 'Architecture' },
  { id: 'accounts', title: 'Accounts and content' },
  { id: 'hosting', title: 'Hosting' },
  { id: 'built', title: 'What I built' },
  { id: 'learned', title: 'What I learned' },
  { id: 'status', title: 'Progress' },
  { id: 'links', title: 'Links' },
];

const CAPABILITIES = [
  ['Walk the station in 3D', 'Bundaran HI from the street entrances through the ticket hall to the platforms and inside the trains, with light that follows the simulated time of day.'],
  ['Follow the trains', 'Trains run on both tracks to the public weekday and weekend timetable. By default the simulation runs at the current time in Jakarta.'],
  ['Click for live numbers', 'Every train, platform and facility opens its own figures and active alerts.'],
  ['Watch from the control room', 'The dashboard shows headway, platform load, facilities and alerts. An alert links to the same escalator or lift in 3D.'],
  ['Control the simulation', 'A signed-in operator can pause, speed up to 60×, jump to a time, and start or clear incidents. Everybody else watches live or plays a recording.'],
] as const;

const ROUTE = [
  { stop: 'Simulator', via: 'Go', does: 'The single owner of live state. Advances the world tick by tick and publishes changes, plus a full snapshot every five seconds.' },
  { stop: 'RabbitMQ', via: 'topic exchange and command queue', does: 'Carries events to the API and control commands back to the simulator.' },
  { stop: 'API', via: 'Go, Gin and PostgreSQL', does: 'Keeps the latest state in memory, streams it over WebSocket, serves reference data and stores alert history.' },
  { stop: '3D view and operations dashboard', via: 'React Three Fiber · React and Vite', does: 'Both render the same ordered stream, so they agree by construction.', terminus: true },
];

const HOSTING = [
  ['Server', 'One small VPS runs the whole system with Docker Compose.'],
  ['Entry', 'Caddy is the only service with open ports. It handles certificates, security headers and routing; the database and the broker sit in a network with no way out.'],
  ['Images', 'Each repository builds its own image in GitHub Actions when its main branch is green and publishes it to GHCR. Nothing is compiled on the server.'],
  ['Updates', 'An update pulls exact image versions and dumps the database first, so it can be rolled back.'],
  ['Backups', 'The database is dumped every night, checked and copied to Cloudflare R2.'],
] as const;

const STATUS = [
  ['0', 'Research, requirements, architecture and design system', 'Done'],
  ['1', 'Bundaran HI: station, entrances, train interiors, dashboard, sign-in, CMS and hosting', 'Live'],
  ['2', 'Dukuh Atas, the interchange station', 'Parked'],
  ['3', 'The full North–South line', 'Parked'],
] as const;

function Shot({ file, alt, caption }: { file: string; alt: string; caption: string }) {
  return (
    <figure className="shot">
      <Image src={`${MRT3D_SIM.path}/${file}`} alt={alt} width={1280} height={800} sizes="(max-width: 900px) 100vw, 760px" />
      <figcaption>{caption}</figcaption>
    </figure>
  );
}

export default function Mrt3dSimPage() {
  return (
    <>
      <JsonLd graph={MRT3D_SIM_NODES} />
      <CaseStudy
        title={MRT3D_SIM.name}
        lead={MRT3D_SIM.subtitle}
        toc={TOC}
        facts={[
          { label: 'Live', value: <ExternalLink href={MRT3D_SIM.live}>mrt3d.didapatria.com</ExternalLink> },
          { label: 'Source', value: <><ExternalLink href={MRT3D_SIM.org}>github.com/mrt3d-sim</ExternalLink> · {MRT3D_SIM.repos.length} public repositories, MIT</> },
          { label: 'Status', value: MRT3D_SIM.status },
          { label: 'Period', value: <span className="t-figure">{MRT3D_SIM.period}</span> },
          { label: 'Provenance', value: <>Independent personal project by <Link href="/" className="link">{SITE.name}</Link> ({SITE.handle})</> },
          { label: 'Built with', value: MRT3D_SIM.stack.join(', ') },
        ]}
      >
        <p className="notice">{MRT3D_SIM.disclaimer}</p>

        <CaseSection id="overview" title="What it is">
          <p>{MRT3D_SIM.summary}</p>
          <p>
            The engineering question behind it: how do you keep two very different views of a live system, a 3D scene and an
            operations panel, consistent without each computing its own version of the truth? Station facts and the timetable
            come from public sources, with a citation for each fact. Everything operational is generated by the simulator, and
            nothing connects to a real operator.
          </p>
          <Shot
            file="viewer-overview.png"
            alt="3D view of the whole simulated station: transparent walls show the platforms, two trains, escalators and passengers, above a chart of track occupancy"
            caption="The 3D view, playing a recording. The interface is in Indonesian here; English is one click away."
          />
        </CaseSection>

        <CaseSection id="capabilities" title="What you can do">
          <dl className="dl-grid">
            {CAPABILITIES.map(([k, v]) => (
              <div key={k} style={{ display: 'contents' }}>
                <dt>{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
          <Shot
            file="dashboard.png"
            alt="Operations dashboard: waiting passengers, departures, punctuality and facilities at the top, a track occupancy chart, an alert for an escalator out of service, and simulation controls"
            caption="The operations dashboard with one escalator out of service."
          />
          <Shot
            file="viewer-incident.png"
            alt="3D view of the platform: the same escalator glows red under a warning marker, and an alert names it in words"
            caption="The same kind of incident, seen from the platform in 3D."
          />
        </CaseSection>

        <CaseSection id="architecture" title="Architecture">
          <p>
            Nine public repositories, each with one main framework, and a private one for the shared contracts and the
            deployment. Live data travels one way:
          </p>
          <RouteDiagram label="Live data path from simulator to views" stops={ROUTE} />
          <p className="route-note">
            Commands travel back from the dashboard through the API and RabbitMQ to the simulator, as request and reply with a
            two-second timeout.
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

        <CaseSection id="accounts" title="Accounts and content">
          <p>
            Watching needs no account. Sign-in exists only where a person can change something: the simulation controls and the
            content admin. One Rust service, <code>auth</code>, handles it for every app. It signs short-lived tokens that the
            API and the CMS verify themselves with its public keys, and it checks roles and permissions. There is no sign-up;
            accounts are made by an owner or by invitation, and people can link a Google account.
          </p>
          <p>
            The second Rust service, <code>cms</code>, holds the landing page texts in both languages. It checks every draft,
            publishes releases that never change, and commits each one to the landing page repository. Its admin also manages
            accounts, over gRPC to <code>auth</code>.
          </p>
          <Shot
            file="sign-in.png"
            alt="Sign-in page: the project mark and a still of the station on the left, the form with a username, a password and a Google button on the right"
            caption="Sign-in, served by the auth service."
          />
          <Shot
            file="cms-editor.png"
            alt="Content editor: Indonesian and English versions of a text side by side, with a list of the two problems that block publishing"
            caption="The CMS editor names the problems that block publishing."
          />
        </CaseSection>

        <CaseSection id="hosting" title="Hosting">
          <dl className="dl-grid">
            {HOSTING.map(([k, v]) => (
              <div key={k} style={{ display: 'contents' }}>
                <dt>{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
        </CaseSection>

        <CaseSection id="built" title="What I built">
          <p>
            I made the product decisions, the architecture and the design, and I review and run the result. Most of the code
            was written with AI coding agents (Claude Code), working from requirements, contracts and decision records that I
            approve. The scope runs from the 3D asset scripts to the backups:
          </p>
          <ul>
            <li>A deterministic simulator: the same seed, day type and commands always give the same run.</li>
            <li>REST, event and gRPC contracts that change first; the services generate their types from them.</li>
            <li>A 3D station built by script, so it can be rebuilt and checked against a size budget.</li>
            <li>An identity service with rotating sessions, rate limits and an audit log that cannot be edited.</li>
            <li>A hosted stack with rollback, nightly backups and a tested restore.</li>
          </ul>
        </CaseSection>

        <CaseSection id="learned" title="What I learned">
          <ul>
            <li><strong>One writer keeps views honest.</strong> Because only the simulator computes state, keeping two interfaces in sync became a delivery problem: numbered changes, and a fresh snapshot after any gap.</li>
            <li><strong>Boring messaging is enough.</strong> RabbitMQ covers events and commands at this volume. I wrote down why Kafka would not help, and what would change that.</li>
            <li><strong>A cookie domain is a security boundary.</strong> The session cookie reaches every host under its domain, so the project has a subdomain of its own and nothing else lives below it.</li>
            <li><strong>Going live changes the work.</strong> Least-privilege database and broker accounts, limits behind a proxy, and restores mattered more than new features.</li>
            <li><strong>Some parts are larger than the need.</strong> For a handful of accounts and one page, a ready identity provider and a git-based CMS would do. I built both to learn how the pieces work, and the READMEs say so.</li>
          </ul>
        </CaseSection>

        <CaseSection id="status" title="Progress">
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

        <CaseSection id="links" title="Links">
          <ul>
            {MRT3D_SIM.apps.map((a) => <li key={a.href}><ExternalLink href={a.href}>{a.name}</ExternalLink></li>)}
            <li><ExternalLink href={MRT3D_SIM.org}>Source on GitHub</ExternalLink></li>
          </ul>
          <p>
            Code is MIT-licensed; documentation, screenshots and generated assets are CC BY 4.0. MRT Jakarta names and station
            names belong to their owners.
          </p>
        </CaseSection>
      </CaseStudy>
    </>
  );
}
