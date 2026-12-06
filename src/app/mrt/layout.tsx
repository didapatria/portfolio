import type { Metadata } from 'next';
import { BASE_OPEN_GRAPH } from '@/lib/site';

const TITLE = 'MRT Jakarta Dashboard — Case Study';
const DESCRIPTION = 'Case study: a full-stack station operations platform built on contract for PT MRT Jakarta — real-time SSE, incident management, RBAC and 127 Playwright E2E tests.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: '/mrt' },
  openGraph: { ...BASE_OPEN_GRAPH, title: TITLE, description: DESCRIPTION, url: '/mrt', type: 'article', images: '/opengraph-image' },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION, images: '/twitter-image' },
};

export default function MrtLayout({ children }: { children: React.ReactNode }) {
  return children;
}
