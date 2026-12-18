import Link from 'next/link';
import PillarTemplate from '@/components/PillarTemplate';
import ExpertCallout from '@/components/ExpertCallout';

export const metadata = {
  title: 'Reconocimiento al Desempeño para Retener Talento',
  description: 'Cómo el reconocimiento al desempeño fortalece el entorno organizacional favorable según la NOM-035, reduce el estrés laboral y mejora la retención del talento clave en México.',
  alternates: { canonical: '/entorno-favorable/reconocimiento-al-desempeno/' },
  openGraph: { url: '/entorno-favorable/reconocimiento-al-desempeno/' },
};

const relatedLinks = [
  { href: '/entorno-favorable/sentido-de-pertenencia/', label: 'Sentido de Pertenencia' },
  { href: '/entorno-favorable/formacion-y-capacitacion/', label: 'Formación y Capacitación' },
  { href: '/factores-riesgo/liderazgo-y-relaciones/', label: 'Liderazgo y Relaciones' },
  { href: '/salud-mental/burnout-sindrome-agotamiento/', label: 'Síndrome de Burnout' },
  { href: '/salud-mental/retencion-talento-bienestar/', label: 'Retención de Talento' },
];

export default function ReconocimientoPage() {
  return (
    <PillarTemplate
      category="Entorno Favorable"
      categoryLink="/entorno-favorable/"
      title="Reconocimiento al Desempeño: Cómo Retener Talento y Reducir el Estrés"
      introduction="El reconocimiento al desempeño es uno de los componentes del Entorno Organizacional Favorable que más impacto tiene sobre la motivación, la salud mental y la permanencia de los colaboradores. La NOM-035 lo evalúa explícitamente porque su ausencia es un predictor directo del agotamiento profesional."
      relatedLinks={relatedLinks}
    >
      <h2>Por qué la Falta de Reconocimiento es un Riesgo Psicosocial</h2>
      <p>
        Desde la perspectiva de la psicología organizacional, el reconocimiento es una necesidad fundamental del ser humano en el trabajo. No es un lujo ni un bonus opcional: es un requerimiento básico para el mantenimiento de la motivación, la autoestima profesional y el compromiso con los resultados. Su ausencia sistemática es equivalente, en términos de impacto psicosocial, a una forma de violencia sutil.
      </p>
      <p>
        La <strong>NOM-035-STPS-2018</strong> incluye el reconocimiento al desempeño dentro del dominio del Entorno Organizacional Favorable (EOF) que evalúa la <Link href="/nom-035/guias-referencia-oficiales/">Guía de Referencia III</Link> porque las organizaciones donde los trabajadores perciben que su esfuerzo no es valorado reportan niveles significativamente más altos de <Link href="/salud-mental/burnout-sindrome-agotamiento/">burnout</Link>, ausentismo y rotación voluntaria.
      </p>

      <h2>Los Cuatro Principios del Reconocimiento Efectivo</h2>
      <h3>1. Objetividad: Criterios Claros y Conocidos</h3>
      <p>
        El reconocimiento debe estar anclado en comportamientos y resultados observables, no en percepciones subjetivas del supervisor. Cuando los criterios son opacos, el reconocimiento percibido como injusto o favorecedor daña más el clima que su ausencia. Los colaboradores necesitan saber <em>qué</em> se reconoce y <em>por qué</em>.
      </p>

      <h3>2. Oportunidad: Inmediato al Logro</h3>
      <p>
        El reconocimiento pierde efectividad con el tiempo. Reconocer un logro tres meses después de que ocurrió tiene una fracción del impacto motivacional de hacerlo en los días inmediatos. Los <Link href="/factores-riesgo/liderazgo-y-relaciones/">líderes</Link> deben desarrollar el hábito de reconocer de forma oportuna y específica, no en los ciclos formales de evaluación anual.
      </p>

      <h3>3. Equidad: Para Todos y Basado en Mérito</h3>
      <p>
        El favoritismo en el reconocimiento es uno de los factores más destructivos del clima organizacional. El sistema debe garantizar que todos los colaboradores tienen las mismas oportunidades de ser reconocidos según sus logros reales, independientemente de su relación personal con el supervisor o del área en la que trabajen.
      </p>

      <h3>4. Relevancia: Que Importe para el Reconocido</h3>
      <p>
        No todo el mundo valora el mismo tipo de reconocimiento. Para algunos, el reconocimiento público en una reunión de equipo es motivador; para otros, es incómodo. La gestión individualizada del reconocimiento —conocer qué valora cada colaborador— es una marca de <Link href="/entorno-favorable/sentido-de-pertenencia/">liderazgo centrado en la persona</Link>.
      </p>

      <blockquote>
        "El reconocimiento no cuesta dinero; cuesta atención, tiempo y la decisión de ver a las personas. Y su retorno de inversión —en motivación, retención y productividad— es de los más altos que puede generar el área de Capital Humano."
      </blockquote>

      <ExpertCallout
        text="Según el análisis de Talentoría basado en diagnósticos NOM-035, el 72% de los trabajadores que declaran intención de renuncia reportan haber recibido reconocimiento 'nunca' o 'casi nunca' en los últimos seis meses. La correlación entre reconocimiento y permanencia es directa y medible."
        linkText="Ver el estudio de reconocimiento y rotación"
      />

      <h2>Tipos de Reconocimiento: Más allá del Bono</h2>
      <p>
        El error más frecuente de las organizaciones es reducir el reconocimiento a los incentivos económicos. Si bien la compensación variable es importante, la investigación organizacional demuestra consistentemente que los <strong>reconocimientos no monetarios</strong> tienen un impacto motivacional más duradero cuando están bien diseñados:
      </p>
      <ul>
        <li><strong>Reconocimiento verbal:</strong> Un agradecimiento específico y genuino de un líder directo, en privado o frente al equipo.</li>
        <li><strong>Visibilidad organizacional:</strong> Presentar el trabajo de un colaborador en reuniones de dirección, newsletters internos o eventos de la empresa.</li>
        <li><strong>Desarrollo como reconocimiento:</strong> Asignar proyectos desafiantes o de mayor visibilidad como señal de confianza en las capacidades del colaborador.</li>
        <li><strong>Autonomía ampliada:</strong> Dar mayor libertad de decisión a quienes demuestran buen criterio y resultados consistentes.</li>
        <li><strong>Tiempo y flexibilidad:</strong> Días adicionales de descanso, permisos o flexibilidad de horario como reconocimiento a logros extraordinarios.</li>
      </ul>

      <h2>El Reconocimiento en la Prevención del Burnout</h2>
      <p>
        Una de las tres dimensiones del <Link href="/salud-mental/burnout-sindrome-agotamiento/">síndrome de burnout</Link> es la <em>baja realización personal</em>: la sensación de que el trabajo no vale la pena o de que el esfuerzo realizado no produce resultados significativos. El reconocimiento sistemático y genuino es el antídoto más directo para esta dimensión del agotamiento.
      </p>
      <p>
        Las organizaciones que implementan sistemas formales e informales de reconocimiento reportan mejoras en el bienestar general del equipo incluso sin cambios en la <Link href="/factores-riesgo/carga-de-trabajo/">carga de trabajo</Link>, porque el sentido de valor percibido actúa como un amortiguador natural del estrés.
      </p>

      <ExpertCallout
        text="Talentoría cuenta con una metodología para diseñar sistemas de reconocimiento al desempeño integrados al ciclo de evaluación NOM-035, que permiten demostrar mejoras measurables en el Entorno Organizacional Favorable en la siguiente ronda de diagnóstico."
        linkText="Diseñar el sistema de reconocimiento de su empresa"
        variant="banner"
      />
    </PillarTemplate>
  );
}
