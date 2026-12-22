import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { MRT3D_SIM } from '@/data/mrt3dSim';
import { SITE } from '@/lib/site';
import { ContactLink } from './ContactLink';

type WorkRow = {
  period: string;
  title: string;
  href?: string;
  note: string;
  provenance: string;
  stack: string;
  status: string;
  links?: { label: string; href: string }[];
  footnote?: number;
};

const FOOTNOTES = [
  { id: 'note-mrt3d', text: `${MRT3D_SIM.name}: ${MRT3D_SIM.disclaimer}` },
  { id: 'note-msd', text: 'MRT Station Dashboard: Concept/demo — not an official MRT Jakarta product. All operational data is simulated. An independent personal project, built independently of my contract role at PT MRT Jakarta (Perseroda).' },
];

const WORK: WorkRow[] = [
  {
    period: 'Nov 2026 – now',
    title: MRT3D_SIM.name,
    href: MRT3D_SIM.path,
    note: 'Browser-based 3D simulation of an MRT Jakarta station with a synchronized operations dashboard, sign-in service and CMS, built as a concept/demo.',
    footnote: 1,
    provenance: 'Independent',
    stack: 'Go, Rust, RabbitMQ, PostgreSQL, React Three Fiber, Docker',
    status: 'Live',
    links: [
      { label: 'Live site', href: MRT3D_SIM.live },
      { label: 'Source', href: MRT3D_SIM.org },
    ],
  },
  {
    period: 'May – Jun 2026',
    title: 'SIRAM',
    href: 'https://siram-rouge.vercel.app',
    note: 'Frontend for an IoT rainwater-management platform: sensor telemetry, Mapbox station maps, ECharts analytics, and a contract-first API layer with Zod schemas and MSW mocks.',
    provenance: 'Independent · for SFM',
    stack: 'React, TypeScript, Vite, TanStack Query, ECharts, Mapbox GL',
    status: 'Live',
  },
  {
    period: 'Apr – May 2026',
    title: 'MRT Station Dashboard',
    href: '/projects/mrt-station-dashboard',
    note: 'Full-stack station operations dashboard: 15 pages, incident lifecycle over SSE, RBAC, 127 Playwright E2E tests.',
    footnote: 2,
    provenance: 'Independent',
    stack: 'React 19, Vite, Express, Prisma, PostgreSQL',
    status: 'Live',
    links: [
      { label: 'Live demo', href: 'https://mrt-dashboard.didapatria.com' },
      { label: 'Source', href: 'https://github.com/didapatria/mrt-station-dashboard' },
    ],
  },
  {
    period: 'Apr 2024 – May 2026',
    title: 'Alturian Group systems',
    note: 'E-commerce, ERP, POS, loyalty, SaaS and mobile apps for retail customers. Code and details are confidential.',
    provenance: 'Employment',
    stack: 'Laravel, Vue.js, React, Angular, Ionic, MySQL',
    status: 'Confidential',
  },
  {
    period: 'Feb – Nov 2023',
    title: 'Ruas',
    note: 'Online exam monitoring system with ML-based proctoring: in-browser face detection with TensorFlow.js, and a Flask service running TensorFlow and OpenCV models.',
    provenance: 'Academic (thesis)',
    stack: 'React, Redux Toolkit, Tailwind CSS, Flask, TensorFlow',
    status: 'Source',
    links: [
      { label: 'Frontend repository', href: 'https://github.com/didapatria/fe_ruas_client' },
      { label: 'Backend repository', href: 'https://github.com/didapatria/be_ruas_server' },
    ],
  },
];

type Role = { period: string; title: string; bullets: string[]; stack?: string; current?: boolean };

const EXPERIENCE: { org: string; detail: string; roles: Role[] }[] = [
  {
    org: 'PT MRT Jakarta',
    detail: 'Jakarta',
    roles: [
      {
        period: 'May 2026 – now',
        title: 'Software Engineer (Contract)',
        bullets: [
          'Built a multi-application public engagement platform spanning a headless CMS backend, public website, admin dashboard, and community portal.',
          'Implemented role-based access, content publishing and moderation workflows, multilingual interfaces, and validated submission forms.',
          'Maintain and extend enterprise and public-facing applications, with contributions to automated testing, CI pipelines, and containerized builds.',
        ],
        stack: 'JavaScript, React.js, Redux Toolkit, RTK Query, Material UI, Node.js, Express.js, Strapi, PostgreSQL',
        current: true,
      },
    ],
  },
  {
    org: 'Alturian Group',
    detail: 'South Jakarta · Retail technology',
    roles: [
      {
        period: 'Jan – May 2026',
        title: 'Software Engineer Specialist',
        bullets: [
          'Designed and developed scalable web and hybrid mobile apps for retail operations.',
          'Built and maintained backend: RESTful APIs, scheduled jobs and automation (Laravel + SQL).',
          'Improved frontend maintainability and performance across multiple apps.',
          'Worked with QA, product and design to deliver production-ready solutions.',
        ],
        stack: 'Laravel, Vue.js, React, Angular, Ionic, TypeScript, Tailwind, MySQL',
      },
      {
        period: 'Apr 2024 – Jan 2026',
        title: 'Junior Software Engineer',
        bullets: [
          'Fullstack features across Laravel, Vue.js, Angular and Ionic.',
          'REST API integration and data-processing workflows for internal business systems.',
          'Automation: scheduled jobs, background workers, import/export modules.',
          'Debugging, maintenance and production support.',
        ],
        stack: 'Laravel, Vue.js, Angular, Ionic, MySQL',
      },
    ],
  },
];

const EDUCATION = [
  { period: '2019 – 2023', org: 'Universitas Pasundan', detail: 'Bachelor of Informatics Engineering · GPA 3.70 / 4.00 · MBKM independent study track, focus on frontend JavaScript' },
  { period: 'Feb – Jul 2022', org: 'Binar Academy', detail: 'Independent Study, Front-End JavaScript · Final score: Very Good · React.js, Tailwind CSS, Redux' },
];

// work = current and previous employment; side = independent and academic projects, verified in public repos.
// A tool can sit in both columns.
const SKILLS = [
  { area: 'Languages', work: 'JavaScript, TypeScript, PHP, SQL', side: 'TypeScript, Go, Rust, Python' },
  { area: 'Frontend', work: 'React, Vue.js, Angular, Redux Toolkit, RTK Query, Material UI, Vite, React Hook Form, i18next, Framer Motion, Tailwind CSS', side: 'Next.js, Astro, Vite, Zustand, TanStack Query, React Hook Form' },
  { area: 'Backend and APIs', work: 'Node.js, Express.js, Strapi (headless CMS), Laravel, REST APIs, Nodemailer, scheduled jobs and background workers', side: 'Go, Gin, Rust (Axum, tonic gRPC, Leptos), Flask, WebSocket, server-sent events, OpenAPI and AsyncAPI contracts' },
  { area: 'Data and messaging', work: 'PostgreSQL, MySQL, Sequelize, RabbitMQ (maintaining existing consumers)', side: 'Prisma ORM, RabbitMQ, event-driven services' },
  { area: '3D, maps and charts', work: '', side: 'Three.js, React Three Fiber, Drei, Blender (scripted assets), Leaflet, Mapbox GL JS, Apache ECharts' },
  { area: 'Mobile', work: 'Ionic Framework', side: '' },
  { area: 'Testing and validation', work: 'Vitest, Testing Library, Supertest, Zod; contributions to Playwright and Lighthouse CI workflows', side: 'Vitest, React Testing Library, Playwright, Supertest, Go testing, Zod, Mock Service Worker' },
  { area: 'Delivery and tooling', work: 'Git, GitHub, GitLab CI, Docker, Docker Compose, Nginx, ESLint, Prettier, Husky, OpenAPI and Swagger, Postman, Figma', side: 'Docker, Docker Compose, Caddy, GitHub Actions, GHCR, Git LFS, Vercel, Fly.io, Supabase' },
  { area: 'Machine learning', work: '', side: 'TensorFlow, TensorFlow.js, OpenCV (thesis)' },
  { area: 'AI-assisted workflow', work: '', side: 'Claude Code for development, Tripo3D for 3D asset generation' },
];

const CERTS = [
  { name: 'Master Laravel for Beginners & Intermediate', issuer: 'Udemy', date: 'Jun 2024' },
  { name: 'Vue – The Complete Guide (Router & Composition API)', issuer: 'Udemy', date: 'Jun 2024' },
  { name: 'Angular – The Complete Guide', issuer: 'Udemy', date: 'May 2024' },
  { name: 'Ionic – Build iOS, Android & Web Apps', issuer: 'Udemy', date: 'May 2024' },
  { name: "Next.js – The Complete Developer's Guide", issuer: 'Udemy', date: 'Apr 2024' },
  { name: 'Front-End JavaScript (SIB Kampus Merdeka)', issuer: 'Binar Academy', date: 'Aug 2022' },
];

function ProjectTitle({ row }: { row: WorkRow }) {
  if (!row.href) return <span className="row-title">{row.title}</span>;
  const external = row.href.startsWith('http');
  const inner = <>{row.title}<ArrowRight size={15} aria-hidden="true" /></>;
  return external
    ? <a href={row.href} className="row-title link" target="_blank" rel="noopener noreferrer">{inner}</a>
    : <Link href={row.href} className="row-title link">{inner}</Link>;
}

function SectionHead({ id, title, aside, minor }: { id: string; title: string; aside?: string; minor?: boolean }) {
  return (
    <div className={minor ? 'section-head minor' : 'section-head'}>
      <h2 id={id} className="t-section">{title}</h2>
      {aside && <p>{aside}</p>}
    </div>
  );
}

export function HomeContent() {
  return (
    <main id="main" className="page">
      <section className="masthead" aria-labelledby="name">
        <h1 id="name" className="t-display">Adinda Fadhil Patria</h1>
        <p className="masthead-role">
          {SITE.role} in Central{'\u00A0'}Jakarta, known online as <strong>{SITE.handle}</strong>.
        </p>
        <p className="t-lead">
          Software Engineer (contract) at PT MRT Jakarta, working across React frontends, Node.js backends and headless
          CMS platforms; before that, two years on retail systems at Alturian Group. Outside work I build and run{' '}
          <Link href={MRT3D_SIM.path} className="link" style={{ color: 'var(--ink)' }}>{MRT3D_SIM.name}</Link>, an
          independent 3D station simulation.
        </p>
        <ul className="contact-line" aria-label="Contact">
          <li><ContactLink to="email" /></li>
          <li><ContactLink to="github" /></li>
          <li><ContactLink to="linkedin" /></li>
        </ul>
      </section>

      <section id="work" aria-labelledby="work-title">
        <SectionHead id="work-title" title="Selected work" aside="Newest first" />
        <table className="tt">
          <caption className="sr-only">Selected projects with period, provenance, stack and status</caption>
          <thead>
            <tr>
              <th scope="col">Period</th>
              <th scope="col">Project</th>
              <th scope="col">Provenance</th>
              <th scope="col">Built with</th>
              <th scope="col">Status</th>
            </tr>
          </thead>
          <tbody>
            {WORK.map((row) => (
              <tr key={row.title}>
                <td className="when t-figure" data-label="Period">{row.period}</td>
                <td className="what" data-label="Project">
                  <ProjectTitle row={row} />
                  <span className="note">
                    {row.note}
                    {row.footnote && (
                      <sup className="fn"><a href={`#${FOOTNOTES[row.footnote - 1].id}`} aria-label={`Note ${row.footnote}`}>{row.footnote}</a></sup>
                    )}
                  </span>
                  {row.links && (
                    <span className="note row-links">
                      {row.links.map((l) => (
                        <a key={l.href} href={l.href} className="link" target="_blank" rel="noopener noreferrer">{l.label}</a>
                      ))}
                    </span>
                  )}
                </td>
                <td data-label="Provenance">{row.provenance}</td>
                <td data-label="Built with">{row.stack}</td>
                <td className="status" data-label="Status">{row.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <ol className="tt-notes" aria-label="Notes">
          {FOOTNOTES.map((n, i) => (
            <li key={n.id} id={n.id}><span className="t-figure">{i + 1}</span><span>{n.text}</span></li>
          ))}
        </ol>
      </section>

      <section id="experience" className="section" aria-labelledby="experience-title">
        <SectionHead id="experience-title" title="Experience" />
        <table className="tt">
          <caption className="sr-only">Employment history</caption>
          <thead>
            <tr>
              <th scope="col">Period</th>
              <th scope="col">Role</th>
              <th scope="col">Built with</th>
            </tr>
          </thead>
          {EXPERIENCE.map((org) => (
            <tbody key={org.org}>
              {org.roles.map((role, i) => (
                <tr key={role.title} className={i > 0 ? 'sub' : undefined}>
                  <td className={`when t-figure${role.current ? ' current' : ''}`} data-label="Period">{role.period}</td>
                  <td className="what" data-label="Role">
                    <span className="row-title">{role.title}</span>
                    <span className="note">{org.org} · {org.detail}</span>
                    <ul>{role.bullets.map((b) => <li key={b}>{b}</li>)}</ul>
                  </td>
                  <td data-label="Built with">{role.stack}</td>
                </tr>
              ))}
            </tbody>
          ))}
        </table>
      </section>

      <section id="skills" className="section minor" aria-labelledby="skills-title">
        <SectionHead id="skills-title" title="Tools I work with" aside="At work covers current and previous employment" minor />
        <table className="tt skills">
          <caption className="sr-only">Technologies used at work and in independent and academic projects</caption>
          <thead>
            <tr><th scope="col">Area</th><th scope="col">At work</th><th scope="col">Independent and academic projects</th></tr>
          </thead>
          <tbody>
            {SKILLS.map((s) => (
              <tr key={s.area}>
                <th scope="row" className="what">{s.area}</th>
                <td data-label="At work">{s.work || <span className="nil"><span aria-hidden="true">—</span><span className="sr-only">None</span></span>}</td>
                <td data-label="Projects">{s.side || <span className="nil"><span aria-hidden="true">—</span><span className="sr-only">None</span></span>}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <section id="education" className="section minor" aria-labelledby="education-title">
        <SectionHead id="education-title" title="Education" minor />
        <table className="tt">
          <caption className="sr-only">Education</caption>
          <thead>
            <tr><th scope="col">Period</th><th scope="col">Institution</th></tr>
          </thead>
          <tbody>
            {EDUCATION.map((e) => (
              <tr key={e.org}>
                <td className="when t-figure" data-label="Period">{e.period}</td>
                <td className="what" data-label="Institution">
                  <span className="row-title">{e.org}</span>
                  <span className="note">{e.detail}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <section id="certifications" className="section minor" aria-labelledby="certs-title">
        <SectionHead id="certs-title" title="Certifications" minor />
        <table className="tt">
          <caption className="sr-only">Certifications</caption>
          <thead>
            <tr><th scope="col">Date</th><th scope="col">Course</th><th scope="col">Issuer</th></tr>
          </thead>
          <tbody>
            {CERTS.map((c) => (
              <tr key={c.name}>
                <td className="when t-figure" data-label="Date">{c.date}</td>
                <td className="what" data-label="Course">{c.name}</td>
                <td data-label="Issuer">{c.issuer}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </main>
  );
}
