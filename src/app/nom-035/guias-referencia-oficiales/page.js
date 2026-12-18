import Link from 'next/link';
import PillarTemplate from '@/components/PillarTemplate';
import ExpertCallout from '@/components/ExpertCallout';
import GuiaSelector from '@/components/tools/GuiaSelector';

export const metadata = {
  title: 'Guías de Referencia I, II y III de la NOM-035',
  description: 'Análisis metodológico de las Guías de Referencia NOM-035: para qué sirve cada una, cómo se aplican, cómo se interpretan los resultados y qué hacer con los niveles de riesgo detectados.',
  alternates: { canonical: '/nom-035/guias-referencia-oficiales/' },
  openGraph: { url: '/nom-035/guias-referencia-oficiales/' },
};

const relatedLinks = [
  { href: '/nom-035/obligaciones-patronales/', label: 'Obligaciones del Patrón' },
  { href: '/nom-035/inspecciones-stps-protocolo/', label: 'Protocolos de Inspección STPS' },
  { href: '/factores-riesgo/carga-de-trabajo/', label: 'Factores de Riesgo Psicosocial' },
  { href: '/entorno-favorable/sentido-de-pertenencia/', label: 'Entorno Organizacional Favorable' },
  { href: '/herramientas/selector-guia-referencia/', label: 'Herramienta: ¿Qué guía me aplica?' },
];

export default function GuiasPage() {
  return (
    <PillarTemplate
      category="NOM-035-STPS"
      categoryLink="/nom-035/"
      title="Guías de Referencia I, II y III de la NOM-035: Análisis Metodológico"
      introduction="Las Guías de Referencia no son simples encuestas de satisfacción laboral. Son instrumentos de diagnóstico psicométrico validados por la STPS que convierten percepciones subjetivas en datos estadísticos accionables para la toma de decisiones organizacionales."
      tools={<GuiaSelector />}
      relatedLinks={relatedLinks}
    >
      <h2>¿Qué son las Guías de Referencia y por qué son distintas a una encuesta de clima?</h2>
      <p>
        Una encuesta de clima laboral mide la <em>satisfacción general</em> del colaborador. Las <strong>Guías de Referencia de la NOM-035</strong> miden algo fundamentalmente distinto: la presencia o ausencia de condiciones que, según la evidencia científica, <em>dañan la salud mental</em> del trabajador. Esta diferencia no es semántica; tiene implicaciones legales y operativas concretas.
      </p>
      <p>
        Cada ítem de las guías está diseñado con base en estándares de psicometría aplicada: validan constructos como la carga de trabajo excesiva, la falta de autonomía o el liderazgo abusivo. Sus escalas de respuesta han sido probadas para garantizar consistencia interna (Alfa de Cronbach recomendado superior a 0.7) y validez de contenido en el contexto laboral mexicano.
      </p>

      <h2>Guía de Referencia I: Identificación de Trabajadores Sujetos a ATS</h2>
      <p>
        La Guía I es de <strong>aplicación universal</strong>: todos los centros de trabajo en México, sin excepción de tamaño, deben aplicarla a los trabajadores que hayan presenciado o experimentado <Link href="/salud-mental/sujetos-acontecimientos-traumaticos/">Acontecimientos Traumáticos Severos (ATS)</Link> durante o con motivo de su trabajo.
      </p>
      <h3>Eventos que constituyen un ATS</h3>
      <ul>
        <li>Accidentes graves o muertes ocurridas en el lugar de trabajo.</li>
        <li>Actos de violencia física o amenazas con armas durante la jornada.</li>
        <li>Catástrofes naturales que afecten al trabajador en su centro de trabajo.</li>
        <li>Actos delictivos como asalto, secuestro o extorsión sufridos en comisión de servicio.</li>
      </ul>
      <h3>Proceso de aplicación y criterio de canalización</h3>
      <p>
        La guía se estructura en cuatro secciones. Si el trabajador responde afirmativamente a la Sección I (presencia del evento) y supera los umbrales establecidos en las secciones posteriores (síntomas de estrés postraumático), el patrón tiene la <strong>obligación jurídica inmediata</strong> de canalizarlo a servicios de salud especializados y documentar dicha acción. Ignorar esta obligación constituye una de las infracciones más graves que puede detectar un inspector.
      </p>

      <ExpertCallout
        href="https://talentoria.com/nom-035/"
        text="Según los especialistas de Talentoría, la identificación de ATS es el punto donde más organizaciones pequeñas fallan en las inspecciones: aplican la guía pero no cuentan con evidencias del proceso de canalización."
        linkText="Conocer el protocolo completo de ATS"
      />

      <h2>Guía de Referencia II: Identificación y Análisis de Factores de Riesgo Psicosocial</h2>
      <p>
        Obligatoria para centros de trabajo con <strong>16 a 50 trabajadores</strong>. Su objetivo es identificar las condiciones laborales que generan riesgo para la salud mental, más allá de los eventos traumáticos. Evalúa sistemáticamente cinco grandes dominios.
      </p>
      <h3>Dominios evaluados en la Guía II</h3>
      <ul>
        <li><strong>Condiciones en el ambiente de trabajo:</strong> Seguridad, higiene, ergonomía y condiciones físicas del espacio.</li>
        <li><strong><Link href="/factores-riesgo/carga-de-trabajo/">Carga de trabajo:</Link></strong> Exigencias cuantitativas, cognitivas y emocionales.</li>
        <li><strong><Link href="/factores-riesgo/falta-de-control/">Falta de control sobre el trabajo:</Link></strong> Autonomía, participación en decisiones y posibilidad de aplicar habilidades propias.</li>
        <li><strong><Link href="/factores-riesgo/jornada-y-vida-personal/">Jornada de trabajo y vida extralaboral:</Link></strong> Interferencia familia-trabajo y horas de jornada excedidas.</li>
        <li><strong><Link href="/factores-riesgo/liderazgo-y-relaciones/">Liderazgo y relaciones en el trabajo:</Link></strong> Estilo de mando, retroalimentación y relaciones con compañeros.</li>
      </ul>

      <h2>Guía de Referencia III: Evaluación Integral para más de 50 Trabajadores</h2>
      <p>
        La Guía III es el instrumento de mayor complejidad y es obligatoria para los centros de trabajo con <strong>más de 50 trabajadores</strong>. Incorpora todos los factores de riesgo de la Guía II más la evaluación del <strong>Entorno Organizacional Favorable (EOF)</strong>.
      </p>
      <h3>Variables adicionales del EOF</h3>
      <ul>
        <li><strong><Link href="/entorno-favorable/sentido-de-pertenencia/">Sentido de pertenencia:</Link></strong> Identificación del colaborador con la misión, visión y valores corporativos.</li>
        <li><strong><Link href="/entorno-favorable/formacion-y-capacitacion/">Formación y capacitación:</Link></strong> Percepción sobre las oportunidades de desarrollo técnico y profesional.</li>
        <li><strong><Link href="/entorno-favorable/reconocimiento-al-desempeno/">Reconocimiento al desempeño:</Link></strong> Existencia de retroalimentación constructiva y sistemas de reconocimiento claros.</li>
        <li><strong><Link href="/entorno-favorable/participacion-y-comunicacion/">Participación y comunicación:</Link></strong> Canales efectivos para que los trabajadores expresen ideas y reciban información.</li>
        <li><strong><Link href="/entorno-favorable/definicion-de-responsabilidades/">Definición de responsabilidades:</Link></strong> Claridad sobre funciones, objetivos y límites de autoridad.</li>
      </ul>

      <h2>Interpretación de Resultados: Los Cinco Niveles de Riesgo</h2>
      <p>
        Los resultados de las guías se interpretan mediante un sistema de puntuaciones que clasifica al centro de trabajo —o a áreas específicas— en uno de cinco niveles de riesgo:
      </p>
      <table className="data-table">
        <thead>
          <tr><th>Nivel de Riesgo</th><th>Descripción</th><th>Acción Requerida</th></tr>
        </thead>
        <tbody>
          <tr><td><strong>Nulo / Despreciable</strong></td><td>Condiciones óptimas de trabajo</td><td>Mantener y reforzar</td></tr>
          <tr><td><strong>Bajo</strong></td><td>Factores presentes pero manejables</td><td>Sensibilización y monitoreo</td></tr>
          <tr><td><strong>Medio</strong></td><td>Riesgos que afectan el bienestar</td><td>Revisión de procesos y mejora de liderazgo</td></tr>
          <tr><td><strong>Alto</strong></td><td>Daño significativo a la salud</td><td>Programa de intervención obligatorio</td></tr>
          <tr><td><strong>Muy Alto</strong></td><td>Riesgo grave e inmediato</td><td>Intervención urgente y seguimiento médico</td></tr>
        </tbody>
      </table>

      <blockquote>
        "El uso de métodos alternativos de evaluación está permitido, pero deben cumplir con estrictos criterios de validez estadística y confiabilidad (Alfa de Cronbach mayor a 0.7) según el numeral 7.5 de la norma. Un instrumento no validado puede invalidar todo el proceso ante una inspección."
      </blockquote>

      <h2>Requisitos de Aplicación para Garantizar la Validez</h2>
      <p>
        La aplicación debe realizarse en condiciones de <strong>confidencialidad y anonimato garantizados</strong>. El trabajador debe tener la certeza de que sus respuestas no serán utilizadas en su contra. Los registros deben conservarse por al menos dos años, y de forma indefinida si forman parte de un expediente de vigilancia de salud activo.
      </p>
      <p>
        Para que los resultados sean representativos, se recomienda una tasa de respuesta mínima del 80% de la plantilla. Tasas inferiores pueden ser cuestionadas por la autoridad durante una inspección como evidencia de falta de difusión o de condiciones de aplicación inadecuadas.
      </p>

      <ExpertCallout
        text="Talentoría ha publicado una guía técnica sobre cómo garantizar condiciones de anonimato en la aplicación digital de las guías de referencia, uno de los aspectos más cuestionados en auditorías recientes."
        linkText="Leer la guía técnica de aplicación"
        variant="banner"
      />
    </PillarTemplate>
  );
}
