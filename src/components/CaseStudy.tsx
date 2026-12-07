import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export type Fact = { label: string; value: React.ReactNode };
export type Stop = { stop: string; via?: React.ReactNode; does: string; terminus?: boolean };

export function CaseStudy({
  title, lead, facts, toc, children,
}: {
  title: string;
  lead: React.ReactNode;
  facts: Fact[];
  toc: { id: string; title: string }[];
  children: React.ReactNode;
}) {
  return (
    <main id="main" className="page">
      <nav aria-label="Breadcrumb" className="case-top">
        <Link href="/#work" className="link-arrow link"><ArrowLeft size={14} aria-hidden="true" />Selected work</Link>
      </nav>
      <article>
        <header className="case-head">
          <h1 className="t-title">{title}</h1>
          <p className="t-lead">{lead}</p>
        </header>
        <div className="case-grid">
          <aside className="case-toc" aria-label="On this page">
            <p>On this page</p>
            <ol>
              {toc.map((t) => <li key={t.id}><a href={`#${t.id}`}>{t.title}</a></li>)}
            </ol>
          </aside>
          <div className="case-body">
            <section aria-label="Project facts">
              <dl className="dl-grid title-block">
                {facts.map((f) => (
                  <div key={f.label} style={{ display: 'contents' }}>
                    <dt>{f.label}</dt>
                    <dd>{f.value}</dd>
                  </div>
                ))}
              </dl>
            </section>
            {children}
          </div>
        </div>
      </article>
    </main>
  );
}

export function CaseSection({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section aria-labelledby={id}>
      <h2 id={id} className="t-section">{title}</h2>
      <div className="prose">{children}</div>
    </section>
  );
}

export function RouteDiagram({ label, stops }: { label: string; stops: Stop[] }) {
  return (
    <ol className="route" aria-label={label}>
      {stops.map((s) => (
        <li key={s.stop} className={s.terminus ? 'terminus' : undefined}>
          <span className="stop">{s.stop}</span>
          {s.via && <span className="via">{s.via}</span>}
          <span className="does">{s.does}</span>
        </li>
      ))}
    </ol>
  );
}

export function ExternalLink({ href, children }: { href: string; children: React.ReactNode }) {
  return <a href={href} className="link" target="_blank" rel="noopener noreferrer">{children}</a>;
}
