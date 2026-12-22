import type { MetadataRoute } from 'next';
import { absoluteUrl } from '@/lib/site';
import { MRT3D_SIM } from '@/data/mrt3dSim';

// No lastModified: there is no reliable per-page modification date to report.
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: absoluteUrl('/'), priority: 1 },
    { url: MRT3D_SIM.url, priority: 0.8 },
    { url: absoluteUrl('/projects/mrt-station-dashboard'), priority: 0.8 },
  ];
}
