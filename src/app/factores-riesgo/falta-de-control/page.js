import Link from 'next/link';
import PillarTemplate from '@/components/PillarTemplate';
import ExpertCallout from '@/components/ExpertCallout';

export const metadata = {
  title: 'Falta de Control sobre el Trabajo y Estrés Laboral',
  description: 'Cómo la falta de autonomía y control sobre el trabajo genera estrés psicosocial según la NOM-035. Estrategias para incrementar la autonomía y reducir el riesgo laboral.',
  alternates: { canonical: '/factores-riesgo/falta-de-control/' },
  openGraph: { url: '/factores-riesgo/falta-de-control/' },
};

const relatedLinks = [
  { href: '/factores-riesgo/carga-de-trabajo/', label: 'Carga de Trabajo' },
  { href: '/factores-riesgo/liderazgo-y-relaciones/', label: 'Liderazgo y Relaciones' },
  { href: '/entorno-favorable/definicion-de-responsabilidades/', label: 'Claridad de Responsabilidades' },
  { href: '/salud-mental/estres-laboral-cronico/', label: 'Estrés Laboral Crónico' },
  { href: '/nom-035/guias-referencia-oficiales/', label: 'Guías de Referencia' },
];

export default function FaltaControlPage() {
  return (
    <PillarTemplate
      category="Factores de Riesgo"
      categoryLink="/factores-riesgo/"
      title="Falta de Control sobre el Trabajo: Autonomía y Estrés Laboral"
      introduction="Cuando un trabajador no tiene influencia sobre cómo, cuándo o con qué métodos realiza su trabajo, experimenta una pérdida de control que la psicología organizacional identifica como uno de los factores de riesgo más potentes. La NOM-035 obliga a las empresas a evaluar y corregir esta condición."
      relatedLinks={relatedLinks}
    >
      <h2>El Modelo Demanda-Control-Apoyo y la NOM-035</h2>
      <p>
        El dominio de <strong>falta de control</strong> en la NOM-035 se fundamenta en el influyente <em>Modelo de Demanda-Control</em> de Robert Karasek, uno de los marcos teóricos más validados en psicología ocupacional. Este modelo postula que el estrés dañino no proviene únicamente de las demandas del trabajo, sino de la combinación entre demandas elevadas y <strong>bajo control</strong> sobre la propia tarea.
      </p>
      <p>
        En términos prácticos: un neurocirujano tiene una demanda extremadamente alta, pero también un control técnico elevado sobre su trabajo. Ese equilibrio protege su salud mental. Un operador de call center que recibe llamadas continuas, no puede descansar cuando lo necesita, debe seguir un guión rígido y es evaluado por métricas que no controla, experimenta demanda alta con control bajo: la combinación más dañina.
      </p>

      <h2>Dimensiones del Control Evaluadas por la Norma</h2>
      <h3>Autonomía sobre el Método</h3>
      <p>
        ¿Puede el trabajador decidir <em>cómo</em> realizar su tarea dentro de los objetivos establecidos? La microgestión excesiva, los procedimientos ultra-rígidos sin margen de adaptación y la vigilancia electrónica constante reducen drásticamente esta autonomía y aumentan la tensión psicológica.
      </p>

      <h3>Control sobre el Ritmo de Trabajo</h3>
      <p>
        ¿Puede el colaborador regular su propio ritmo? ¿Puede tomar un descanso breve cuando lo necesita sin que esto tenga consecuencias? En entornos de producción masiva o atención continua al cliente, el ritmo está completamente dictado por la operación, lo que elimina esta dimensión de control y eleva el riesgo psicosocial.
      </p>

      <h3>Participación en Decisiones</h3>
      <p>
        ¿Se consulta al trabajador cuando se toman decisiones que afectan directamente su trabajo? ¿Sus sugerencias son consideradas? La percepción de no ser escuchado ni tomado en cuenta erosiona el sentido de <Link href="/entorno-favorable/sentido-de-pertenencia/">pertenencia</Link> y aumenta el cinismo organizacional, precursor directo del <Link href="/salud-mental/burnout-sindrome-agotamiento/">burnout</Link>.
      </p>

      <h3>Posibilidad de Aplicar Habilidades Propias</h3>
      <p>
        Cuando un colaborador percibe que su trabajo no le permite utilizar o desarrollar sus competencias, experimenta lo que la psicología llama <em>subempleo subjetivo</em>. Este factor es especialmente relevante en puestos de baja cualificación o en procesos de automatización donde el rol humano se reduce a la supervisión de máquinas.
      </p>

      <blockquote>
        "El trabajador que siente que no tiene voz ni voto sobre su propio trabajo no es solo alguien insatisfecho: es alguien cuyo sistema de estrés opera en modo crónico. Y las organizaciones que normalizan este estado pagan el precio en forma de ausentismo, errores y rotación."
      </blockquote>

      <ExpertCallout
        text="Según el análisis metodológico de Talentoría, la falta de control es el segundo factor de riesgo más frecuente en los diagnósticos NOM-035 de empresas de manufactura en México, después de la carga cuantitativa."
        linkText="Ver el análisis sectorial de Talentoría"
      />

      <h2>Estrategias de Intervención para Incrementar el Control</h2>
      <p>
        Cuando el diagnóstico detecta niveles de riesgo Medio o Superior en este dominio, el programa de intervención debe incluir medidas tanto a nivel organizacional como de liderazgo:
      </p>
      <ul>
        <li><strong>Rediseño de procedimientos:</strong> Identificar las reglas y protocolos que limitan innecesariamente la autonomía y flexibilizarlos donde sea operativamente viable.</li>
        <li><strong>Delegación efectiva:</strong> Capacitar a mandos medios para delegar con claridad: dar el <em>qué</em> y el <em>para qué</em>, pero permitir que el colaborador decida el <em>cómo</em>.</li>
        <li><strong>Mecanismos de participación:</strong> Crear canales formales y sistemáticos para que los trabajadores aporten ideas sobre la mejora de sus propios procesos (círculos de calidad, buzón de sugerencias con respuesta garantizada).</li>
        <li><strong>Flexibilidad de horario:</strong> Donde la operación lo permita, permitir al colaborador gestionar sus horarios o el orden de sus tareas dentro de los objetivos establecidos.</li>
      </ul>

      <h2>Conexión con la Claridad de Responsabilidades</h2>
      <p>
        Existe una relación bidireccional entre la falta de control y la <Link href="/entorno-favorable/definicion-de-responsabilidades/">ambigüedad de rol</Link>: cuando el trabajador no sabe exactamente qué se espera de él, tampoco puede ejercer control sobre su trabajo porque no tiene claridad sobre sus márgenes de actuación. Ambos factores deben abordarse de forma conjunta en el programa de intervención.
      </p>
      <p>
        Del mismo modo, un <Link href="/factores-riesgo/liderazgo-y-relaciones/">estilo de liderazgo</Link> controlador y poco participativo es la principal fuente organizacional de falta de control percibido. Los programas de desarrollo de liderazgo son, por tanto, una intervención de alto impacto para este factor de riesgo.
      </p>

      <ExpertCallout
        text="Talentoría ha desarrollado talleres de 'liderazgo habilitador' específicamente diseñados para reducir la percepción de falta de control en equipos de trabajo, con resultados medibles en las rondas posteriores de diagnóstico NOM-035."
        linkText="Conocer los programas de liderazgo de Talentoría"
        variant="banner"
      />
    </PillarTemplate>
  );
}
