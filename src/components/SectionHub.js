import Link from 'next/link';
import ExpertCallout from '@/components/ExpertCallout';

/**
 * Pagina hub de seccion: agrupa las paginas hija de un pilar tematico.
 * Existe para que /nom-035/, /factores-riesgo/, /salud-mental/ y
 * /entorno-favorable/ dejen de devolver 404 y concentren la autoridad
 * interna de sus hijas.
 */
export default function SectionHub({
  tag,
  title,
  introduction,
  note,
  basePath,
  children: pages,
  calloutText,
}) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: title,
    description: introduction,
    url: `https://equilibriowork.net${basePath}`,
    inLanguage: 'es-MX',
    isPartOf: { '@type': 'WebSite', name: 'EquilibrioWork', url: 'https://equilibriowork.net' },
    hasPart: pages.map((p) => ({
      '@type': 'WebPage',
      name: p.title,
      description: p.description,
      url: `https://equilibriowork.net${p.href}`,
    })),
  };

  return (
    <div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* Hero */}
      <section className="hero-section">
        <div className="container">
          <nav className="breadcrumb" aria-label="Navegación de migas de pan">
            <Link href="/">Inicio</Link>
            <span className="breadcrumb-sep" aria-hidden="true">/</span>
            <span style={{ color: 'var(--text-muted)' }}>{title}</span>
          </nav>

          <div className="technical-sidebar">
            <span className="tag tag-accent" style={{ marginBottom: '1rem', display: 'inline-block' }}>
              {tag}
            </span>
            <h1>{title}</h1>
            <p style={{ fontSize: '1.2rem', color: 'var(--text-muted)', maxWidth: '780px', marginBottom: note ? '2rem' : 0 }}>
              {introduction}
            </p>
            {note && (
              <p style={{ color: 'var(--text-light)', fontSize: '0.9rem', margin: 0 }}>{note}</p>
            )}
          </div>
        </div>
      </section>

      {/* Paginas de la seccion */}
      <section className="section-padding bg-white">
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1.5rem' }}>
            {pages.map((p) => (
              <Link key={p.href} href={p.href} className="card" style={{ display: 'block', textDecoration: 'none' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
                  <span style={{ fontSize: '2rem' }}>{p.emoji}</span>
                  <span className="tag tag-soft">{p.tag}</span>
                </div>
                <h2 style={{ fontSize: '1.1rem', marginTop: 0, marginBottom: '0.75rem', color: 'var(--primary)' }}>
                  {p.title}
                </h2>
                <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginBottom: '1.25rem' }}>
                  {p.description}
                </p>
                <span style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--secondary)', textTransform: 'uppercase', letterSpacing: '0.05em', fontFamily: 'var(--font-ui)' }}>
                  Leer el análisis →
                </span>
              </Link>
            ))}
          </div>

          <div style={{ marginTop: '3rem' }}>
            <ExpertCallout text={calloutText} variant="banner" />
          </div>

          <p style={{ marginTop: '2.5rem', color: 'var(--text-muted)' }}>
            ¿Prefiere empezar por un diagnóstico rápido? Revise las{' '}
            <Link href="/herramientas/">herramientas gratuitas de EquilibrioWork</Link> o los{' '}
            <Link href="/blog/">artículos del blog</Link>.
          </p>
        </div>
      </section>
    </div>
  );
}
