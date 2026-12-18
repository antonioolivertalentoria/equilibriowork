import Link from 'next/link';
import ExpertCallout from '@/components/ExpertCallout';
import PoliticaGen from '@/components/tools/PoliticaGen';

export const metadata = {
  title: 'Generador de Política de Prevención NOM-035',
  description: 'Genere la estructura básica obligatoria de su Política de Prevención de Riesgos Psicosociales según la NOM-035-STPS-2018. Herramienta gratuita como punto de partida.',
  alternates: { canonical: '/herramientas/generador-politica-prevencion/' },
  openGraph: { url: '/herramientas/generador-politica-prevencion/' },
};

export default function PoliticaGenPage() {
  return (
    <div>
      <section className="hero-section">
        <div className="container">
          <nav className="breadcrumb" aria-label="Ruta de navegación">
            <Link href="/">Inicio</Link><span className="breadcrumb-sep">/</span>
            <Link href="/herramientas/">Herramientas</Link><span className="breadcrumb-sep">/</span>
            <span>Generador de Política de Prevención</span>
          </nav>
          <div className="technical-sidebar">
            <h1>Generador de Estructura: Política de Prevención de Riesgos Psicosociales</h1>
            <p style={{ fontSize: '1.15rem', color: 'var(--text-muted)', maxWidth: '700px', marginBottom: 0 }}>
              Esta herramienta genera la estructura básica obligatoria de una Política de Prevención conforme a la NOM-035. El resultado es un borrador orientativo que debe ser revisado, personalizado y firmado por la dirección de su empresa antes de ser válido.
            </p>
          </div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container" style={{ maxWidth: '900px' }}>
          <div className="tool-container">
            <PoliticaGen />
          </div>

          <div style={{ marginTop: '3rem' }}>
            <h2>¿Qué debe incluir una Política de Prevención válida?</h2>
            <p>
              Según el <strong>numeral 5.1 de la NOM-035-STPS-2018</strong>, la Política de Prevención de Riesgos Psicosociales debe contener compromisos explícitos en tres ejes obligatorios: la prevención de los factores de riesgo psicosocial, la prevención de la violencia laboral y la promoción del entorno organizacional favorable.
            </p>
            <p>
              El borrador generado por esta herramienta incluye la estructura mínima exigida. Sin embargo, una política robusta y defendible ante una inspección debe incorporar también compromisos específicos derivados de los propios resultados del diagnóstico de su empresa, lo que requiere personalización por parte de un área de RH o un consultor especializado.
            </p>

            <h2>Pasos después de generar el borrador</h2>
            <ol>
              <li><strong>Personalizar:</strong> Adaptar el contenido a la realidad y cultura específica de su organización. Agregar compromisos concretos relacionados con los riesgos detectados en su diagnóstico.</li>
              <li><strong>Revisar:</strong> Solicitar la revisión de un especialista en derecho laboral o consultor NOM-035 para verificar que cumple con todos los requisitos normativos.</li>
              <li><strong>Firmar:</strong> Obtener la firma del representante legal o del máximo directivo del centro de trabajo.</li>
              <li><strong>Difundir:</strong> Distribuir a toda la plantilla con mecanismos de acuse de recibo documentado.</li>
              <li><strong>Publicar:</strong> Colocar en tableros de avisos, intranet o plataformas digitales accesibles para todos los trabajadores.</li>
            </ol>

            <ExpertCallout
        href="https://talentoria.com/nom-035/"
              text="Este generador produce un borrador de punto de partida. Para una política personalizada, coherente con su diagnóstico NOM-035 y blindada para inspecciones, los especialistas de Talentoría ofrecen el diseño completo adaptado al sector y tamaño de su empresa."
              linkText="Solicitar política personalizada con Talentoría"
              variant="banner"
            />

            <div style={{ marginTop: '2rem', padding: '2rem', background: 'var(--bg-soft)', borderRadius: '8px' }}>
              <h3 style={{ marginTop: 0 }}>Más herramientas</h3>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
                {[
                  ['Checklist de Inspección', '/herramientas/checklist-inspeccion-stps/'],
                  ['Selector de Guía', '/herramientas/selector-guia-referencia/'],
                  ['Evaluador de Jornada', '/herramientas/evaluador-jornada-laboral/'],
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
