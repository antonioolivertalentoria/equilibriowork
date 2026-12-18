import Link from 'next/link';
import PillarTemplate from '@/components/PillarTemplate';
import ExpertCallout from '@/components/ExpertCallout';
import LiderazgoTest from '@/components/tools/LiderazgoTest';

export const metadata = {
  title: 'Liderazgo Negativo y Relaciones Laborales como Factor de Riesgo NOM-035',
  description: 'Análisis del impacto del liderazgo negativo, la ambigüedad de rol y las relaciones interpersonales disfuncionales en el estrés laboral según la NOM-035-STPS-2018.',
  alternates: { canonical: '/factores-riesgo/liderazgo-y-relaciones/' },
  openGraph: { url: '/factores-riesgo/liderazgo-y-relaciones/' },
};

const relatedLinks = [
  { href: '/factores-riesgo/falta-de-control/', label: 'Falta de Control sobre el Trabajo' },
  { href: '/factores-riesgo/violencia-laboral-protocolos/', label: 'Violencia Laboral' },
  { href: '/entorno-favorable/definicion-de-responsabilidades/', label: 'Claridad de Responsabilidades' },
  { href: '/salud-mental/burnout-sindrome-agotamiento/', label: 'Síndrome de Burnout' },
  { href: '/herramientas/test-liderazgo-positivo/', label: 'Test de Liderazgo Positivo' },
];

export default function LiderazgoPage() {
  return (
    <PillarTemplate
      category="Factores de Riesgo"
      categoryLink="/factores-riesgo/"
      title="Liderazgo Negativo y Relaciones Laborales Tóxicas como Factores de Riesgo"
      introduction="El líder inmediato es el factor individual con mayor impacto sobre la experiencia psicosocial del trabajador. Un liderazgo deficiente no es un problema de 'personalidad': es una condición de riesgo que la NOM-035 obliga a identificar, medir y corregir con el mismo rigor que cualquier otro peligro en el lugar de trabajo."
      tools={<LiderazgoTest />}
      relatedLinks={relatedLinks}
    >
      <h2>Por qué el Liderazgo es Central en la NOM-035</h2>
      <p>
        La norma dedica un dominio específico al <strong>liderazgo y las relaciones en el trabajo</strong> porque la evidencia científica es contundente: el estilo de mando del supervisor directo explica más varianza en el bienestar psicológico del trabajador que la propia carga de trabajo, las condiciones físicas o el salario. El trabajador no renuncia a la empresa; renuncia a su jefe.
      </p>
      <p>
        Para la NOM-035, el liderazgo evaluable incluye la relación entre el patrón o sus representantes (supervisores, coordinadores, gerentes) y los trabajadores. Un liderazgo deficiente se caracteriza por tres falencias fundamentales: <em>falta de claridad</em> en las instrucciones, <em>ausencia de apoyo social</em> en la resolución de problemas, y <em>comunicación punitiva o inexistente</em>.
      </p>

      <h2>Características del Liderazgo Negativo según la Norma</h2>
      <h3>Ambigüedad e Inconsistencia en las Instrucciones</h3>
      <p>
        Cuando el trabajador no sabe con precisión qué se espera de él, o recibe instrucciones contradictorias de diferentes niveles de mando, experimenta lo que la psicología organizacional denomina <em>conflicto de rol</em>. Esta condición genera una tensión constante que agota los recursos cognitivos y emocionales del individuo. Está directamente relacionada con la necesidad de una <Link href="/entorno-favorable/definicion-de-responsabilidades/">definición clara de responsabilidades</Link>.
      </p>

      <h3>Ausencia de Apoyo Social del Supervisor</h3>
      <p>
        El apoyo social del líder actúa como un <strong>amortiguador del estrés</strong>: cuando el trabajador sabe que puede acudir a su supervisor ante una dificultad técnica o personal sin recibir críticas, el impacto psicosocial de la sobrecarga se reduce significativamente. Su ausencia hace que el mismo nivel de carga de trabajo sea mucho más dañino para la salud.
      </p>

      <h3>Retroalimentación Nula o Punitiva</h3>
      <p>
        Un colaborador que nunca recibe retroalimentación sobre su desempeño opera en un estado de incertidumbre permanente. Y uno que solo recibe críticas sin reconocimiento desarrolla una actitud defensiva que bloquea el aprendizaje y el crecimiento. Ambos patrones aumentan el riesgo de <Link href="/salud-mental/burnout-sindrome-agotamiento/">burnout</Link> y rotación.
      </p>

      <h3>Falta de Reconocimiento al Esfuerzo</h3>
      <p>
        El <Link href="/entorno-favorable/reconocimiento-al-desempeno/">reconocimiento</Link> no es un "extra" discrecional; es una necesidad psicológica documentada. Los líderes que sistemáticamente ignoran el esfuerzo y los logros de sus equipos generan desmotivación progresiva y un clima de cinismo que el resto del equipo absorbe rápidamente.
      </p>

      <blockquote>
        "La toxicidad del liderazgo es contagiosa en ambas direcciones. Un líder que maltrata a su equipo crea trabajadores que maltratan a sus clientes. Y un líder que ignora el bienestar de su equipo crea colaboradores que ignoran los resultados del negocio."
      </blockquote>

      <ExpertCallout
        href="https://talentoria.com/capacitacion-personal/"
        text="En el análisis de Talentoría sobre más de 150 diagnósticos NOM-035 realizados en México, el dominio de Liderazgo y Relaciones es el que muestra mayor correlación con las tasas de rotación voluntaria: por cada punto de riesgo adicional en este dominio, la intención de renuncia aumenta en un 12%."
        linkText="Ver el análisis completo de Talentoría"
      />

      <h2>Relaciones Interpersonales Disfuncionales</h2>
      <p>
        Más allá del liderazgo, la NOM-035 también evalúa la calidad de las relaciones entre compañeros. Las dinámicas de <strong>competencia desleal, exclusión social, chismes organizacionales</strong> y conflictos interpersonales no resueltos erosionan la seguridad psicológica del equipo y generan un entorno hostil que predispone a la <Link href="/factores-riesgo/violencia-laboral-protocolos/">violencia laboral</Link>.
      </p>
      <p>
        La <em>seguridad psicológica</em> —el grado en que los miembros de un equipo se sienten seguros para expresar ideas, hacer preguntas y señalar errores sin temor a represalias— es el predictor más fuerte de la innovación y el aprendizaje organizacional. Su destrucción sistemática a través de relaciones tóxicas es un riesgo psicosocial de primer orden.
      </p>

      <h2>Intervenciones de Alto Impacto</h2>
      <ul>
        <li><strong>Diagnóstico 360 de liderazgo:</strong> Evaluar el estilo de mando de los supervisores desde la perspectiva de sus propios equipos, con metodología anónima y confidencial.</li>
        <li><strong>Formación en liderazgo habilitador:</strong> Programas específicos para desarrollar habilidades de retroalimentación constructiva, escucha activa y gestión del conflicto.</li>
        <li><strong>Protocolos de resolución de conflictos:</strong> Establecer mecanismos claros y accesibles para mediar en conflictos interpersonales antes de que escalen.</li>
        <li><strong>Cultura de reconocimiento:</strong> Institucionalizar prácticas de reconocimiento al desempeño que sean justas, oportunas y visibles para todo el equipo.</li>
      </ul>

      <ExpertCallout
        text="Los programas de desarrollo de liderazgo de Talentoría están diseñados específicamente para el contexto normativo de la NOM-035 y producen mejoras medibles en las rondas posteriores de diagnóstico, especialmente en los dominios de Liderazgo y Relaciones."
        linkText="Conocer los programas de liderazgo"
        variant="banner"
      />
    </PillarTemplate>
  );
}
