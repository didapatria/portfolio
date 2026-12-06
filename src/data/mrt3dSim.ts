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
  org: 'https://github.com/mrt3d-sim',
  period: 'Nov 2026 – Present',
  title: 'MRT3D Sim — 3D Railway Station Simulation',
  subtitle: 'Browser-Based 3D Railway Station Simulation & Live Operations Dashboard',
  status: 'In development · Phase 1 complete',
  metaDescription:
    'MRT3D Sim is an independent browser-based 3D simulation of an MRT Jakarta station with a synchronized operations dashboard, developed by Adinda Fadhil Patria (didapatria).',
  summary:
    'A browser-based 3D simulation of an MRT Jakarta station with a live operations dashboard. Trains run on both platforms to the real public timetable, crowds build up at peak hours, and every train, platform and facility can be clicked for live stats, crowding and alerts. The 3D view and the dashboard stay in sync because both read one simulated world.',
  cardDescription:
    'Independent personal project: a browser-based 3D MRT Jakarta station simulation with a synchronized operations dashboard. Trains follow the public timetable, crowds build at peak hours, and both views read one simulated world. Concept/demo — not an official MRT Jakarta product; all operational data is simulated.',
  disclaimer:
    'MRT3D Sim is an independent personal concept/demo project and is not an official product of PT MRT Jakarta (Perseroda). All operational data is simulated.',
  stack: ['Go', 'Gin', 'RabbitMQ', 'PostgreSQL', 'WebSocket', 'React', 'TypeScript', 'React Three Fiber', 'Vite', 'Astro', 'Blender'],
  keywords: [
    'MRT3D Sim',
    '3D railway station simulation',
    'interactive 3D visualization',
    'operations dashboard',
    'real-time simulation',
    'React Three Fiber',
    'Go',
  ],
  repos: [
    { name: 'simulator', language: 'Go',         role: 'Headless tick-based station world: trains, platform crowds, facilities and incidents on the public timetable.' },
    { name: 'api',       language: 'Go',         role: 'Go + Gin service: REST reference data, alert history in PostgreSQL, WebSocket live stream and demo controls.' },
    { name: 'viewer',    language: 'TypeScript', role: 'React Three Fiber 3D view of the station with live trains, crowds, clickable stats and incidents.' },
    { name: 'dashboard', language: 'TypeScript', role: 'React + Vite operations panel: headway, platform load, facility status, alert feed and demo controls.' },
    { name: 'assets',    language: 'TypeScript', role: 'Scripted 3D asset pipeline: headless Blender station shell, Tripo3D props, gltf-transform optimization.' },
    { name: 'web',       language: 'TypeScript', role: 'Static Astro landing page (ID/EN): project overview, station facts and architecture.' },
    { name: 'api-docs',  language: 'TypeScript', role: 'Astro Starlight + Scalar reference for the REST API and WebSocket events.' },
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
    sameAs: [MRT3D_SIM.org],
    creator: { '@id': ENTITY_ID.person },
    author: { '@id': ENTITY_ID.person },
    creativeWorkStatus: 'In development',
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
