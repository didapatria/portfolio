export function JsonLd({ graph }: { graph: readonly object[] }) {
  // Escape "<" so content can never close the script tag (Next.js JSON-LD guidance).
  const json = JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c');
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}
