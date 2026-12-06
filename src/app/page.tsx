import type { Metadata } from 'next';
import { HomeContent } from '@/components/HomeContent';
import { JsonLd } from '@/components/JsonLd';
import { SITE, ENTITY_ID, absoluteUrl } from '@/lib/site';

export const metadata: Metadata = {
  alternates: { canonical: '/' },
};

const PROFILE_NODE = {
  '@type': 'ProfilePage',
  '@id': ENTITY_ID.profile,
  url: absoluteUrl('/'),
  name: `${SITE.name} (${SITE.handle}) — Portfolio`,
  inLanguage: 'en',
  isPartOf: { '@id': ENTITY_ID.website },
  mainEntity: { '@id': ENTITY_ID.person },
  about: { '@id': ENTITY_ID.person },
} as const;

export default function HomePage() {
  return (
    <>
      <JsonLd graph={[PROFILE_NODE]} />
      <HomeContent />
    </>
  );
}
