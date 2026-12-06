import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  env: {
    NEXT_PUBLIC_BUILD_SHA:
      process.env.VERCEL_GIT_COMMIT_SHA ?? process.env.NEXT_PUBLIC_BUILD_SHA ?? 'dev',
    NEXT_PUBLIC_BUILD_DATE: new Date().toISOString().split('T')[0],
  },
  // Project detail pages live under /projects/*; the list itself is a section of the home page.
  async redirects() {
    return [{ source: '/projects', destination: '/#projects', permanent: false }];
  },
};

export default nextConfig;
