import Link from 'next/link';
import PillarTemplate from '@/components/PillarTemplate';
import ExpertCallout from '@/components/ExpertCallout';
import JornadaCalc from '@/components/tools/JornadaCalc';

export const metadata = {
  title: 'Jornada Laboral y Equilibrio Vida-Trabajo en México',
  description: 'Análisis de la jornada excesiva como factor de riesgo psicosocial según la NOM-035: límites legales LFT, interferencia familia-trabajo, horas extra y estrategias de equilibrio.',
  alternates: { canonical: '/factores-riesgo/jornada-y-vida-personal/' },
  openGraph: { url: '/factores-riesgo/jornada-y-vida-personal/' },
};

const relatedLinks = [
  { href: '/factores-riesgo/carga-de-trabajo/', label: 'Carga de Trabajo' },
  { href: '/salud-mental/estres-laboral-cronico/', label: 'Estrés Laboral Crónico' },
  { href: '/nom-035/multas-sanciones-incumplimiento/', label: 'Multas por Incumplimiento' },
  { href: '/herramientas/evaluador-jornada-laboral/', label: 'Evaluador de Jornada' },
  { href: '/entorno-favorable/participacion-y-comunicacion/', label: 'Participación y Comunicación' },
];

export default function JornadaPage() {
  return (
    <PillarTemplate
      category="Factores de Riesgo"
      categoryLink="/factores-riesgo/"
      title="Jornada Laboral y Equilibrio Vida-Trabajo en México"
      introduction="México es uno de los países con mayor número de horas trabajadas por año en la OCDE. La NOM-035 reconoce que la jornada excesiva y la interferencia entre el trabajo y la vida personal son factores de riesgo psicosocial que el patrón debe evaluar, controlar y reducir activamente."
      tools={<JornadaCalc />}
      relatedLinks={relatedLinks}
    >
      <h2>El Marco Legal de la Jornada Laboral en México</h2>
      <p>
        La <strong>Ley Federal del Trabajo (LFT)</strong> establece límites claros a la jornada ordinaria: <strong>máximo 8 horas diarias</strong> en jornada diurna, 7 horas en nocturna y 7.5 en mixta. La semana laboral no puede superar las <strong>48 horas ordinarias</strong>. Las horas extra no deben exceder tres horas diarias ni tres veces por semana, y deben pagarse con un 100% de recargo sobre el salario ordinario.
      </p>
      <p>
        Sin embargo, la NOM-035 va más allá del cumplimiento legal de los límites horarios. Reconoce que incluso dentro de los límites permitidos, la <em>percepción de interferencia</em> entre el trabajo y la vida personal constituye un factor de riesgo psicosocial que puede afectar la salud mental del trabajador.
      </p>

      <h2>Interferencia Trabajo-Familia: El Riesgo Invisible</h2>
      <p>
        La interferencia trabajo-familia ocurre cuando las <strong>demandas del trabajo impiden cumplir con responsabilidades o necesidades personales y familiares</strong>. Esto incluye no poder atender a los hijos, cancelar planes personales de forma sistemática, llevar trabajo a casa en horarios nocturnos o ser contactado fuera de la jornada por mensajes o llamadas de trabajo.
      </p>
      <p>
        La tecnología ha difuminado peligrosamente los límites entre el tiempo de trabajo y el descanso. El correo corporativo accesible desde el celular, los grupos de WhatsApp laborales y las videoconferencias en horario no laboral son fuentes frecuentes de este tipo de interferencia en el México moderno, y la <Link href="/nom-035/guias-referencia-oficiales/">Guía de Referencia II</Link> los evalúa explícitamente.
      </p>

      <h3>El "Derecho a la Desconexión Digital"</h3>
      <p>
        Aunque México no cuenta aún con una ley específica de desconexión digital tan robusta como España o Francia, la NOM-035 y la propia LFT —tras sus reformas de teletrabajo— establecen el principio de que el tiempo de descanso debe ser efectivo. Las empresas que implementan políticas de desconexión fuera de horario han reportado mejoras significativas en los indicadores de bienestar sin impacto negativo en la productividad.
      </p>

      <blockquote>
        "En México trabajamos más horas que en Alemania, Japón o Estados Unidos. Pero no somos más productivos: somos más agotados. La NOM-035 es una oportunidad para empezar a medir el éxito en resultados, no en horas frente al escritorio."
      </blockquote>

      <ExpertCallout
        text="Según los datos recopilados por Talentoría en diagnósticos NOM-035 en México, el 68% de los trabajadores en empresas de servicios reporta interferencia trabajo-familia de nivel Medio o superior. Este indicador correlaciona directamente con la intención de renuncia."
        linkText="Ver los datos del sector servicios"
      />

      <h2>Horas Extra: Entre el Derecho y el Riesgo</h2>
      <p>
        Las horas extra son legalmente permitidas, pero su uso sistemático como sustituto de la planificación adecuada es una señal de alerta organizacional. Cuando los trabajadores perciben que las horas extra son <em>implícitamente obligatorias</em> para mantener su puesto o demostrar compromiso, la LFT y la NOM-035 coinciden en calificarlo como una condición de riesgo que debe corregirse.
      </p>
      <p>
        Un inspector de la STPS puede solicitar registros de asistencia y comparar la jornada real con la establecida en los contratos. Una discrepancia sistemática y no remunerada correctamente es una infracción doble: a la LFT y a la NOM-035 como factor de riesgo documentado.
      </p>

      <h2>Estrategias de Intervención para la Gestión de Jornada</h2>
      <ul>
        <li><strong>Políticas de desconexión digital:</strong> Establecer horarios claros de no-contacto y comunicarlos a toda la organización, incluyendo a los mandos directivos.</li>
        <li><strong>Planificación realista de proyectos:</strong> Revisar los procesos de estimación de tiempos para que los plazos sean alcanzables sin jornadas extendidas sistemáticas.</li>
        <li><strong>Indicadores de bienestar:</strong> Monitorear regularmente los niveles de horas extra y la percepción de interferencia familia-trabajo como KPIs del área de Capital Humano.</li>
        <li><strong>Cultura del resultado:</strong> Migrar de una cultura de presencia a una de resultados: evaluar el desempeño por objetivos logrados, no por horas registradas.</li>
        <li><strong>Espacios de recuperación:</strong> Garantizar que los períodos de descanso (vacaciones, días festivos) sean respetados y no interrumpidos por requerimientos laborales.</li>
      </ul>

      <h2>La Conexión con la Retención de Talento</h2>
      <p>
        La interferencia trabajo-familia es una de las principales razones declaradas de renuncia voluntaria en México, especialmente entre los grupos generacionales Millennial y Centennial. Según estudios del mercado laboral nacional, el equilibrio vida-trabajo supera al salario como factor de decisión de permanencia en la empresa para más del 60% de los trabajadores menores de 40 años.
      </p>
      <p>
        Gestionar bien la jornada no es solo un requerimiento de la NOM-035; es una estrategia directa de <Link href="/salud-mental/retencion-talento-bienestar/">retención de talento</Link> en un mercado laboral cada vez más competitivo.
      </p>

      <ExpertCallout
        text="Talentoría ha documentado casos de empresas que redujeron su tasa de rotación en un 35% en 18 meses simplemente implementando políticas de desconexión digital y revisando la planificación de proyectos para eliminar las horas extra sistemáticas."
        linkText="Leer el caso de reducción de rotación"
        variant="banner"
      />
    </PillarTemplate>
  );
}
