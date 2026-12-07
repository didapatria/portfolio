import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { MRT3D_SIM } from '@/data/mrt3dSim';
import { SITE } from '@/lib/site';

type WorkRow = {
  period: string;
  title: string;
  href?: string;
  note: string;
  provenance: string;
  stack: string;
  status: string;
  current?: boolean;
  extra?: { label: string; href: string };
};

const WORK: WorkRow[] = [
  {
    period: 'Nov 2026 – now',
    title: MRT3D_SIM.name,
    href: MRT3D_SIM.path,
    note: 'Browser-based 3D simulation of an MRT Jakarta station with a synchronized operations dashboard. Concept/demo, not an official PT MRT Jakarta product; all operational data is simulated.',
    provenance: 'Independent',
    stack: 'Go, Gin, RabbitMQ, PostgreSQL, React Three Fiber',
    status: 'In development',
    current: true,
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
    href: '/mrt',
    note: 'Full-stack station operations dashboard: 15 pages, incident lifecycle over SSE, RBAC, 127 Playwright E2E tests. Independent project, not an official PT MRT Jakarta product.',
    provenance: 'Independent',
    stack: 'React 19, Vite, Express, Prisma, PostgreSQL',
    status: 'Live',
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
    href: 'https://github.com/didapatria/fe_ruas_client',
    note: 'Online exam monitoring with ML-based proctoring: face and gaze tracking with TensorFlow.',
    provenance: 'Academic (thesis)',
    stack: 'React, Redux Toolkit, Python Flask, TensorFlow',
    status: 'Source',
    extra: { label: 'Backend source', href: 'https://github.com/didapatria/be_ruas_server' },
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
        bullets: ['Building internal enterprise applications.'],
        stack: 'React.js, Redux, Express.js, TypeScript, PostgreSQL, Material UI',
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

const SKILLS = [
  { label: 'Frontend', items: 'React 19, Next.js, Angular, Vue.js, TypeScript, JavaScript, Redux, Tailwind CSS, Material UI, Framer Motion' },
  { label: 'Backend', items: 'Node.js, Express.js, Laravel, PHP, REST APIs, Prisma ORM' },
  { label: 'Infrastructure', items: 'Docker, GitHub Actions, Fly.io, Vercel, Supabase, PostgreSQL, MySQL' },
  { label: 'Testing', items: 'Playwright, Vitest, React Testing Library, Supertest' },
  { label: 'Mobile', items: 'Ionic Framework' },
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
        <p className="t-lead">
          Fullstack engineer in South Jakarta, known online as <strong>{SITE.handle}</strong>. Software Engineer (contract)
          at PT MRT Jakarta; before that, two years on retail systems at Alturian Group. Currently building{' '}
          <Link href={MRT3D_SIM.path} className="link" style={{ color: 'var(--ink)' }}>{MRT3D_SIM.name}</Link>, an
          independent 3D station simulation.
        </p>
        <ul className="contact-line" aria-label="Contact">
          <li><a href="mailto:didapatria3@gmail.com" className="link">didapatria3@gmail.com</a></li>
          <li><a href={SITE.github} className="link" target="_blank" rel="me noopener noreferrer">GitHub</a></li>
          <li><a href={SITE.linkedin} className="link" target="_blank" rel="me noopener noreferrer">LinkedIn</a></li>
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
                  <span className="note">{row.note}</span>
                  {row.extra && (
                    <span className="note"><a href={row.extra.href} className="link" target="_blank" rel="noopener noreferrer">{row.extra.label}</a></span>
                  )}
                </td>
                <td data-label="Provenance">{row.provenance}</td>
                <td data-label="Built with">{row.stack}</td>
                <td className={`status${row.current ? ' current' : ''}`} data-label="Status">{row.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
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
        <SectionHead id="skills-title" title="Tools I work with" minor />
        <dl className="dl-grid">
          {SKILLS.map((s) => (
            <div key={s.label} style={{ display: 'contents' }}>
              <dt>{s.label}</dt>
              <dd>{s.items}</dd>
            </div>
          ))}
        </dl>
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
