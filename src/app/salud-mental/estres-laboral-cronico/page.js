import Link from 'next/link';
import PillarTemplate from '@/components/PillarTemplate';
import ExpertCallout from '@/components/ExpertCallout';

export const metadata = {
  title: 'Estrés Laboral Crónico: Causas, Síntomas y Prevención',
  description: 'Guía técnica sobre el estrés laboral crónico en México: diferencias con el estrés agudo, impacto en la salud, señales de alarma organizacional y estrategias de intervención NOM-035.',
  alternates: { canonical: '/salud-mental/estres-laboral-cronico/' },
  openGraph: { url: '/salud-mental/estres-laboral-cronico/' },
};

const relatedLinks = [
  { href: '/salud-mental/burnout-sindrome-agotamiento/', label: 'Síndrome de Burnout' },
  { href: '/salud-mental/ansiedad-laboral/', label: 'Ansiedad Laboral' },
  { href: '/factores-riesgo/carga-de-trabajo/', label: 'Carga de Trabajo' },
  { href: '/factores-riesgo/liderazgo-y-relaciones/', label: 'Liderazgo y Relaciones' },
  { href: '/nom-035/guias-referencia-oficiales/', label: 'Evaluación con Guías NOM-035' },
];

export default function EstresPage() {
  return (
    <PillarTemplate
      category="Salud Mental"
      categoryLink="/salud-mental/"
      title="Estrés Laboral Crónico: Causas, Síntomas y Prevención Organizacional"
      introduction="El estrés laboral crónico es la respuesta fisiopatológica del organismo ante una exposición prolongada a condiciones de trabajo que superan los recursos del individuo. No es una debilidad personal ni un problema de actitud: es una enfermedad de origen ocupacional que la NOM-035 obliga a prevenir."
      relatedLinks={relatedLinks}
    >
      <h2>Estrés Agudo vs. Estrés Crónico: Una Distinción Fundamental</h2>
      <p>
        El <strong>estrés agudo</strong> es una respuesta adaptativa normal y necesaria. Ante un plazo urgente, una presentación importante o una emergencia operativa, el sistema nervioso activa la respuesta de "lucha o huida", liberando cortisol y adrenalina que mejoran temporalmente el rendimiento, la memoria de trabajo y la velocidad de decisión. Sin este mecanismo, el desempeño humano sería plano e ineficiente.
      </p>
      <p>
        El problema surge cuando esta respuesta se activa de forma <strong>continua y sin periodos de recuperación</strong>. El <em>estrés laboral crónico</em> es exactamente eso: el sistema nervioso autónomo operando en modo de emergencia durante días, semanas o meses, sin que el cerebro perciba el alivio que activaría los mecanismos de reparación y recuperación. Este estado continuado produce daños fisiológicos documentados y cuantificables.
      </p>

      <h2>Los Cinco Grupos de Síntomas del Estrés Crónico</h2>
      <h3>1. Síntomas Cognitivos</h3>
      <p>
        Deterioro de la memoria a corto plazo, dificultad para concentrarse en tareas que antes resultaban fáciles, pensamiento acelerado y difícil de detener, incapacidad para tomar decisiones simples, tendencia al pensamiento catastrófico. Estos síntomas impactan directamente la productividad y elevan el riesgo de errores operativos.
      </p>

      <h3>2. Síntomas Emocionales</h3>
      <p>
        Irritabilidad excesiva y desproporcionada ante situaciones menores, labilidad emocional (cambios bruscos de humor), sensación persistente de dread o temor indefinido, pérdida del sentido del humor, y en etapas avanzadas, un embotamiento emocional que es el preludio clínico del <Link href="/salud-mental/burnout-sindrome-agotamiento/">burnout</Link>.
      </p>

      <h3>3. Síntomas Físicos</h3>
      <p>
        Cefaleás tensionales frecuentes, contracturas musculares (especialmente en cuello, hombros y espalda baja), problemas gastrointestinales funcionales (síndrome de colon irritable, gastritis crónica), alteraciones del sueño (insomnio de conciliación, despertar a las 3-4 AM), fatiga que no mejora con el descanso, e hipertensión arterial de inicio.
      </p>

      <h3>4. Síntomas Conductuales</h3>
      <p>
        Aumento del ausentismo o presentismo (asistir al trabajo sin rendir), aislamiento social, incremento en el consumo de sustancias (cafeína, alcohol, tabaco, benzodiacepinas), postergación sistemática de tareas, y una disminución observable del cuidado personal.
      </p>

      <h3>5. Síntomas Organizacionales</h3>
      <p>
        Cuando el estrés es colectivo, la organización lo expresa a través de indicadores medibles: <Link href="/herramientas/calculadora-costo-rotacion/">incremento de la rotación</Link>, aumento del ausentismo, deterioro de la calidad del servicio, más quejas de clientes, más conflictos interpersonales, más accidentes de trabajo. Estos son las "fiebre" con las que la organización expresa una infección sistémica de estrés.
      </p>

      <blockquote>
        "El estrés crónico es la única enfermedad en la que la persona siente que 'no puede permitirse estar enferma'. Y esa misma percepción es parte de la patología. La organización que permite este estado no solo daña a sus trabajadores: se daña a sí misma."
      </blockquote>

      <ExpertCallout
        text="Según el análisis de Talentoría sobre diagnósticos NOM-035 en empresas mexicanas, el estrés laboral crónico es la condición subyacente en el 85% de los casos de burnout y en el 70% de los conflictos interpersonales de alta intensidad en el lugar de trabajo."
        linkText="Ver el análisis clínico de Talentoría"
      />

      <h2>Factores de Riesgo Organizacionales más Frecuentes</h2>
      <p>
        La NOM-035 identifica los principales factores de riesgo que generan estrés crónico en el contexto laboral mexicano:
      </p>
      <ul>
        <li><Link href="/factores-riesgo/carga-de-trabajo/"><strong>Carga de trabajo excesiva</strong></Link> de forma sostenida sin períodos adecuados de recuperación.</li>
        <li><Link href="/factores-riesgo/falta-de-control/"><strong>Falta de control</strong></Link> sobre el propio trabajo, el ritmo y los métodos.</li>
        <li><Link href="/factores-riesgo/liderazgo-y-relaciones/"><strong>Liderazgo negativo</strong></Link>, retroalimentación punitiva o supervisión excesiva.</li>
        <li><strong>Inseguridad laboral</strong> percibida: miedo a perder el empleo, contratos precarios, restructuras frecuentes.</li>
        <li><strong>Inequidad percibida</strong>: sensación de que el esfuerzo no es proporcional a la recompensa recibida.</li>
        <li><Link href="/factores-riesgo/jornada-y-vida-personal/"><strong>Interferencia trabajo-familia</strong></Link> constante y sin posibilidad de recuperación.</li>
      </ul>

      <h2>Estrategias de Prevención Organizacional</h2>
      <p>
        La intervención más efectiva sobre el estrés crónico es la <strong>intervención primaria</strong>: eliminar o reducir los factores de riesgo antes de que generen el daño. Esto es precisamente lo que exige la NOM-035. Sin embargo, la organización también debe contar con intervenciones secundarias (apoyo al trabajador expuesto) y terciarias (atención al trabajador ya afectado).
      </p>
      <ul>
        <li><strong>Intervención primaria:</strong> Rediseño de puestos, mejora del liderazgo, redistribución de cargas, políticas de desconexión digital.</li>
        <li><strong>Intervención secundaria:</strong> Programas de manejo del estrés, pausas activas, acceso a orientación psicológica preventiva.</li>
        <li><strong>Intervención terciaria:</strong> Canalización a servicios de salud mental especializados, con seguimiento documentado por parte del área de RH.</li>
      </ul>

      <ExpertCallout
        text="Talentoría cuenta con un programa de 'Primeros auxilios psicológicos laborales' diseñado para que los líderes de equipo puedan identificar señales tempranas de estrés crónico y actuar preventivamente antes de que el caso requiera una intervención clínica."
        linkText="Conocer el programa de primeros auxilios psicológicos"
        variant="banner"
      />
    </PillarTemplate>
  );
}
