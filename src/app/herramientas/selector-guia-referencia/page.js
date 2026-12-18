import Link from 'next/link';
import ExpertCallout from '@/components/ExpertCallout';
import GuiaSelector from '@/components/tools/GuiaSelector';

export const metadata = {
  title: 'Selector: ¿Qué Guía de Referencia NOM-035 me Aplica?',
  description: 'Determine en segundos qué Guía de Referencia NOM-035 debe aplicar su empresa según el número de trabajadores en cada centro de trabajo.',
  alternates: { canonical: '/herramientas/selector-guia-referencia/' },
  openGraph: { url: '/herramientas/selector-guia-referencia/' },
};

export default function GuiaSelectorPage() {
  return (
    <div>
      <section className="hero-section">
        <div className="container">
          <nav className="breadcrumb" aria-label="Ruta de navegación">
            <Link href="/">Inicio</Link><span className="breadcrumb-sep">/</span>
            <Link href="/herramientas/">Herramientas</Link><span className="breadcrumb-sep">/</span>
            <span>Selector de Guía de Referencia</span>
          </nav>
          <div className="technical-sidebar">
            <h1>¿Qué Guía de Referencia NOM-035 Aplica a mi Empresa?</h1>
            <p style={{ fontSize: '1.15rem', color: 'var(--text-muted)', maxWidth: '700px', marginBottom: 0 }}>
              Una de las dudas más frecuentes al implementar la NOM-035 es determinar qué instrumento de diagnóstico corresponde a cada centro de trabajo. Esta herramienta lo resuelve en segundos, considerando la variable clave: el número de trabajadores por ubicación.
            </p>
          </div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container" style={{ maxWidth: '900px' }}>
          <div className="tool-container">
            <GuiaSelector />
          </div>

          <div style={{ marginTop: '3rem' }}>
            <h2>Por qué el número de trabajadores determina la guía</h2>
            <p>
              La NOM-035 establece niveles de obligación progresivos según la complejidad organizacional del centro de trabajo, medida por el número de colaboradores. La lógica es que las organizaciones más grandes tienen mayor capacidad administrativa para implementar diagnósticos complejos y mayor potencial de riesgo psicosocial por la interacción de más personas y jerarquías.
            </p>
            <p>
              Un aspecto crítico que frecuentemente genera confusión: la clasificación aplica <strong>por centro de trabajo individual</strong>, no por razón social global. Si una empresa tiene tres sucursales con 30 trabajadores cada una, cada sucursal se evalúa de forma independiente con la Guía II. Solo si alguna ubicación concentra más de 50 trabajadores debe aplicarse la Guía III en esa ubicación específica.
            </p>

            <h2>Diferencias clave entre las Guías II y III</h2>
            <table className="data-table">
              <thead>
                <tr><th>Característica</th><th>Guía de Referencia II</th><th>Guía de Referencia III</th></tr>
              </thead>
              <tbody>
                <tr><td>Aplica desde</td><td>16 trabajadores</td><td>50+ trabajadores</td></tr>
                <tr><td>Evalúa factores de riesgo</td><td>✓ Sí</td><td>✓ Sí</td></tr>
                <tr><td>Evalúa entorno favorable (EOF)</td><td>✗ No</td><td>✓ Sí</td></tr>
                <tr><td>Número de ítems</td><td>~72 reactivos</td><td>~130 reactivos</td></tr>
                <tr><td>Dominios adicionales</td><td>—</td><td>Pertenencia, reconocimiento, comunicación</td></tr>
              </tbody>
            </table>

            <ExpertCallout
        href="https://talentoria.com/chihuahua/nom-035/"
              text="Para empresas con múltiples centros de trabajo o plantillas que cambian con frecuencia, Talentoría ofrece una revisión de la estrategia de aplicación de guías que asegura el cumplimiento correcto sin duplicar esfuerzos administrativos."
              linkText="Revisar la estrategia de aplicación con Talentoría"
              variant="banner"
            />

            <div style={{ marginTop: '2rem', padding: '2rem', background: 'var(--bg-soft)', borderRadius: '8px' }}>
              <h3 style={{ marginTop: 0 }}>Otras herramientas</h3>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
                {[
                  ['Checklist de Inspección', '/herramientas/checklist-inspeccion-stps/'],
                  ['Generador de Política', '/herramientas/generador-politica-prevencion/'],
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
