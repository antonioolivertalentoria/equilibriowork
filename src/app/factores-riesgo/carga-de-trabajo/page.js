import Link from 'next/link';
import PillarTemplate from '@/components/PillarTemplate';
import ExpertCallout from '@/components/ExpertCallout';
import CargaEvaluator from '@/components/tools/CargaEvaluator';

export const metadata = {
  title: 'Carga de Trabajo como Factor de Riesgo Psicosocial',
  description: 'Análisis técnico de la carga de trabajo bajo la NOM-035: tipos (cuantitativa, mental, emocional), impacto fisiológico, evaluación y estrategias de intervención para empresas en México.',
  alternates: { canonical: '/factores-riesgo/carga-de-trabajo/' },
  openGraph: { url: '/factores-riesgo/carga-de-trabajo/' },
};

const relatedLinks = [
  { href: '/factores-riesgo/falta-de-control/', label: 'Falta de Control sobre el Trabajo' },
  { href: '/factores-riesgo/jornada-y-vida-personal/', label: 'Jornada y Vida Personal' },
  { href: '/salud-mental/estres-laboral-cronico/', label: 'Estrés Laboral Crónico' },
  { href: '/nom-035/guias-referencia-oficiales/', label: 'Guías de Referencia NOM-035' },
  { href: '/herramientas/evaluador-carga-trabajo/', label: 'Herramienta: Evaluador de Carga' },
];

export default function CargaPage() {
  return (
    <PillarTemplate
      category="Factores de Riesgo"
      categoryLink="/factores-riesgo/"
      title="Carga de Trabajo como Factor de Riesgo Psicosocial"
      introduction="La carga de trabajo es el predictor más poderoso del estrés laboral crónico en México. La NOM-035 la reconoce como uno de los cinco dominios críticos de evaluación porque, cuando se desequilibra, desencadena una cascada de consecuencias que afectan tanto la salud del trabajador como los resultados del negocio."
      tools={<CargaEvaluator />}
      relatedLinks={relatedLinks}
    >
      <h2>¿Qué es la Carga de Trabajo según la NOM-035?</h2>
      <p>
        Para la <strong>NOM-035-STPS-2018</strong>, la carga de trabajo no se limita al volumen de tareas físicas. El análisis técnico exige considerar tres dimensiones simultáneas: la <em>cantidad</em> de trabajo asignado, la <em>complejidad cognitiva</em> de las tareas y las <em>demandas emocionales</em> que impone el rol. Una carga desequilibrada en cualquiera de estas dimensiones constituye un factor de riesgo psicosocial que el patrón está obligado a identificar y controlar.
      </p>
      <p>
        El concepto clave aquí es la <strong>discrepancia</strong>: la brecha percibida entre lo que se exige al trabajador y los recursos (tiempo, habilidades, apoyo) disponibles para cumplirlo. Cuando esta brecha es persistente, el sistema nervioso entra en un estado de alerta crónica que, con el tiempo, deriva en enfermedades psicosomáticas mesurables.
      </p>

      <h2>Los Tres Tipos de Carga de Trabajo</h2>
      <h3>1. Carga Cuantitativa: El Problema del Tiempo</h3>
      <p>
        La carga cuantitativa ocurre cuando el volumen de trabajo asignado <strong>excede el tiempo disponible</strong> dentro de la jornada laboral. Es el escenario del trabajador que sistematicamente no termina sus tareas, que lleva trabajo a casa o que extiende su jornada de forma rutinaria.
      </p>
      <p>
        En México, este fenómeno es especialmente crítico: según el IMSS, somos uno de los países de la OCDE con más horas trabajadas por año, pero no necesariamente con mayor productividad. La presión temporal crónica genera un estado de urgencia permanente que agota los recursos cognitivos del individuo y eleva el riesgo de <Link href="/salud-mental/estres-laboral-cronico/">estrés crónico</Link> y errores operativos.
      </p>

      <h3>2. Carga Mental y Cognitiva: La Economía Digital</h3>
      <p>
        Involucra el esfuerzo intelectual sostenido: la toma de decisiones bajo incertidumbre, la atención dividida entre múltiples tareas y la necesidad de procesar grandes volúmenes de información. En el contexto de la transformación digital, este tipo de carga ha crecido exponencialmente en sectores que antes eran considerados de "bajo riesgo".
      </p>
      <p>
        El uso de múltiples plataformas simultáneas, la expectativa de respuesta inmediata a mensajes fuera de horario y la gestión de proyectos en paralelo son formas modernas de sobrecarga cognitiva que la NOM-035 obliga a las empresas a reconocer y gestionar activamente.
      </p>

      <h3>3. Carga Emocional: El Desgaste de Servir</h3>
      <p>
        Predominante en sectores de servicios, salud, educación y atención a clientes. Ocurre cuando el trabajador debe gestionar no solo sus propias emociones, sino también las de terceros: pacientes con dolor, clientes frustrados, usuarios vulnerables. Sin los apoyos adecuados, este desgaste deriva en <Link href="/salud-mental/burnout-sindrome-agotamiento/">burnout</Link> de manera más rápida que cualquier otro tipo de carga.
      </p>

      <blockquote>
        "No es el trabajo lo que agota, sino la ausencia de los recursos necesarios para afrontarlo. La carga excesiva sin apoyo social, sin autonomía y sin reconocimiento es la fórmula más eficiente para destruir el capital humano de una organización."
      </blockquote>

      <h2>Impacto Fisiológico de la Sobrecarga Sostenida</h2>
      <p>
        Cuando el cerebro percibe una carga superior a sus recursos, activa el <strong>eje hipotálamo-hipófisis-suprarrenal</strong>, liberando cortisol y adrenalina. Este estado de alerta es útil en emergencias agudas, pero cuando se mantiene de forma crónica durante semanas o meses, produce:
      </p>
      <ul>
        <li>Fatiga crónica que no se recupera con el descanso habitual.</li>
        <li>Deterioro de la memoria a corto plazo y de la capacidad de concentración.</li>
        <li>Disminución de la función inmunológica: más infecciones, más incapacidades.</li>
        <li>Enfermedades cardiovasculares y gastrointestinales de origen psicosomático.</li>
        <li>Alteraciones del sueño que retroalimentan el deterioro cognitivo.</li>
      </ul>
      <p>
        Desde una perspectiva de gestión empresarial, esto se traduce en ausentismo creciente, errores operativos, accidentes de trabajo y una rotación de personal que puede representar entre 6 y 9 meses de salario por cada baja según análisis del mercado laboral mexicano.
      </p>

      <ExpertCallout
        text="En su análisis de más de 200 diagnósticos realizados en México, el equipo de Talentoría identificó la carga cuantitativa como el factor de riesgo más frecuentemente detectado en niveles 'Alto' y 'Muy Alto', especialmente en empresas de manufactura y servicios financieros."
        linkText="Ver el análisis de sectores de Talentoría"
      />

      <h2>Estrategias de Intervención Recomendadas por la NOM-035</h2>
      <p>
        La norma exige que, cuando se detecta un nivel de riesgo Medio, Alto o Muy Alto en el dominio de carga de trabajo, el patrón implemente un <strong>programa de acciones preventivas y correctivas</strong>. Las intervenciones más efectivas incluyen:
      </p>
      <ul>
        <li><strong>Rediseño de puestos:</strong> Revisar que las descripciones de cargo reflejen la realidad operativa y distribuir las cargas de forma equitativa.</li>
        <li><strong>Gestión de prioridades:</strong> Capacitar a los equipos en metodologías de priorización (Eisenhower, OKRs) para eliminar la cultura de la urgencia permanente.</li>
        <li><strong>Pausas activas:</strong> Protocolos de recuperación mental de 5 a 10 minutos cada 90 minutos de trabajo sostenido, fundamentados en ergonomía cognitiva.</li>
        <li><strong>Revisión de metas:</strong> Asegurar que los objetivos asignados sean realistas y alcanzables dentro de la jornada laboral ordinaria.</li>
        <li><strong>Apoyo social de supervisión:</strong> Capacitar a líderes para detectar señales tempranas de sobrecarga en sus equipos y actuar preventivamente.</li>
      </ul>

      <h2>Cómo la STPS Evalúa la Carga de Trabajo en una Inspección</h2>
      <p>
        Durante una visita de la STPS, el inspector puede solicitar evidencia de cómo el centro de trabajo distribuye y monitorea las cargas de trabajo. Debe poder demostrar que existen mecanismos para redistribuir tareas en picos de demanda y que la asignación de horas extra no es una solución sistemática a problemas de planeación, sino una excepción documentada y remunerada conforme a la Ley Federal del Trabajo.
      </p>
      <p>
        Si su organización enfrenta altos índices de errores operativos, ausentismo o rotación, la carga mal gestionada es con frecuencia la causa raíz. Una <Link href="/nom-035/guias-referencia-oficiales/">evaluación con la Guía de Referencia II o III</Link> lo confirmará con datos objetivos.
      </p>

      <ExpertCallout
        text="Talentoría cuenta con un servicio de análisis de carga de trabajo por departamento que utiliza la metodología de las Guías de Referencia NOM-035 y entrega recomendaciones específicas de redistribución de funciones."
        linkText="Conocer el servicio de análisis de carga"
        variant="banner"
      />
    </PillarTemplate>
  );
}
