import Link from 'next/link';
import { SITE } from '@/lib/site';
import { MRT3D_SIM } from '@/data/mrt3dSim';
import { ContactLink } from './ContactLink';

export function Footer() {
  return (
    <footer id="contact" className="site-footer">
      <div className="page">
        <div className="footer-grid">
          <div>
            <h2>Contact</h2>
            <p style={{ margin: 0, fontSize: 18, fontWeight: 600 }}>
              <ContactLink to="email" />
            </p>
            <p style={{ margin: '8px 0 0', color: 'var(--ink-3)', fontSize: 15 }}>{SITE.location}</p>
          </div>
          <div>
            <h2>Profiles</h2>
            <ul>
              <li><ContactLink to="github" /></li>
              <li><ContactLink to="linkedin" /></li>
            </ul>
          </div>
          <div>
            <h2>Case studies</h2>
            <ul>
              <li><Link href={MRT3D_SIM.path} className="link">{MRT3D_SIM.name}</Link></li>
              <li><Link href="/projects/mrt-station-dashboard" className="link">MRT Station Dashboard</Link></li>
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
