import Link from 'next/link';
import ExpertCallout from '@/components/ExpertCallout';
import RotacionCalc from '@/components/tools/RotacionCalc';

export const metadata = {
  title: 'Calculadora de Costo de Rotación de Personal',
  description: 'Calcule el costo real de perder y reemplazar a un colaborador en su empresa. Herramienta gratuita basada en metodología SHRM adaptada al mercado laboral mexicano.',
  alternates: { canonical: '/herramientas/calculadora-costo-rotacion/' },
  openGraph: { url: '/herramientas/calculadora-costo-rotacion/' },
};

export default function RotacionPage() {
  return (
    <div>
      <section className="hero-section">
        <div className="container">
          <nav className="breadcrumb" aria-label="Ruta de navegación">
            <Link href="/">Inicio</Link><span className="breadcrumb-sep">/</span>
            <Link href="/herramientas/">Herramientas</Link><span className="breadcrumb-sep">/</span>
            <span>Calculadora de Rotación</span>
          </nav>
          <div className="technical-sidebar">
            <h1>Calculadora del Costo de Rotación de Personal</h1>
            <p style={{ fontSize: '1.15rem', color: 'var(--text-muted)', maxWidth: '700px', marginBottom: 0 }}>
              La rotación de personal tiene un costo real y frecuentemente subestimado. Esta calculadora le permite estimar el impacto financiero de cada baja voluntaria en su organización, un argumento poderoso para justificar la inversión en bienestar y cumplimiento de la NOM-035.
            </p>
          </div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container" style={{ maxWidth: '900px' }}>
          <div className="tool-container">
            <RotacionCalc />
          </div>

          <div style={{ marginTop: '3rem' }}>
            <h2>¿Por qué calcular el costo de rotación?</h2>
            <p>
              El costo de rotación es uno de los indicadores más importantes —y menos monitoreados— en las áreas de Recursos Humanos en México. Cuando un colaborador renuncia, el costo visible (liquidación, reclutamiento) es solo una fracción del costo real. Los costos ocultos incluyen la pérdida de productividad durante el proceso de sustitución, el tiempo invertido por el equipo en la capacitación del nuevo integrante, y el impacto en el clima del equipo que queda.
            </p>
            <p>
              Este cálculo cobra especial relevancia en el contexto de la <strong>NOM-035-STPS-2018</strong>: si la rotación elevada es consecuencia de factores de riesgo psicosocial no gestionados —estrés crónico, liderazgo negativo, sobrecarga— entonces el costo de la rotación es, en buena medida, el costo de no cumplir con la norma.
            </p>

            <h2>Metodología del Cálculo</h2>
            <p>
              Esta herramienta utiliza una metodología simplificada basada en los modelos de la Society for Human Resource Management (SHRM) y de la consultora Gallup, adaptada al contexto del mercado laboral mexicano. Los componentes incluidos en el cálculo son:
            </p>
            <ul>
              <li><strong>Costo de separación:</strong> Tiempo del área de RH en el proceso de desvinculación, entrevistas de salida, trámites administrativos y de nómina.</li>
              <li><strong>Costo de reclutamiento:</strong> Publicaciones de vacante, uso de plataformas, tiempo de selección y entrevistas.</li>
              <li><strong>Costo de incorporación:</strong> Inducción, capacitación inicial y tiempo del equipo destinado a acompañar al nuevo integrante.</li>
              <li><strong>Costo de productividad perdida:</strong> El período en que el puesto está vacante o en que el nuevo colaborador aún no alcanza el 100% de rendimiento (típicamente entre 3 y 6 meses).</li>
            </ul>

            <ExpertCallout
              text="Si el costo de rotación en su empresa supera el equivalente a 6 meses de salario por baja, es muy probable que factores de riesgo psicosocial sean un detonante. Talentoría ofrece un diagnóstico de causas raíz de la rotación integrado al análisis NOM-035."
              linkText="Solicitar el diagnóstico de causas raíz"
              variant="banner"
            />

            <div style={{ marginTop: '3rem', padding: '2rem', background: 'var(--bg-soft)', borderRadius: '8px' }}>
              <h3 style={{ marginTop: 0 }}>Más herramientas disponibles</h3>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
                {[
                  ['Checklist de Inspección', '/herramientas/checklist-inspeccion-stps/'],
                  ['Selector de Guía NOM-035', '/herramientas/selector-guia-referencia/'],
                  ['Evaluador de Carga', '/herramientas/evaluador-carga-trabajo/'],
                  ['Test de Liderazgo', '/herramientas/test-liderazgo-positivo/'],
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
