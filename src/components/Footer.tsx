import Link from 'next/link';
import { SITE } from '@/lib/site';
import { MRT3D_SIM } from '@/data/mrt3dSim';

const EMAIL = 'didapatria3@gmail.com';

export function Footer() {
  return (
    <footer id="contact" className="site-footer">
      <div className="page">
        <div className="footer-grid">
          <div>
            <h2>Contact</h2>
            <p style={{ margin: 0, fontSize: 18, fontWeight: 600 }}>
              <a href={`mailto:${EMAIL}`} className="link">{EMAIL}</a>
            </p>
            <p style={{ margin: '8px 0 0', color: 'var(--ink-3)', fontSize: 15 }}>{SITE.location}</p>
          </div>
          <div>
            <h2>Profiles</h2>
            <ul>
              <li><a href={SITE.github} className="link" rel="me noopener noreferrer" target="_blank">GitHub · {SITE.handle}</a></li>
              <li><a href={SITE.linkedin} className="link" rel="me noopener noreferrer" target="_blank">LinkedIn · {SITE.handle}</a></li>
            </ul>
          </div>
          <div>
            <h2>Case studies</h2>
            <ul>
              <li><Link href={MRT3D_SIM.path} className="link">{MRT3D_SIM.name}</Link></li>
              <li><Link href="/mrt" className="link">MRT Station Dashboard</Link></li>
            </ul>
          </div>
        </div>
        <p className="footer-meta">
          © {new Date().getFullYear()} {SITE.name} ({SITE.handle}) ·{' '}
          <a href="https://github.com/didapatria/portfolio" className="link" rel="noopener noreferrer" target="_blank">Source of this site</a>
        </p>
      </div>
    </footer>
  );
}
