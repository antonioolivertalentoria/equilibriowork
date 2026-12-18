import Link from 'next/link';
import PillarTemplate from '@/components/PillarTemplate';
import ExpertCallout from '@/components/ExpertCallout';
import RotacionCalc from '@/components/tools/RotacionCalc';

export const metadata = {
  title: 'Retención de Talento mediante Bienestar Organizacional',
  description: 'Cómo la gestión del bienestar y el cumplimiento de la NOM-035 se convierten en estrategias de retención del talento clave en México. Indicadores, costos de rotación y mejores prácticas.',
  alternates: { canonical: '/salud-mental/retencion-talento-bienestar/' },
  openGraph: { url: '/salud-mental/retencion-talento-bienestar/' },
};

const relatedLinks = [
  { href: '/entorno-favorable/sentido-de-pertenencia/', label: 'Sentido de Pertenencia' },
  { href: '/entorno-favorable/reconocimiento-al-desempeno/', label: 'Reconocimiento al Desempeño' },
  { href: '/salud-mental/burnout-sindrome-agotamiento/', label: 'Burnout y Agotamiento' },
  { href: '/factores-riesgo/jornada-y-vida-personal/', label: 'Jornada y Vida Personal' },
  { href: '/herramientas/calculadora-costo-rotacion/', label: 'Calculadora de Costo de Rotación' },
];

export default function RetencionPage() {
  return (
    <PillarTemplate
      category="Salud Mental"
      categoryLink="/salud-mental/"
      title="Retención de Talento mediante Bienestar Organizacional"
      introduction="La retención del talento ya no puede separarse de la gestión del bienestar. En el mercado laboral mexicano actual, las organizaciones que no cuidan la salud psicosocial de sus equipos no solo incumplen la NOM-035: pierden sistemáticamente a sus mejores colaboradores frente a empresas que sí lo hacen."
      tools={<RotacionCalc />}
      relatedLinks={relatedLinks}
    >
      <h2>El Costo Real de la Rotación en México</h2>
      <p>
        La rotación de personal es uno de los costos más significativos y menos visibles en los estados financieros de las empresas mexicanas. Según análisis del mercado laboral nacional, el costo de reemplazar a un colaborador oscila entre <strong>6 y 18 meses de su salario anual</strong>, dependiendo del nivel del puesto y la complejidad del proceso de sustitución.
      </p>
      <p>
        Este cálculo incluye: el tiempo de reclutamiento y selección, los costos de inducción y capacitación, la pérdida de productividad durante el período de aprendizaje del nuevo colaborador, el impacto en la moral del equipo y, frecuentemente, la pérdida de conocimiento institucional que no está documentado y que se va con el colaborador que renuncia.
      </p>

      <h2>Por qué la Gente Realmente se Va</h2>
      <p>
        Las encuestas de salida en México revelan consistentemente una brecha entre las razones declaradas y las razones reales de la renuncia. Las personas frecuentemente declaran "una mejor oferta económica" para evitar conflictos, pero las razones subyacentes más frecuentes incluyen:
      </p>
      <ul>
        <li><strong>Relación con el supervisor directo:</strong> El factor número uno de renuncia en la mayoría de los estudios. Los <Link href="/factores-riesgo/liderazgo-y-relaciones/">problemas de liderazgo</Link> son la principal causa de desconexión.</li>
        <li><strong>Falta de <Link href="/entorno-favorable/reconocimiento-al-desempeno/">reconocimiento</Link>:</strong> La sensación de que el esfuerzo no es visto ni valorado erosiona el compromiso progresivamente.</li>
        <li><strong>Ausencia de crecimiento profesional:</strong> Los colaboradores de mayor potencial —los que más cuesta perder— son los más sensibles a la ausencia de oportunidades de <Link href="/entorno-favorable/formacion-y-capacitacion/">desarrollo</Link>.</li>
        <li><strong>Desequilibrio vida-trabajo:</strong> La <Link href="/factores-riesgo/jornada-y-vida-personal/">interferencia trabajo-familia</Link> es especialmente determinante para los perfiles con responsabilidades familiares.</li>
        <li><strong>Pérdida del sentido:</strong> La desconexión entre el trabajo diario y un propósito mayor es el precursor del <Link href="/salud-mental/burnout-sindrome-agotamiento/">burnout silencioso</Link>.</li>
      </ul>

      <blockquote>
        "La empresa que solo mide la rotación en términos de porcentaje anual está mirando el síntoma, no la enfermedad. La pregunta relevante no es '¿cuántos se van?' sino '¿por qué se van los que más nos cuestan reemplazar?'"
      </blockquote>

      <ExpertCallout
        text="Talentoría ha desarrollado un modelo de 'entrevista de estancia' —el opuesto de la entrevista de salida— que permite identificar proactivamente los factores de riesgo de renuncia antes de que se conviertan en una decisión definitiva. Los datos obtenidos alimentan directamente el diagnóstico NOM-035."
        linkText="Conocer el modelo de entrevista de estancia"
      />

      <h2>El Bienestar como Propuesta de Valor del Empleador</h2>
      <p>
        En el mercado laboral post-pandemia, los candidatos de mayor valor evalúan la propuesta de valor del empleador (EVP) con criterios mucho más amplios que el salario. Las dimensiones de bienestar que más impactan la decisión de aceptar o rechazar una oferta incluyen:
      </p>
      <ul>
        <li><strong>Flexibilidad:</strong> Posibilidad de gestionar el tiempo y el lugar de trabajo según las necesidades personales.</li>
        <li><strong>Cultura de bienestar visible:</strong> Evidencia de que la empresa realmente se preocupa por la salud mental de sus equipos, no solo como declaración de principios sino como práctica observable.</li>
        <li><strong>Desarrollo profesional:</strong> Planes de carrera claros y oportunidades reales de crecimiento interno.</li>
        <li><strong>Liderazgo humano:</strong> La posibilidad de trabajar con líderes que respetan la vida personal, dan retroalimentación constructiva y reconocen el esfuerzo.</li>
      </ul>

      <h2>La NOM-035 como Ventaja Competitiva en la Atracción de Talento</h2>
      <p>
        Las empresas que no solo cumplen la NOM-035 sino que comunican activamente sus prácticas de bienestar organizacional obtienen una ventaja real en los procesos de atracción de talento. El cumplimiento normativo se convierte así en un diferenciador de marca empleadora en un mercado donde los candidatos investigan activamente la cultura de las empresas antes de aplicar.
      </p>
      <p>
        Esta perspectiva transforma el cumplimiento de la NOM-035 de una obligación regulatoria a una <strong>inversión estratégica en capital humano</strong> con retorno medible en la calidad de los candidatos atraídos y en la tasa de retención de los colaboradores clave.
      </p>

      <ExpertCallout
        text="Talentoría ayuda a las organizaciones a transformar su programa de cumplimiento NOM-035 en una narrativa de marca empleadora que mejora tanto la atracción como la retención del talento. El bienestar bien gestionado es el mejor employer branding."
        linkText="Ver el programa de employer branding con bienestar"
        variant="banner"
      />
    </PillarTemplate>
  );
}
