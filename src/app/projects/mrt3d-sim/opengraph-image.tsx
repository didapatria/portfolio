import { ImageResponse } from 'next/og';

export const alt = 'MRT3D Sim — Browser-Based 3D Railway Station Simulation. Personal project by didapatria.';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

// Text-only metadata card in the site's timetable palette; not an application screenshot.
export default async function OG() {
  const rows = [
    ['Provenance', 'Independent personal project by didapatria'],
    ['Status', 'In development · Phase 1 complete'],
    ['Built with', 'Go · RabbitMQ · WebSocket · React Three Fiber'],
  ];
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', background: '#f6f6f3', color: '#141414', display: 'flex', flexDirection: 'column', padding: '60px 72px', fontFamily: 'system-ui, sans-serif' }}>
        <div style={{ display: 'flex', fontSize: 100, fontWeight: 700, letterSpacing: -4, lineHeight: 1 }}>MRT3D Sim</div>
        <div style={{ display: 'flex', fontSize: 36, color: '#45453f', marginTop: 16 }}>Browser-Based 3D Railway Station Simulation</div>
        <div style={{ display: 'flex', flexDirection: 'column', marginTop: 'auto', borderTop: '6px solid #141414' }}>
          {rows.map(([k, v]) => (
            <div key={k} style={{ display: 'flex', fontSize: 26, padding: '12px 0', borderBottom: '1px solid #d3d3cc' }}>
              <span style={{ width: 220, fontWeight: 700 }}>{k}</span>
              <span style={{ color: k === 'Status' ? '#b8301c' : '#45453f' }}>{v}</span>
            </div>
          ))}
          <div style={{ display: 'flex', fontSize: 20, color: '#66665f', marginTop: 14 }}>Concept/demo · not an official MRT Jakarta product · all operational data simulated</div>
        </div>
      </div>
    ),
    { ...size },
  );
}
