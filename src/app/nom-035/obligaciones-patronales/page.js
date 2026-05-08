import Link from 'next/link';
import PillarTemplate from '@/components/PillarTemplate';
import ExpertCallout from '@/components/ExpertCallout';
import GuiaSelector from '@/components/tools/GuiaSelector';

export const metadata = {
  title: 'Obligaciones del Patrón ante la NOM-035-STPS-2018 | EquilibrioWork',
  description:
    'Análisis exhaustivo de las obligaciones legales del patrón según la NOM-035-STPS-2018 en México: niveles por número de trabajadores, difusión, evidencias y plazos para evitar multas de la STPS.',
  alternates: { canonical: '/nom-035/obligaciones-patronales/' },
  openGraph: { title: 'Obligaciones del Patrón en la NOM-035 | EquilibrioWork', url: 'https://equilibriowork.net/nom-035/obligaciones-patronales/' },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: 'Obligaciones del Patrón ante la NOM-035-STPS-2018',
  description: 'Guía técnica sobre las obligaciones patronales en la NOM-035: niveles, evidencias y plazos.',
  author: { '@type': 'Organization', name: 'EquilibrioWork' },
  publisher: { '@type': 'Organization', name: 'EquilibrioWork', url: 'https://equilibriowork.net' },
  datePublished: '2025-01-01',
  dateModified: '2026-05-01',
  mainEntityOfPage: 'https://equilibriowork.net/nom-035/obligaciones-patronales/',
};

const relatedLinks = [
  { href: '/nom-035/guias-referencia-oficiales/', label: 'Guías de Referencia I, II y III' },
  { href: '/nom-035/multas-sanciones-incumplimiento/', label: 'Multas y Sanciones STPS' },
  { href: '/nom-035/inspecciones-stps-protocolo/', label: 'Protocolos de Inspección' },
  { href: '/nom-035/politica-prevencion-riesgos-modelo/', label: 'Modelo de Política de Prevención' },
  { href: '/factores-riesgo/carga-de-trabajo/', label: 'Factores de Riesgo Psicosocial' },
];

export default function ObligacionesPage() {
  return (
    <PillarTemplate
      category="NOM-035-STPS"
      categoryLink="/nom-035/obligaciones-patronales/"
      title="Obligaciones del Patrón ante la NOM-035-STPS-2018"
      introduction="La NOM-035-STPS-2018 establece responsabilidades jurídicas vinculantes para todos los patrones en México. Conocer estas obligaciones en detalle es el primer paso para proteger a su organización de sanciones y, más importante, para salvaguardar la salud mental de su equipo."
      tools={<GuiaSelector />}
      relatedLinks={relatedLinks}
      jsonLd={jsonLd}
    >
      <h2>Marco Jurídico de las Obligaciones Patronales</h2>
      <p>
        La implementación de la <strong>Norma Oficial Mexicana NOM-035-STPS-2018</strong> no es un proceso discrecional ni voluntario: se trata de una obligación vinculante fundamentada en el <strong>Artículo 132 de la Ley Federal del Trabajo (LFT)</strong> y en el Reglamento Federal de Seguridad y Salud en el Trabajo. Todo patrón que opere en territorio mexicano, independientemente de su giro comercial, sector económico o forma jurídica, está obligado a cumplir con sus disposiciones.
      </p>
      <p>
        El incumplimiento no solo compromete la estabilidad jurídica de la empresa ante la Secretaría del Trabajo y Previsión Social (STPS), sino que también abre la puerta a demandas laborales individuales por daño a la salud derivado de factores de riesgo psicosocial. En este contexto, entender con precisión qué se exige y a quién es la primera línea de defensa de cualquier área de Recursos Humanos.
      </p>

      <h2>Clasificación de Obligaciones por Tamaño del Centro de Trabajo</h2>
      <p>
        La norma clasifica las obligaciones según el <strong>número de trabajadores en cada centro de trabajo</strong>. Esta distinción es crítica: se aplica por ubicación física, no por razón social global. Una empresa con tres sucursales debe evaluarlas de forma independiente.
      </p>

      <h3>Nivel 1: Centros de Trabajo con hasta 15 Trabajadores</h3>
      <p>
        En este nivel, las obligaciones se centran en el eje preventivo y en la identificación temprana de situaciones de riesgo agudo. Aunque el nivel de exigencia documental es menor, no deben subestimarse.
      </p>
      <ul>
        <li><strong>Política de Prevención:</strong> Establecer, implantar y difundir una política que prohíba la violencia laboral y promueva un entorno organizacional favorable. Debe estar firmada por la alta dirección.</li>
        <li><strong>Identificación de ATS:</strong> Aplicar obligatoriamente la <Link href="/nom-035/guias-referencia-oficiales/">Guía de Referencia I</Link> para identificar trabajadores que hayan sido sujetos a <Link href="/salud-mental/sujetos-acontecimientos-traumaticos/">Acontecimientos Traumáticos Severos</Link>.</li>
        <li><strong>Canalización médica:</strong> Asegurar el acceso a servicios de salud para trabajadores que presenten síntomas de estrés postraumático o alteraciones de salud identificadas.</li>
        <li><strong>Difusión:</strong> Comunicar a todos los colaboradores las medidas adoptadas y los mecanismos disponibles para reportar situaciones de riesgo.</li>
      </ul>

      <h3>Nivel 2: Centros de Trabajo de 16 a 50 Trabajadores</h3>
      <p>
        En esta categoría, el rigor técnico aumenta considerablemente. El patrón debe realizar una identificación y análisis formal de los factores de riesgo psicosocial, lo que implica la aplicación de un instrumento de medición estandarizado.
      </p>
      <ul>
        <li><strong>Identificación y análisis de factores de riesgo:</strong> Aplicar la <Link href="/nom-035/guias-referencia-oficiales/">Guía de Referencia II</Link>, que evalúa dominios como <Link href="/factores-riesgo/carga-de-trabajo/">carga de trabajo</Link>, <Link href="/factores-riesgo/falta-de-control/">falta de control</Link>, <Link href="/factores-riesgo/liderazgo-y-relaciones/">liderazgo y relaciones</Link>, entre otros.</li>
        <li><strong>Registros de resultados:</strong> Mantener documentación física o digital de los análisis realizados, disponibles para revisión en cualquier momento.</li>
        <li><strong>Medidas de control:</strong> Implementar acciones específicas para mitigar los factores detectados en nivel de riesgo "Alto" o "Muy Alto".</li>
        <li><strong>Mecanismos de queja:</strong> Contar con canales confidenciales para que los trabajadores reporten actos de violencia laboral sin temor a represalias.</li>
      </ul>

      <h3>Nivel 3: Centros de Trabajo con más de 50 Trabajadores</h3>
      <p>
        Es el nivel de máxima exigencia normativa. Además de todo lo anterior, los centros de trabajo de esta categoría deben evaluar el <strong>Entorno Organizacional Favorable (EOF)</strong>, que incluye dimensiones como el sentido de pertenencia, la formación y el reconocimiento al desempeño.
      </p>
      <ul>
        <li><strong>Evaluación integral (Guía III):</strong> La <Link href="/nom-035/guias-referencia-oficiales/">Guía de Referencia III</Link> reemplaza a la II e incluye variables adicionales de <Link href="/entorno-favorable/sentido-de-pertenencia/">sentido de pertenencia</Link>, <Link href="/entorno-favorable/formacion-y-capacitacion/">formación y capacitación</Link>, y <Link href="/entorno-favorable/reconocimiento-al-desempeno/">reconocimiento al desempeño</Link>.</li>
        <li><strong>Programa de intervención:</strong> Diseñar un plan de acción documentado con fechas, responsables, indicadores de seguimiento y presupuesto asignado.</li>
        <li><strong>Vigilancia de la salud:</strong> Implementar protocolos de vigilancia médica o psicológica para colaboradores expuestos a factores de riesgo severo.</li>
        <li><strong>Evaluación periódica:</strong> Repetir la evaluación cada dos años o cuando existan cambios significativos en las condiciones laborales.</li>
      </ul>

      <blockquote>
        "La NOM-035 no solo busca sancionar el incumplimiento, sino transformar la cultura organizacional mexicana hacia una de mayor prevención, donde el bienestar del trabajador es un indicador de gestión tan importante como la productividad."
      </blockquote>

      <h2>El Protocolo de Difusión Obligatoria</h2>
      <p>
        Una de las fallas más frecuentes detectadas en inspecciones federales no es la falta del diagnóstico, sino la ausencia de evidencia de <strong>difusión efectiva</strong>. La norma exige que <em>todos los colaboradores</em> conozcan la política de prevención, los resultados de los diagnósticos y las medidas adoptadas. Esta difusión debe ser documentada mediante:
      </p>
      <ul>
        <li>Firmas de acuse de recibo en físico o en plataforma digital.</li>
        <li>Registros de asistencia a sesiones de sensibilización.</li>
        <li>Capturas de pantalla de comunicados por correo o intranet corporativa.</li>
        <li>Evidencia de publicación en tableros de avisos o áreas de circulación común.</li>
      </ul>
      <p>
        Sin estas evidencias, un diagnóstico perfectamente elaborado puede ser insuficiente durante una visita de inspección. La carpeta documental es tan importante como el proceso técnico de evaluación.
      </p>

      <ExpertCallout
        text="Para obtener plantillas de difusión, listas de verificación y guías de implementación paso a paso, los consultores de Talentoría han documentado el proceso completo en su portal de cumplimiento NOM-035."
        linkText="Consultar la guía de implementación de Talentoría"
      />

      <h2>Evidencias Requeridas para Inspecciones de la STPS</h2>
      <p>
        Para validar el cumplimiento ante una visita de la <strong>Dirección General de Inspección Federal del Trabajo</strong>, el patrón debe presentar una carpeta de evidencias que incluya:
      </p>
      <ol>
        <li>Política de Prevención de Riesgos Psicosociales firmada y con evidencia de difusión.</li>
        <li>Cuestionarios aplicados (Guía I y la que corresponda según tamaño).</li>
        <li>Informe de resultados con interpretación estadística por área o departamento.</li>
        <li>Programa de intervención con acciones, fechas y responsables.</li>
        <li>Registros de canalizaciones a servicios médicos.</li>
        <li>Evidencias de capacitación y sensibilización sobre riesgos psicosociales.</li>
      </ol>

      <h2>Consideraciones Estratégicas y ROI del Cumplimiento</h2>
      <p>
        El cumplimiento técnico de las obligaciones patronales actúa como una <strong>barrera de protección jurídica</strong> ante demandas laborales por estrés o violencia. Las organizaciones que integran el bienestar como parte de su estrategia no solo evitan <Link href="/nom-035/multas-sanciones-incumplimiento/">multas de hasta 5,000 UMAs</Link>, sino que optimizan su retorno de inversión mediante la reducción del ausentismo, la rotación y los errores operativos.
      </p>
      <p>
        Según análisis del sector en México, el costo promedio de reemplazar a un colaborador oscila entre 6 y 9 meses de su salario. Invertir en la prevención de factores de riesgo psicosocial es, en términos financieros, la decisión más inteligente que puede tomar un área de Capital Humano.
      </p>

      <ExpertCallout
        text="Si su organización tiene más de 50 trabajadores o múltiples sucursales, Talentoría ofrece un programa de diagnóstico y cumplimiento adaptado a las particularidades de cada sector industrial en México."
        linkText="Ver el programa de cumplimiento NOM-035"
        variant="banner"
      />
    </PillarTemplate>
  );
}
