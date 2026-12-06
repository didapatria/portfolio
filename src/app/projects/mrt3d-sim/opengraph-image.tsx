import { ImageResponse } from 'next/og';

export const alt = 'MRT3D Sim — Browser-Based 3D Railway Station Simulation. Personal project by didapatria.';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

// Text-only metadata card in the site's brand colors; not an application screenshot.
export default async function OG() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%', height: '100%', background: '#09090b', color: '#fafafa',
          display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
          padding: '72px 80px', fontFamily: 'system-ui, -apple-system, sans-serif', position: 'relative',
        }}
      >
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 4, background: 'linear-gradient(90deg, #3b82f6 0%, transparent 100%)' }} />

        <div style={{ display: 'flex', gap: 12 }}>
          {['Personal Project', 'In Development'].map((t) => (
            <span key={t} style={{ fontFamily: 'monospace', fontSize: 18, letterSpacing: 2, color: '#3b82f6', textTransform: 'uppercase', border: '1px solid #1e3a8a', borderRadius: 4, padding: '6px 12px' }}>
              {t}
            </span>
          ))}
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          <span style={{ fontSize: 104, fontWeight: 700, letterSpacing: -4, lineHeight: 1 }}>MRT3D Sim</span>
          <span style={{ fontSize: 38, color: '#a1a1aa', fontWeight: 500, letterSpacing: -1 }}>
            Browser-Based 3D Railway Station Simulation
          </span>
          <span style={{ fontFamily: 'monospace', fontSize: 22, color: '#71717a', letterSpacing: 1 }}>
            Go · React Three Fiber · RabbitMQ · WebSocket
          </span>
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid #27272a', paddingTop: 24 }}>
          <span style={{ fontFamily: 'monospace', fontSize: 18, color: '#fafafa', letterSpacing: 1.5 }}>by didapatria</span>
          <span style={{ fontFamily: 'monospace', fontSize: 16, color: '#71717a', letterSpacing: 1 }}>
            Concept/demo · not an official MRT Jakarta product
          </span>
        </div>
      </div>
    ),
    { ...size },
  );
}
