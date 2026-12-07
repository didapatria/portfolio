import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // Project detail pages live under /projects/*; the list itself is a section of the home page.
  async redirects() {
    return [{ source: '/projects', destination: '/#work', permanent: false }];
  },
};

export default nextConfig;
