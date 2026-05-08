import Link from 'next/link';

const Footer = () => {
  const currentYear = new Date().getFullYear();
  return (
    <footer style={{ backgroundColor: 'var(--primary)', color: 'white', padding: '4rem 0 2rem' }}>
      <div className="container" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '3rem', marginBottom: '3rem' }}>
        <div>
          <h3 style={{ color: 'white', marginBottom: '1rem', fontSize: '1.25rem', marginTop: 0 }}>
            Equilibrio<span style={{ color: 'var(--accent)' }}>Work</span>
          </h3>
          <p style={{ fontSize: '0.9rem', opacity: 0.8, marginBottom: '1rem', color: 'white', maxWidth: 'none' }}>
            Portal de referencia técnica sobre la NOM-035-STPS-2018 y la prevención de riesgos psicosociales en México.
          </p>
          <p style={{ fontSize: '0.8rem', opacity: 0.6, marginBottom: 0, color: 'white', maxWidth: 'none' }}>
            Elaborado con el respaldo técnico de los especialistas de{' '}
            <a href="https://talentoria.com/nom-035/" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--accent)', textDecoration: 'underline' }}>
              Talentoría
            </a>.
          </p>
        </div>

        <div>
          <h4 style={{ color: 'var(--accent)', marginBottom: '1.25rem', fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.1em', marginTop: 0 }}>NOM-035</h4>
          <ul style={{ listStyle: 'none', padding: 0 }}>
            {[
              ['Obligaciones del Patrón', '/nom-035/obligaciones-patronales/'],
              ['Guías de Referencia', '/nom-035/guias-referencia-oficiales/'],
              ['Inspecciones STPS', '/nom-035/inspecciones-stps-protocolo/'],
              ['Multas y Sanciones', '/nom-035/multas-sanciones-incumplimiento/'],
              ['Política de Prevención', '/nom-035/politica-prevencion-riesgos-modelo/'],
            ].map(([label, href]) => (
              <li key={href} style={{ marginBottom: '0.6rem' }}>
                <Link href={href} style={{ fontSize: '0.85rem', opacity: 0.75, color: 'white', transition: 'opacity 0.2s' }}>
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 style={{ color: 'var(--accent)', marginBottom: '1.25rem', fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.1em', marginTop: 0 }}>Contenido</h4>
          <ul style={{ listStyle: 'none', padding: 0 }}>
            {[
              ['Factores de Riesgo', '/factores-riesgo/carga-de-trabajo/'],
              ['Entorno Favorable', '/entorno-favorable/sentido-de-pertenencia/'],
              ['Salud Mental', '/salud-mental/estres-laboral-cronico/'],
              ['Herramientas', '/herramientas/'],
              ['Blog y Artículos', '/blog/'],
            ].map(([label, href]) => (
              <li key={href} style={{ marginBottom: '0.6rem' }}>
                <Link href={href} style={{ fontSize: '0.85rem', opacity: 0.75, color: 'white' }}>
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 style={{ color: 'var(--accent)', marginBottom: '1.25rem', fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.1em', marginTop: 0 }}>Legal</h4>
          <ul style={{ listStyle: 'none', padding: 0 }}>
            {[
              ['Aviso de Privacidad', '/legal/aviso-privacidad/'],
              ['Términos de Uso', '/legal/terminos-uso/'],
            ].map(([label, href]) => (
              <li key={href} style={{ marginBottom: '0.6rem' }}>
                <Link href={href} style={{ fontSize: '0.85rem', opacity: 0.75, color: 'white' }}>
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div style={{ borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '1.5rem', textAlign: 'center' }}>
        <p style={{ fontSize: '0.78rem', opacity: 0.4, margin: 0, color: 'white', maxWidth: 'none' }}>
          © {currentYear} EquilibrioWork.net — Sitio informativo independiente. Contenido con fines educativos y de orientación general.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
