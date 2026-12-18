import Link from 'next/link';
import ExpertCallout from '@/components/ExpertCallout';
import JornadaCalc from '@/components/tools/JornadaCalc';

export const metadata = {
  title: 'Evaluador de Cumplimiento de Jornada Laboral LFT',
  description: 'Verifique si las horas ordinarias y extra de su empresa cumplen con los límites de la Ley Federal del Trabajo. Herramienta interactiva gratuita con diagnóstico inmediato.',
  alternates: { canonical: '/herramientas/evaluador-jornada-laboral/' },
  openGraph: { url: '/herramientas/evaluador-jornada-laboral/' },
};

export default function JornadaPage() {
  return (
    <div>
      <section className="hero-section">
        <div className="container">
          <nav className="breadcrumb" aria-label="Ruta de navegación">
            <Link href="/">Inicio</Link><span className="breadcrumb-sep">/</span>
            <Link href="/herramientas/">Herramientas</Link><span className="breadcrumb-sep">/</span>
            <span>Evaluador de Jornada Laboral</span>
          </nav>
          <div className="technical-sidebar">
            <h1>Evaluador de Cumplimiento de Jornada Laboral</h1>
            <p style={{ fontSize: '1.15rem', color: 'var(--text-muted)', maxWidth: '700px', marginBottom: 0 }}>
              La jornada excesiva es uno de los factores de riesgo psicosocial más frecuentes en México y uno de los que generan mayor riesgo legal. Verifique si las condiciones de jornada en su empresa están dentro de los límites establecidos por la Ley Federal del Trabajo.
            </p>
          </div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container" style={{ maxWidth: '900px' }}>
          <div className="tool-container">
            <JornadaCalc />
          </div>

          <div style={{ marginTop: '3rem' }}>
            <h2>Límites legales de la jornada en México</h2>
            <p>
              La <strong>Ley Federal del Trabajo</strong> establece los siguientes límites máximos de jornada ordinaria: <strong>8 horas diarias</strong> para jornada diurna (entre las 6:00 y las 20:00 horas), 7 horas para nocturna y 7.5 horas para mixta. La semana ordinaria no puede superar las <strong>48 horas</strong>.
            </p>
            <p>
              Las horas extra están permitidas pero con límites estrictos: <strong>máximo 3 horas por día</strong> y no más de 3 veces por semana, con pago del doble del salario ordinario. Si las horas extra superan estos límites, el recargo sube al triple. Y si las horas extra son habituales y sistemáticas, constituyen un factor de riesgo psicosocial que la NOM-035 obliga a reportar y corregir.
            </p>

            <h2>Jornada excesiva como factor de riesgo NOM-035</h2>
            <p>
              Más allá del cumplimiento de la LFT, la <Link href="/factores-riesgo/jornada-y-vida-personal/">NOM-035 reconoce la jornada excesiva</Link> como un factor de riesgo psicosocial independiente. Una empresa puede estar dentro de los límites legales y aun así generar un riesgo psicosocial si los trabajadores perciben que no tienen tiempo para recuperarse, que el trabajo interfiere con su vida personal o que las horas extra son implícitamente obligatorias.
            </p>

            <ExpertCallout
              text="Si su evaluación indica exceso de horas, Talentoría puede ayudarle a identificar las causas raíz operativas y diseñar un plan de redistribución de cargas que cumpla tanto con la LFT como con los requerimientos de la NOM-035."
              linkText="Consultar el análisis de jornada con Talentoría"
              variant="banner"
            />

            <div style={{ marginTop: '2rem', padding: '2rem', background: 'var(--bg-soft)', borderRadius: '8px' }}>
              <h3 style={{ marginTop: 0 }}>Más herramientas</h3>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
                {[
                  ['Evaluador de Carga', '/herramientas/evaluador-carga-trabajo/'],
                  ['Calculadora de Rotación', '/herramientas/calculadora-costo-rotacion/'],
                  ['Test de Liderazgo', '/herramientas/test-liderazgo-positivo/'],
                  ['Selector de Medidas', '/herramientas/selector-medidas-intervencion/'],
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
