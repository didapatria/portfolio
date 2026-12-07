import Link from 'next/link';
import { ThemeToggle } from './ThemeToggle';

const LINKS = [
  { label: 'Work', href: '/#work' },
  { label: 'Experience', href: '/#experience' },
  { label: 'Contact', href: '/#contact' },
] as const;

export function Navbar() {
  return (
    <header className="site-header">
      <div className="page">
        <Link href="/" className="monogram" aria-label="Adinda Fadhil Patria, home">AFP</Link>
        <nav aria-label="Primary" className="site-nav">
          {LINKS.map(({ label, href }) => (
            <Link key={href} href={href} className="nav-link">{label}</Link>
          ))}
          <ThemeToggle />
        </nav>
      </div>
    </header>
  );
}
