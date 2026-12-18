import Link from 'next/link';
import ExpertCallout from '@/components/ExpertCallout';
import MedidasSelector from '@/components/tools/MedidasSelector';

export const metadata = {
  title: 'Selector de Medidas de Intervención NOM-035',
  description: 'Identifique las acciones de intervención psicosocial más adecuadas según el nivel organizacional. Herramienta basada en la metodología de la NOM-035-STPS-2018.',
  alternates: { canonical: '/herramientas/selector-medidas-intervencion/' },
  openGraph: { url: '/herramientas/selector-medidas-intervencion/' },
};

export default function MedidasPage() {
  return (
    <div>
      <section className="hero-section">
        <div className="container">
          <nav className="breadcrumb" aria-label="Ruta de navegación">
            <Link href="/">Inicio</Link><span className="breadcrumb-sep">/</span>
            <Link href="/herramientas/">Herramientas</Link><span className="breadcrumb-sep">/</span>
            <span>Selector de Medidas de Intervención</span>
          </nav>
          <div className="technical-sidebar">
            <h1>Selector de Medidas de Intervención Psicosocial NOM-035</h1>
            <p style={{ fontSize: '1.15rem', color: 'var(--text-muted)', maxWidth: '700px', marginBottom: 0 }}>
              Una vez que el diagnóstico NOM-035 identifica factores de riesgo, la pregunta inmediata es: ¿qué acciones concretas debemos tomar? Esta herramienta organiza las intervenciones recomendadas según el nivel de impacto (organizacional, grupal o individual).
            </p>
          </div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container" style={{ maxWidth: '900px' }}>
          <div className="tool-container">
            <MedidasSelector />
          </div>

          <div style={{ marginTop: '3rem' }}>
            <h2>Los tres niveles de intervención en la NOM-035</h2>
            <p>
              La investigación en salud ocupacional y la propia metodología de la NOM-035 reconocen tres niveles de intervención sobre los factores de riesgo psicosocial, que deben activarse de forma coordinada para obtener resultados sostenibles:
            </p>

            <h3>Nivel Organizacional: Cambiar el Sistema</h3>
            <p>
              Es la intervención de mayor impacto y la que la norma prioriza. Actúa sobre las condiciones estructurales que generan el riesgo: la política de prevención, el diseño de los puestos, la cultura del liderazgo, las cargas de trabajo y los mecanismos de comunicación. Sin cambios a este nivel, las intervenciones individuales tienen efectos limitados y temporales.
            </p>

            <h3>Nivel Grupal: Fortalecer los Equipos</h3>
            <p>
              Actúa sobre la dinámica de los equipos y la relación entre sus miembros: talleres de liderazgo, programas de comunicación efectiva, desarrollo de habilidades de trabajo en equipo y protocolos de resolución de conflictos. Es un nivel de transición entre los cambios sistémicos y la atención individual.
            </p>

            <h3>Nivel Individual: Apoyar a la Persona</h3>
            <p>
              Proporciona recursos al trabajador ya afectado: orientación psicológica, programas de manejo del estrés, canalización a servicios de salud y seguimiento personalizado. Es necesario e importante, pero insuficiente por sí solo si las condiciones organizacionales que generaron el daño no se modifican.
            </p>

            <ExpertCallout
              text="Talentoría diseña programas de intervención psicosocial que integran los tres niveles de actuación, priorizados según los resultados específicos del diagnóstico NOM-035 de cada empresa y el presupuesto disponible del área de RH."
              linkText="Diseñar el programa de intervención con Talentoría"
              variant="banner"
            />

            <div style={{ marginTop: '2rem', padding: '2rem', background: 'var(--bg-soft)', borderRadius: '8px' }}>
              <h3 style={{ marginTop: 0 }}>Más herramientas</h3>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
                {[
                  ['Checklist de Inspección', '/herramientas/checklist-inspeccion-stps/'],
                  ['Test de Liderazgo', '/herramientas/test-liderazgo-positivo/'],
                  ['Evaluador de Carga', '/herramientas/evaluador-carga-trabajo/'],
                  ['Calculadora de Rotación', '/herramientas/calculadora-costo-rotacion/'],
                ].map(([label, href]) => (
                  <Link key={href} href={href} className="btn btn-outline" style={{ textAlign: 'center' }}>{label}</Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
