import Link from 'next/link';
import ExpertCallout from '@/components/ExpertCallout';
import CargaEvaluator from '@/components/tools/CargaEvaluator';

export const metadata = {
  title: 'Evaluador de Densidad de Carga de Trabajo',
  description: 'Calcule el índice de saturación de carga de trabajo en su equipo y detecte si existe riesgo psicosocial por sobrecarga. Herramienta gratuita basada en la metodología NOM-035.',
  alternates: { canonical: '/herramientas/evaluador-carga-trabajo/' },
  openGraph: { url: '/herramientas/evaluador-carga-trabajo/' },
};

export default function CargaEvaluatorPage() {
  return (
    <div>
      <section className="hero-section">
        <div className="container">
          <nav className="breadcrumb" aria-label="Ruta de navegación">
            <Link href="/">Inicio</Link><span className="breadcrumb-sep">/</span>
            <Link href="/herramientas/">Herramientas</Link><span className="breadcrumb-sep">/</span>
            <span>Evaluador de Carga de Trabajo</span>
          </nav>
          <div className="technical-sidebar">
            <h1>Evaluador de Densidad de Carga de Trabajo</h1>
            <p style={{ fontSize: '1.15rem', color: 'var(--text-muted)', maxWidth: '700px', marginBottom: 0 }}>
              La sobrecarga cuantitativa es el factor de riesgo psicosocial más frecuentemente detectado en las evaluaciones NOM-035 en México. Este evaluador calcula el índice de saturación de un puesto o equipo para identificar si existe un desequilibrio crítico entre las demandas y los recursos disponibles.
            </p>
          </div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container" style={{ maxWidth: '900px' }}>
          <div className="tool-container">
            <CargaEvaluator />
          </div>

          <div style={{ marginTop: '3rem' }}>
            <h2>¿Qué mide el índice de saturación?</h2>
            <p>
              El <strong>índice de saturación</strong> es una aproximación simplificada a la relación entre las demandas de trabajo (número y complejidad de tareas) y el tiempo disponible para realizarlas. Un índice alto indica una discrepancia significativa que, si se mantiene de forma sostenida, activa la respuesta de estrés crónico descrita en la literatura psicológica y reconocida por la <Link href="/nom-035/guias-referencia-oficiales/">NOM-035</Link>.
            </p>
            <p>
              Este evaluador es una herramienta orientativa de auto-reflexión, no un instrumento de diagnóstico clínico. Su propósito es facilitar conversaciones entre líderes y colaboradores sobre la distribución del trabajo y detectar señales de alerta que justifiquen una evaluación más formal mediante las Guías de Referencia de la norma.
            </p>

            <h2>¿Qué hacer cuando el índice es alto?</h2>
            <p>
              Si el resultado indica riesgo de saturación moderada o crítica, las intervenciones recomendadas son:
            </p>
            <ul>
              <li>Revisar la distribución de tareas en el equipo para identificar desequilibrios entre personas.</li>
              <li>Priorizar: aplicar la Matriz de Eisenhower para separar lo urgente de lo importante y eliminar tareas de bajo valor.</li>
              <li>Analizar si la sobrecarga es estructural (el puesto está mal diseñado) o coyuntural (un pico de demanda temporal).</li>
              <li>Comunicar al liderazgo directo la situación con datos concretos para solicitar recursos adicionales o redistribución.</li>
              <li>Si el problema es sistémico, iniciar el proceso de diagnóstico formal con las <Link href="/nom-035/guias-referencia-oficiales/">Guías de Referencia NOM-035</Link>.</li>
            </ul>

            <ExpertCallout
              text="Si el evaluador indica saturación crítica en múltiples puestos o departamentos, Talentoría puede realizar un análisis de carga de trabajo estructurado que identifica las causas raíz y genera recomendaciones de redistribución con impacto medible."
              linkText="Solicitar el análisis de carga de trabajo"
              variant="banner"
            />

            <div style={{ marginTop: '2rem', padding: '2rem', background: 'var(--bg-soft)', borderRadius: '8px' }}>
              <h3 style={{ marginTop: 0 }}>Más herramientas</h3>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
                {[
                  ['Test de Liderazgo', '/herramientas/test-liderazgo-positivo/'],
                  ['Evaluador de Jornada', '/herramientas/evaluador-jornada-laboral/'],
                  ['Selector de Medidas', '/herramientas/selector-medidas-intervencion/'],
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
