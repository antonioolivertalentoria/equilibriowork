import Link from 'next/link';
import ExpertCallout from '@/components/ExpertCallout';
import LiderazgoTest from '@/components/tools/LiderazgoTest';

export const metadata = {
  title: 'Test de Autoevaluación de Liderazgo Positivo NOM-035',
  description: 'Evalúe su estilo de liderazgo en 5 dimensiones críticas para la NOM-035. Identifique áreas de mejora para construir un entorno organizacional más saludable y productivo.',
  alternates: { canonical: '/herramientas/test-liderazgo-positivo/' },
  openGraph: { url: '/herramientas/test-liderazgo-positivo/' },
};

export default function LiderazgoTestPage() {
  return (
    <div>
      <section className="hero-section">
        <div className="container">
          <nav className="breadcrumb" aria-label="Ruta de navegación">
            <Link href="/">Inicio</Link><span className="breadcrumb-sep">/</span>
            <Link href="/herramientas/">Herramientas</Link><span className="breadcrumb-sep">/</span>
            <span>Test de Liderazgo Positivo</span>
          </nav>
          <div className="technical-sidebar">
            <h1>Test de Autoevaluación de Liderazgo Positivo</h1>
            <p style={{ fontSize: '1.15rem', color: 'var(--text-muted)', maxWidth: '700px', marginBottom: 0 }}>
              El liderazgo es el factor individual con mayor impacto sobre el bienestar psicosocial de los equipos. Este micro-test de 5 preguntas le ofrece una reflexión inmediata sobre las dimensiones de liderazgo más directamente relacionadas con los dominios de la NOM-035.
            </p>
          </div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container" style={{ maxWidth: '900px' }}>
          <div className="tool-container">
            <LiderazgoTest />
          </div>

          <div style={{ marginTop: '3rem' }}>
            <h2>Por qué el liderazgo importa en la NOM-035</h2>
            <p>
              La <Link href="/factores-riesgo/liderazgo-y-relaciones/">NOM-035 evalúa el liderazgo</Link> como uno de los cinco dominios principales de factores de riesgo psicosocial. Un estilo de mando deficiente genera ambigüedad de rol, falta de apoyo social y ausencia de reconocimiento: tres de los predictores más potentes del estrés laboral crónico y el burnout.
            </p>
            <p>
              Este test no es un instrumento clínico validado, sino una herramienta de reflexión diseñada para que los líderes identifiquen áreas de mejora prioritarias. Los resultados son confidenciales y deben interpretarse como un punto de partida para el desarrollo, no como una evaluación definitiva de la calidad del liderazgo.
            </p>

            <h2>Las cinco dimensiones evaluadas</h2>
            <ul>
              <li><strong>Retroalimentación:</strong> La capacidad de ofrecer información regular y constructiva sobre el desempeño.</li>
              <li><strong>Escucha activa:</strong> El grado en que el líder consulta a su equipo antes de tomar decisiones que los afectan.</li>
              <li><strong>Reconocimiento:</strong> La frecuencia y calidad con que se reconocen los logros y el esfuerzo.</li>
              <li><strong>Claridad de instrucciones:</strong> La precisión con que se comunican las tareas, expectativas y objetivos.</li>
              <li><strong>Equilibrio vida-trabajo:</strong> El nivel de preocupación activa por el bienestar personal del equipo.</li>
            </ul>

            <ExpertCallout
              text="Para una evaluación de liderazgo 360° con perspectiva de equipo y resultados accionables integrados al diagnóstico NOM-035, Talentoría cuenta con un proceso estructurado que incluye retroalimentación confidencial de los colaboradores directos."
              linkText="Conocer la evaluación de liderazgo 360°"
              variant="banner"
            />

            <div style={{ marginTop: '2rem', padding: '2rem', background: 'var(--bg-soft)', borderRadius: '8px' }}>
              <h3 style={{ marginTop: 0 }}>Más herramientas</h3>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
                {[
                  ['Evaluador de Carga', '/herramientas/evaluador-carga-trabajo/'],
                  ['Selector de Medidas', '/herramientas/selector-medidas-intervencion/'],
                  ['Checklist de Inspección', '/herramientas/checklist-inspeccion-stps/'],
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
