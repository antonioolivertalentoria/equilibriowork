import Link from 'next/link';
import ExpertCallout from '@/components/ExpertCallout';
import InspeccionCheck from '@/components/tools/InspeccionCheck';

export const metadata = {
  title: 'Checklist de Inspección STPS para NOM-035',
  description: 'Evalúe en tiempo real el nivel de cumplimiento documental de su empresa ante una inspección de la STPS. Herramienta gratuita con los 10 requisitos críticos de la NOM-035.',
  alternates: { canonical: '/herramientas/checklist-inspeccion-stps/' },
  openGraph: { url: '/herramientas/checklist-inspeccion-stps/' },
};

export default function ChecklistPage() {
  return (
    <div>
      <section className="hero-section">
        <div className="container">
          <nav className="breadcrumb" aria-label="Ruta de navegación">
            <Link href="/">Inicio</Link><span className="breadcrumb-sep">/</span>
            <Link href="/herramientas/">Herramientas</Link><span className="breadcrumb-sep">/</span>
            <span>Checklist de Inspección</span>
          </nav>
          <div className="technical-sidebar">
            <h1>Checklist de Inspección STPS — NOM-035</h1>
            <p style={{ fontSize: '1.15rem', color: 'var(--text-muted)', maxWidth: '700px', marginBottom: 0 }}>
              ¿Está su empresa lista para una visita de la STPS? Verifique en minutos si cuenta con las 10 evidencias documentales indispensables que un inspector federal revisará durante una auditoría de NOM-035.
            </p>
          </div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container" style={{ maxWidth: '900px' }}>
          <div className="tool-container">
            <InspeccionCheck />
          </div>

          <div style={{ marginTop: '3rem' }}>
            <h2>¿Qué verifica este checklist?</h2>
            <p>
              Este auto-diagnóstico está basado en los numerales 5.1 al 9.2 de la <strong>NOM-035-STPS-2018</strong> y refleja los 10 elementos documentales que con mayor frecuencia son verificados durante las <Link href="/nom-035/inspecciones-stps-protocolo/">inspecciones de la STPS</Link>. Cada elemento verificado representa un requisito legal vinculante que el patrón debe poder demostrar con evidencia física o digital.
            </p>
            <p>
              El resultado del checklist no equivale a una auditoría certificada. Su propósito es orientativo: identificar las brechas de cumplimiento más urgentes para priorizar acciones antes de recibir una visita de inspección formal.
            </p>

            <h2>¿Qué hacer con los resultados?</h2>
            <h3>Nivel de Cumplimiento Bajo (0-50%)</h3>
            <p>
              Si su empresa cumple menos del 50% de los requisitos, el riesgo de recibir sanciones durante una inspección es alto. Es recomendable iniciar de inmediato con los elementos más básicos: la <Link href="/nom-035/politica-prevencion-riesgos-modelo/">Política de Prevención</Link> y la aplicación de las <Link href="/nom-035/guias-referencia-oficiales/">Guías de Referencia</Link> correspondientes a su tamaño.
            </p>

            <h3>Nivel de Cumplimiento Medio (50-80%)</h3>
            <p>
              Tiene avances significativos, pero las brechas pendientes son riesgos reales ante una inspección. Identifique cuáles de los elementos no verificados son de los más frecuentemente revisados: la política y su difusión, el informe de resultados y el programa de intervención son los tres elementos con mayor peso en la evaluación del inspector.
            </p>

            <h3>Nivel de Cumplimiento Alto (80-100%)</h3>
            <p>
              Su empresa tiene una base documental sólida. El siguiente paso es una revisión de calidad: ¿los documentos están actualizados? ¿Son conocidos por todos los trabajadores? ¿Los programas de intervención están implementados, o solo documentados en papel?
            </p>

            <ExpertCallout
        href="https://talentoria.com/nom-035/"
              text="Para convertir el resultado de este checklist en un plan de acción formal y certificable ante la STPS, los consultores de Talentoría ofrecen auditorías de cumplimiento NOM-035 que incluyen la revisión documental, entrevistas al personal y recomendaciones priorizadas."
              linkText="Solicitar una auditoría de cumplimiento"
              variant="banner"
            />
          </div>

          <div style={{ marginTop: '3rem', padding: '2rem', background: 'var(--bg-soft)', borderRadius: '8px' }}>
            <h3 style={{ marginTop: 0 }}>Más herramientas de NOM-035</h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
              {[
                ['Calculadora de Rotación', '/herramientas/calculadora-costo-rotacion/'],
                ['¿Qué Guía me aplica?', '/herramientas/selector-guia-referencia/'],
                ['Generador de Política', '/herramientas/generador-politica-prevencion/'],
                ['Test de Liderazgo', '/herramientas/test-liderazgo-positivo/'],
              ].map(([label, href]) => (
                <Link key={href} href={href} className="btn btn-outline" style={{ textAlign: 'center' }}>{label}</Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
