import { SITE, absoluteUrl } from '@/lib/site';
import { MRT3D_SIM } from '@/data/mrt3dSim';

export const dynamic = 'force-static';

export function GET() {
  const body = `# ${SITE.name} (${SITE.handle})

> Portfolio of ${SITE.name}, known online as ${SITE.handle}: a ${SITE.jobTitle} based in ${SITE.location}.

## Pages

- [Portfolio home](${absoluteUrl('/')}): experience, skills and projects
- [${MRT3D_SIM.name}](${MRT3D_SIM.url}): ${MRT3D_SIM.subtitle}
- [MRT Station Dashboard case study](${absoluteUrl('/mrt')}): independent full-stack station operations dashboard (not an official PT MRT Jakarta product)

## Profiles

- [GitHub](${SITE.github})
- [LinkedIn](${SITE.linkedin})

## ${MRT3D_SIM.name}

${MRT3D_SIM.summary}

Independent personal project developed by ${SITE.name} (${SITE.handle}). Status: ${MRT3D_SIM.status}.
Stack: ${MRT3D_SIM.stack.join(', ')}.
Source: ${MRT3D_SIM.org}

${MRT3D_SIM.disclaimer}
`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
