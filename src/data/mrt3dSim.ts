// Single source for MRT3D Sim: project card, detail page, metadata, JSON-LD and /llms.txt.
// Facts come from the public READMEs in https://github.com/mrt3d-sim — update here when they change.
import { absoluteUrl, ENTITY_ID } from '@/lib/site';

const path = '/projects/mrt3d-sim';

export const MRT3D_SIM = {
  name: 'MRT3D Sim',
  path,
  url: absoluteUrl(path),
  ids: {
    webpage: absoluteUrl(`${path}#webpage`),
    project: absoluteUrl(`${path}#project`),
    breadcrumb: absoluteUrl(`${path}#breadcrumb`),
  },
  live: 'https://mrt3d.didapatria.com',
  org: 'https://github.com/mrt3d-sim',
  period: 'Nov 2026 – Present',
  title: 'MRT3D Sim — 3D Railway Station Simulation',
  subtitle: 'Browser-Based 3D Railway Station Simulation & Live Operations Dashboard',
  status: 'Live · Phase 1 complete',
  metaDescription:
    'MRT3D Sim is a live, browser-based 3D simulation of an MRT Jakarta station with a synchronized operations dashboard, an independent concept/demo by Adinda Fadhil Patria (didapatria).',
  summary:
    'A browser-based 3D simulation of an MRT Jakarta station with a live operations dashboard. Trains run on both platforms to the public timetable, crowds build up at peak hours, and every train, platform and facility can be clicked for live numbers and alerts. The 3D view and the dashboard stay in sync because both read one simulated world.',
  cardDescription:
    'Independent personal project: a browser-based 3D MRT Jakarta station simulation with a synchronized operations dashboard. Concept/demo — not an official MRT Jakarta product. All operational data is simulated.',
  disclaimer: 'Concept/demo — not an official MRT Jakarta product. All operational data is simulated.',
  stack: ['Go', 'Gin', 'Rust', 'Axum', 'Leptos', 'gRPC (tonic)', 'RabbitMQ', 'PostgreSQL', 'WebSocket', 'React', 'TypeScript', 'React Three Fiber', 'Vite', 'Astro', 'Blender', 'Docker', 'Caddy'],
  keywords: [
    'MRT3D Sim',
    '3D railway station simulation',
    'interactive 3D visualization',
    'operations dashboard',
    'real-time simulation',
    'React Three Fiber',
    'Go',
    'Rust',
  ],
  apps: [
    { name: 'Landing page', href: 'https://mrt3d.didapatria.com' },
    { name: '3D view', href: 'https://3d.mrt3d.didapatria.com' },
    { name: 'Operations dashboard', href: 'https://dash.mrt3d.didapatria.com' },
    { name: 'API reference', href: 'https://docs.mrt3d.didapatria.com' },
  ],
  repos: [
    { name: 'simulator', language: 'Go',         role: 'Headless station world in one-second ticks: trains, crowds, facilities and incidents on the public timetable. The only owner of live state.' },
    { name: 'api',       language: 'Go',         role: 'Gin service: ordered WebSocket stream, REST reference data, alert history in PostgreSQL, and control commands for signed-in operators.' },
    { name: 'auth',      language: 'Rust',       role: 'Axum and tonic identity service: sign-in with a username or Google, roles and permissions, invitations, signed tokens and an audit log.' },
    { name: 'cms',       language: 'Rust',       role: 'Axum and Leptos content service: drafts, checks and releases for the landing page, plus the admin for accounts and roles.' },
    { name: 'viewer',    language: 'TypeScript', role: 'React Three Fiber 3D station: entrances, ticket hall, platforms, train interiors, crowds, time of day and incidents.' },
    { name: 'dashboard', language: 'TypeScript', role: 'React and Vite operations panel: headway, platform load, facilities, alerts, and simulation controls.' },
    { name: 'web',       language: 'TypeScript', role: 'Static Astro landing page in Indonesian and English, built from the content that the CMS publishes.' },
    { name: 'api-docs',  language: 'TypeScript', role: 'Astro Starlight and Scalar reference for the REST, event and gRPC interfaces.' },
    { name: 'assets',    language: 'TypeScript', role: 'Scripted 3D asset pipeline: headless Blender station shell, Tripo3D props, gltf-transform optimization.' },
  ],
} as const;

export const MRT3D_SIM_NODES = [
  {
    '@type': 'CreativeWork',
    '@id': MRT3D_SIM.ids.project,
    name: MRT3D_SIM.name,
    headline: MRT3D_SIM.subtitle,
    description: `${MRT3D_SIM.summary} ${MRT3D_SIM.disclaimer}`,
    abstract: MRT3D_SIM.cardDescription,
    url: MRT3D_SIM.url,
    sameAs: [MRT3D_SIM.live, MRT3D_SIM.org],
    image: absoluteUrl(`${path}/viewer-overview.png`),
    creator: { '@id': ENTITY_ID.person },
    author: { '@id': ENTITY_ID.person },
    creativeWorkStatus: 'Published',
    inLanguage: 'en',
    keywords: MRT3D_SIM.keywords,
    hasPart: MRT3D_SIM.repos.map((r) => ({
      '@type': 'SoftwareSourceCode',
      name: `MRT3D Sim ${r.name}`,
      description: r.role,
      codeRepository: `${MRT3D_SIM.org}/${r.name}`,
      programmingLanguage: r.language,
      license: 'https://opensource.org/licenses/MIT',
      author: { '@id': ENTITY_ID.person },
    })),
  },
  {
    '@type': 'WebPage',
    '@id': MRT3D_SIM.ids.webpage,
    url: MRT3D_SIM.url,
    name: MRT3D_SIM.title,
    description: MRT3D_SIM.metaDescription,
    inLanguage: 'en',
    isPartOf: { '@id': ENTITY_ID.website },
    about: { '@id': MRT3D_SIM.ids.project },
    mainEntity: { '@id': MRT3D_SIM.ids.project },
    author: { '@id': ENTITY_ID.person },
    breadcrumb: { '@id': MRT3D_SIM.ids.breadcrumb },
  },
  {
    '@type': 'BreadcrumbList',
    '@id': MRT3D_SIM.ids.breadcrumb,
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: absoluteUrl('/') },
      { '@type': 'ListItem', position: 2, name: MRT3D_SIM.name, item: MRT3D_SIM.url },
    ],
  },
] as const;
