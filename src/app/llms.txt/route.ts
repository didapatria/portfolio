import { SITE, absoluteUrl } from '@/lib/site';
import { MRT3D_SIM } from '@/data/mrt3dSim';

export const dynamic = 'force-static';

export function GET() {
  const body = `# ${SITE.name} (${SITE.handle})

> Portfolio of ${SITE.name}, known online as ${SITE.handle}: a ${SITE.role} based in ${SITE.location}.

Currently Software Engineer (Contract) at PT MRT Jakarta, building and maintaining enterprise and public-facing applications with JavaScript, React, Node.js, Express.js, Strapi and PostgreSQL. Previously two years on retail systems at Alturian Group. Outside work: Go, Rust, distributed systems and browser-based 3D simulation through ${MRT3D_SIM.name}.

## Pages

- [Portfolio home](${absoluteUrl('/')}): experience, skills and projects
- [${MRT3D_SIM.name}](${MRT3D_SIM.url}): ${MRT3D_SIM.subtitle}
- [MRT Station Dashboard case study](${absoluteUrl('/projects/mrt-station-dashboard')}): independent full-stack station operations dashboard, live as a read-only demo at https://mrt-dashboard.didapatria.com. ${MRT3D_SIM.disclaimer}

## Profiles

- [GitHub](${SITE.github})
- [LinkedIn](${SITE.linkedin})

## ${MRT3D_SIM.name}

${MRT3D_SIM.summary}

Independent personal project developed by ${SITE.name} (${SITE.handle}). Status: ${MRT3D_SIM.status}.
Stack: ${MRT3D_SIM.stack.join(', ')}.
Live: ${MRT3D_SIM.live}
Source: ${MRT3D_SIM.org}

${MRT3D_SIM.disclaimer}
`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
