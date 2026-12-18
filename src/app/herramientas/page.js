import Link from 'next/link';

export const metadata = {
  title: '8 Herramientas Gratuitas sobre NOM-035 en México',
  description: 'Calculadoras, evaluadores y autoevaluaciones gratuitas sobre la NOM-035-STPS-2018. Diagnostique factores de riesgo, verifique cumplimiento y planifique intervenciones psicosociales.',
  alternates: { canonical: '/herramientas/' },
  openGraph: { url: '/herramientas/' },
};

const tools = [
  {
    emoji: '💰',
    title: 'Calculadora de Costo de Rotación',
    description: 'Calcule el impacto financiero real de cada baja voluntaria. Un argumento contundente para invertir en bienestar.',
    href: '/herramientas/calculadora-costo-rotacion/',
    tag: 'RH y Finanzas',
  },
  {
    emoji: '📋',
    title: 'Selector de Guía de Referencia',
    description: '¿Guía II o Guía III? Determine en segundos qué instrumento de diagnóstico corresponde a cada uno de sus centros de trabajo.',
    href: '/herramientas/selector-guia-referencia/',
    tag: 'Cumplimiento',
  },
  {
    emoji: '✅',
    title: 'Checklist de Inspección STPS',
    description: 'Evalúe su nivel de preparación ante una visita de la STPS con los 10 elementos documentales críticos de la NOM-035.',
    href: '/herramientas/checklist-inspeccion-stps/',
    tag: 'Inspecciones',
  },
  {
    emoji: '📄',
    title: 'Generador de Política de Prevención',
    description: 'Obtenga una estructura base para su Política de Prevención de Riesgos Psicosociales personalizada con el nombre de su empresa.',
    href: '/herramientas/generador-politica-prevencion/',
    tag: 'Documentación',
  },
  {
    emoji: '⏱️',
    title: 'Evaluador de Jornada Laboral',
    description: 'Verifique si las horas ordinarias y extra de su empresa cumplen con los límites de la Ley Federal del Trabajo.',
    href: '/herramientas/evaluador-jornada-laboral/',
    tag: 'Cumplimiento LFT',
  },
  {
    emoji: '🧭',
    title: 'Test de Liderazgo Positivo',
    description: 'Micro-test de autoevaluación en 5 dimensiones de liderazgo relacionadas directamente con los dominios de la NOM-035.',
    href: '/herramientas/test-liderazgo-positivo/',
    tag: 'Liderazgo',
  },
  {
    emoji: '📊',
    title: 'Evaluador de Carga de Trabajo',
    description: 'Calcule el índice de saturación de un puesto o equipo e identifique si existe riesgo crítico de sobrecarga psicosocial.',
    href: '/herramientas/evaluador-carga-trabajo/',
    tag: 'Factores de Riesgo',
  },
  {
    emoji: '🎯',
    title: 'Selector de Medidas de Intervención',
    description: 'Identifique las acciones preventivas más adecuadas según el nivel de intervención requerido: organizacional, grupal o individual.',
    href: '/herramientas/selector-medidas-intervencion/',
    tag: 'Intervención',
  },
];

export default function HerramientasPage() {
  return (
    <div>
      {/* Hero */}
      <section className="hero-section">
        <div className="container">
          <div className="technical-sidebar">
            <span className="tag tag-accent" style={{ marginBottom: '1rem', display: 'inline-block' }}>
              Acceso Gratuito
            </span>
            <h1>Herramientas Interactivas sobre NOM-035</h1>
            <p style={{ fontSize: '1.2rem', color: 'var(--text-muted)', maxWidth: '700px', marginBottom: '2rem' }}>
              Ocho instrumentos de diagnóstico, evaluación y cumplimiento diseñados con la lógica real de la norma. Gratuitos, sin registro, listos para usar en este momento.
            </p>
            <p style={{ color: 'var(--text-light)', fontSize: '0.9rem', margin: 0 }}>
              ⚠️ Estas herramientas tienen propósito orientativo. Para diagnósticos formales con validez ante la STPS, consulte un especialista certificado.
            </p>
          </div>
        </div>
      </section>

      {/* Tools grid */}
      <section className="section-padding bg-white">
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1.5rem' }}>
            {tools.map((tool) => (
              <Link key={tool.href} href={tool.href} className="card" style={{ display: 'block', textDecoration: 'none' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
                  <span style={{ fontSize: '2rem' }}>{tool.emoji}</span>
                  <span className="tag tag-soft">{tool.tag}</span>
                </div>
                <h2 style={{ fontSize: '1.1rem', marginTop: 0, marginBottom: '0.75rem', color: 'var(--primary)' }}>
                  {tool.title}
                </h2>
                <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginBottom: '1.25rem' }}>
                  {tool.description}
                </p>
                <span style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--secondary)', textTransform: 'uppercase', letterSpacing: '0.05em', fontFamily: 'var(--font-ui)' }}>
                  Usar herramienta →
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-soft">
        <div className="container" style={{ maxWidth: '700px', textAlign: 'center' }}>
          <h2 style={{ marginTop: 0 }}>¿Necesita un diagnóstico formal?</h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '1.05rem', marginBottom: '2rem' }}>
            Estas herramientas son un excelente punto de partida, pero el cumplimiento certificado de la NOM-035 requiere un proceso formal con evidencias documentadas. El equipo de{' '}
            <a href="https://talentoria.com/nom-035/" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--secondary)', fontWeight: 700, textDecoration: 'underline' }}>
              Talentoría
            </a>{' '}
            ofrece diagnósticos certificados adaptados al tamaño y sector de su empresa.
          </p>
          <a href="https://talentoria.com/nom-035/" target="_blank" rel="noopener noreferrer" className="btn btn-primary">
            Conocer el servicio profesional
          </a>
        </div>
      </section>
    </div>
  );
}
