import type { Metadata } from 'next';

export const SITE = {
  url: 'https://didapatria.vercel.app',
  name: 'Adinda Fadhil Patria',
  handle: 'didapatria',
  jobTitle: 'Software Engineer',
  location: 'Central Jakarta, Indonesia',
  github: 'https://github.com/didapatria',
  linkedin: 'https://www.linkedin.com/in/didapatria',
} as const;

export const absoluteUrl = (path: string) => `${SITE.url}${path}`;

export const ENTITY_ID = {
  person: absoluteUrl('/#person'),
  website: absoluteUrl('/#website'),
  profile: absoluteUrl('/#profile'),
} as const;

export const BASE_OPEN_GRAPH = {
  siteName: SITE.name,
  locale: 'en_US',
} satisfies Metadata['openGraph'];

export const PERSON_NODE = {
  '@type': 'Person',
  '@id': ENTITY_ID.person,
  name: SITE.name,
  alternateName: [SITE.handle, 'Dida'],
  jobTitle: SITE.jobTitle,
  description: `${SITE.name}, known online as ${SITE.handle}, is a Software Engineer in ${SITE.location} building web applications, backend systems and internal platforms.`,
  url: absoluteUrl('/'),
  homeLocation: {
    '@type': 'Place',
    address: { '@type': 'PostalAddress', addressLocality: 'Central Jakarta', addressRegion: 'Jakarta', addressCountry: 'ID' },
  },
  sameAs: [SITE.github, SITE.linkedin],
} as const;

export const WEBSITE_NODE = {
  '@type': 'WebSite',
  '@id': ENTITY_ID.website,
  url: absoluteUrl('/'),
  name: SITE.name,
  alternateName: SITE.handle,
  inLanguage: 'en',
  creator: { '@id': ENTITY_ID.person },
  author: { '@id': ENTITY_ID.person },
} as const;
