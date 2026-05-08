import Link from 'next/link';

export default function PillarTemplate({
  category,
  categoryLink,
  title,
  introduction,
  children,
  tools,
  relatedLinks = [],
  jsonLd = null,
}) {
  return (
    <article>
      {/* JSON-LD for this article */}
      {jsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      )}

      {/* Hero / Header */}
      <section className="bg-soft hero-section">
        <div className="container">
          {/* Breadcrumb */}
          <nav className="breadcrumb" aria-label="Navegación de migas de pan">
            <Link href="/">Inicio</Link>
            <span className="breadcrumb-sep" aria-hidden="true">/</span>
            <Link href={categoryLink}>{category}</Link>
            <span className="breadcrumb-sep" aria-hidden="true">/</span>
            <span style={{ color: 'var(--text-muted)' }}>{title}</span>
          </nav>

          <div className="technical-sidebar animate-fade-in">
            <h1>{title}</h1>
            <p style={{ fontSize: '1.2rem', color: 'var(--text-muted)', maxWidth: '780px', marginBottom: 0 }}>
              {introduction}
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="section-padding bg-white">
        <div className="container">
          <div
            className="pillar-grid"
            style={{
              display: 'grid',
              gridTemplateColumns: 'minmax(0, 1fr) 320px',
              gap: '4rem',
              alignItems: 'start',
            }}
          >
            {/* Left: Content */}
            <div className="deep-content">
              {children}

              {/* Tool (if provided, shows at end of content on mobile) */}
              {tools && (
                <div className="pillar-tool-mobile" style={{ marginTop: '3rem' }}>
                  <span className="tool-label">Herramienta Interactiva</span>
                  {tools}
                </div>
              )}
            </div>

            {/* Right: Sidebar */}
            <aside className="pillar-sidebar">
              <div style={{ position: 'sticky', top: '88px', display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                {/* Tool (desktop) */}
                {tools && (
                  <div className="pillar-tool-desktop tool-container">
                    <span className="tool-label">Herramienta Técnica</span>
                    {tools}
                  </div>
                )}

                {/* Related Links */}
                {relatedLinks.length > 0 && (
                  <div style={{ borderTop: '2px solid var(--accent)', paddingTop: '1.5rem' }}>
                    <h4 style={{
                      fontSize: '0.75rem',
                      textTransform: 'uppercase',
                      letterSpacing: '0.1em',
                      color: 'var(--secondary)',
                      marginBottom: '1rem',
                      marginTop: 0,
                      fontFamily: 'var(--font-ui)',
                    }}>
                      Análisis Relacionados
                    </h4>
                    <ul style={{ listStyle: 'none', padding: 0 }}>
                      {relatedLinks.map((link) => (
                        <li key={link.href} style={{ marginBottom: '0.75rem' }}>
                          <Link
                            href={link.href}
                            style={{
                              fontSize: '0.88rem',
                              color: 'var(--primary)',
                              fontFamily: 'var(--font-ui)',
                              display: 'flex',
                              alignItems: 'center',
                              gap: '6px',
                              transition: 'color 0.2s',
                            }}
                          >
                            <span style={{ color: 'var(--accent)', fontWeight: 700 }}>→</span>
                            {link.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Category nav */}
                <div style={{ background: 'var(--bg-soft)', borderRadius: '8px', padding: '1.5rem' }}>
                  <h4 style={{
                    fontSize: '0.75rem',
                    textTransform: 'uppercase',
                    letterSpacing: '0.1em',
                    color: 'var(--text-muted)',
                    marginBottom: '1rem',
                    marginTop: 0,
                    fontFamily: 'var(--font-ui)',
                  }}>
                    Explorar más herramientas
                  </h4>
                  <Link
                    href="/herramientas/"
                    className="btn-institutional"
                    style={{ width: '100%', display: 'block', textAlign: 'center' }}
                  >
                    Ver todas las herramientas
                  </Link>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <style>{`
        @media (max-width: 1024px) {
          .pillar-grid {
            grid-template-columns: 1fr !important;
            gap: 0 !important;
          }
          .pillar-sidebar {
            order: -1;
            margin-bottom: 2rem;
          }
          .pillar-sidebar > div {
            position: static !important;
            flex-direction: row;
            flex-wrap: wrap;
            gap: 1rem;
          }
          .pillar-tool-desktop { display: none !important; }
          .pillar-tool-mobile { display: block !important; }
        }
        @media (min-width: 1025px) {
          .pillar-tool-mobile { display: none !important; }
          .pillar-tool-desktop { display: block !important; }
        }
      `}</style>
    </article>
  );
}
