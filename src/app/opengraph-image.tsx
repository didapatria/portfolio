import { ImageResponse } from 'next/og';

export const alt = 'Adinda Fadhil Patria (didapatria) — Full-stack Software Engineer, Central Jakarta';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

// Text-only card in the site's timetable palette (paper, ink, signal red).
export default async function OG() {
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', background: '#f6f6f3', color: '#141414', display: 'flex', flexDirection: 'column', padding: '64px 72px', fontFamily: 'system-ui, sans-serif' }}>
        <div style={{ display: 'flex', fontSize: 26, fontWeight: 700 }}>AFP</div>
        <div style={{ display: 'flex', flexDirection: 'column', marginTop: 'auto' }}>
          <div style={{ display: 'flex', fontSize: 104, fontWeight: 700, letterSpacing: -4, lineHeight: 1 }}>Adinda Fadhil Patria</div>
          <div style={{ display: 'flex', fontSize: 34, color: '#45453f', marginTop: 20 }}>Full-stack Software Engineer · Central Jakarta · didapatria</div>
        </div>
        <div style={{ display: 'flex', borderTop: '6px solid #141414', marginTop: 44, paddingTop: 18, fontSize: 24, color: '#45453f', justifyContent: 'space-between' }}>
          <span>Selected work · Experience · Case studies</span>
          <span style={{ color: '#141414', fontWeight: 600 }}>didapatria.vercel.app</span>
        </div>
      </div>
    ),
    { ...size },
  );
}
