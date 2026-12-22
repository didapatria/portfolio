import type { Metadata } from 'next';
import { BASE_OPEN_GRAPH } from '@/lib/site';

const TITLE = 'MRT Station Dashboard — Case Study';
const DESCRIPTION = 'Case study of MRT Station Dashboard, an independent full-stack station operations dashboard by Adinda Fadhil Patria (didapatria): real-time SSE incidents, RBAC and 127 Playwright E2E tests. Not an official PT MRT Jakarta product.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: '/projects/mrt-station-dashboard' },
  openGraph: { ...BASE_OPEN_GRAPH, title: TITLE, description: DESCRIPTION, url: '/projects/mrt-station-dashboard', type: 'article', images: '/opengraph-image' },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION, images: '/twitter-image' },
};

export default function MrtLayout({ children }: { children: React.ReactNode }) {
  return children;
}
