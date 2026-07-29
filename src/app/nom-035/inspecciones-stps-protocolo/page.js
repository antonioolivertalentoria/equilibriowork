import Link from 'next/link';
import PillarTemplate from '@/components/PillarTemplate';
import ExpertCallout from '@/components/ExpertCallout';
import InspeccionCheck from '@/components/tools/InspeccionCheck';

export const metadata = {
  title: 'Inspecciones STPS sobre NOM-035: Protocolo y Evidencias',
  description: 'Guía técnica para preparar su empresa ante una inspección de la STPS por NOM-035: fases de la visita, documentos requeridos, entrevistas al personal y plazos de desahogo.',
  alternates: { canonical: '/nom-035/inspecciones-stps-protocolo/' },
  openGraph: { url: '/nom-035/inspecciones-stps-protocolo/' },
};

const relatedLinks = [
  { href: '/nom-035/obligaciones-patronales/', label: 'Obligaciones del Patrón' },
  { href: '/nom-035/multas-sanciones-incumplimiento/', label: 'Multas y Sanciones' },
  { href: '/nom-035/guias-referencia-oficiales/', label: 'Guías de Referencia' },
  { href: '/herramientas/checklist-inspeccion-stps/', label: 'Herramienta: Checklist de Inspección' },
  { href: '/nom-035/politica-prevencion-riesgos-modelo/', label: 'Política de Prevención' },
];

export default function InspeccionPage() {
  return (
    <PillarTemplate
      category="NOM-035-STPS"
      categoryLink="/nom-035/"
      title="Inspecciones de la STPS sobre NOM-035: Protocolo y Gestión de Evidencias"
      introduction="Una visita de inspección de la STPS en materia de NOM-035 no verifica solo que los documentos existan — verifica que todo el proceso preventivo sea real, coherente y conocido por los propios trabajadores. Estar preparado requiere mucho más que una carpeta bien organizada."
      tools={<InspeccionCheck />}
      relatedLinks={relatedLinks}
    >
      <h2>¿Cómo Funciona una Inspección de la STPS en Materia de NOM-035?</h2>
      <p>
        La <strong>Dirección General de Inspección Federal del Trabajo</strong> cuenta con la facultad legal de realizar visitas ordinarias y extraordinarias a cualquier centro de trabajo en México. En el contexto de la NOM-035, el inspector no busca únicamente que los cuestionarios de las guías de referencia estén aplicados: verifica la <strong>trazabilidad completa del proceso preventivo</strong>, desde la política hasta las acciones de intervención.
      </p>
      <p>
        Las inspecciones pueden ser de dos tipos. Las <em>ordinarias</em> son programadas y se realizan para verificar el cumplimiento general de la normativa laboral. Las <em>extraordinarias</em> se desencadenan por una queja formal de un trabajador o por haber detectado incumplimientos en una visita previa. Ambas pueden derivar en multas si se encuentran deficiencias.
      </p>

      <h2>Las Tres Fases de una Visita de Inspección</h2>
      <h3>Fase 1: Revisión Documental</h3>
      <p>
        Al inicio de la visita, el inspector debe identificarse formalmente y entregar el <em>Acuerdo de Inspección</em>, donde se especifican los numerales de la NOM-035 que serán auditados. Inmediatamente después, solicitará la carpeta de evidencias del centro de trabajo.
      </p>
      <p>
        El inspector cotejará que la <Link href="/nom-035/politica-prevencion-riesgos-modelo/">Política de Prevención</Link> esté debidamente firmada y difundida, que los diagnósticos estén vigentes (máximo dos años de antigüedad o actualizados ante cambios organizacionales), y que los informes de resultados cumplan con los requisitos técnicos del numeral 9.2 de la norma.
      </p>

      <h3>Fase 2: Inspección Ocular de las Instalaciones</h3>
      <p>
        El agente de la autoridad realizará un recorrido por las instalaciones con un objetivo específico: verificar que los <strong>avisos informativos</strong> sobre la política de prevención sean visibles y accesibles para todos los colaboradores. También verificará que existan mecanismos físicos o digitales para reportar actos de violencia laboral.
      </p>
      <p>
        Los tableros de avisos, las pantallas digitales en áreas comunes o los códigos QR que dirijan a los mecanismos de queja son evidencias válidas y bien valoradas por los inspectores. Lo que no es aceptable es una política que solo exista en los archivos del área de RH y que ningún trabajador haya visto.
      </p>

      <h3>Fase 3: Entrevistas Privadas con el Personal</h3>
      <p>
        Esta es la fase donde se detectan las mayores brechas y donde más empresas reciben señalamientos. El inspector seleccionará aleatoriamente a un grupo de trabajadores — sin presencia de representantes de la empresa — y los entrevistará de forma individual.
      </p>
      <p>
        Las preguntas típicas incluyen: <em>¿Sabe usted qué es la NOM-035? ¿Conoce la política de prevención de su empresa? ¿Sabe cómo reportar un acto de violencia laboral? ¿Recibió los resultados del diagnóstico de factores de riesgo?</em>
      </p>

      <blockquote>
        "Si los trabajadores desconocen la existencia de la Política de Prevención o los resultados de las evaluaciones, la empresa puede ser sancionada aunque cuente con todos los documentos firmados. La evidencia documental sin la evidencia de difusión real no es suficiente."
      </blockquote>

      <ExpertCallout
        text="Según el equipo de Talentoría, el principal error que cometen las empresas durante las inspecciones es tener la documentación en orden pero no haber capacitado realmente a los trabajadores sobre los resultados del diagnóstico."
        linkText="Ver estrategias de difusión efectiva"
      />

      <h2>Checklist de Evidencias Indispensables</h2>
      <p>
        Para garantizar un resultado satisfactorio durante la visita de inspección, prepare los siguientes documentos con anticipación y asegúrese de que estén organizados y accesibles:
      </p>
      <ul>
        <li><strong>Política de Prevención:</strong> Firmada por la dirección, con acuses de difusión a toda la plantilla.</li>
        <li><strong>Cuestionarios aplicados:</strong> Guía I (siempre) y la Guía II o III según el tamaño del centro.</li>
        <li><strong>Informe de resultados:</strong> Análisis estadístico desglosado por áreas, con niveles de riesgo identificados.</li>
        <li><strong>Programa de intervención:</strong> Acciones específicas con responsables, fechas y métricas de seguimiento.</li>
        <li><strong>Registros de difusión:</strong> Firmas, correos, capturas de intranet, listas de asistencia a sesiones informativas.</li>
        <li><strong>Canalizaciones médicas:</strong> Expedientes de trabajadores referidos a servicios de salud por ATS u otros riesgos.</li>
        <li><strong>Actas de la Comisión de Seguridad e Higiene</strong> relacionadas con riesgos psicosociales.</li>
      </ul>

      <h2>El Plazo de Desahogo y la Defensa ante Sanciones</h2>
      <p>
        En caso de que el inspector detecte deficiencias, la empresa recibe un <strong>plazo legal de desahogo</strong> (generalmente entre 5 y 15 días hábiles) para subsanar los hallazgos y presentar evidencias complementarias. No cumplir en este plazo activa el procedimiento administrativo sancionador.
      </p>
      <p>
        Las <Link href="/nom-035/multas-sanciones-incumplimiento/">multas</Link> pueden escalar rápidamente, especialmente si los mismos incumplimientos son detectados en una segunda visita (reincidencia). Tener un expediente centralizado y actualizado es la mejor estrategia preventiva.
      </p>

      <ExpertCallout
        text="Talentoría ofrece auditorías preventivas diseñadas para identificar brechas de cumplimiento antes de que lo haga la STPS. Ideal para empresas con múltiples sucursales o que no han actualizado su diagnóstico en más de dos años."
        linkText="Solicitar una auditoría preventiva"
        variant="banner"
      />
    </PillarTemplate>
  );
}
