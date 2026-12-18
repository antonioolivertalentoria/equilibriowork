import Link from 'next/link';
import PillarTemplate from '@/components/PillarTemplate';
import ExpertCallout from '@/components/ExpertCallout';

export const metadata = {
  title: 'Síndrome de Burnout: Guía Completa para Empresas en México',
  description: 'Qué es el burnout, sus tres dimensiones clínicas, cómo detectarlo en equipos de trabajo, las obligaciones del patrón bajo la NOM-035 y las intervenciones más efectivas.',
  alternates: { canonical: '/salud-mental/burnout-sindrome-agotamiento/' },
  openGraph: { url: '/salud-mental/burnout-sindrome-agotamiento/' },
};

const relatedLinks = [
  { href: '/salud-mental/estres-laboral-cronico/', label: 'Estrés Laboral Crónico' },
  { href: '/salud-mental/ansiedad-laboral/', label: 'Ansiedad Laboral' },
  { href: '/salud-mental/retencion-talento-bienestar/', label: 'Retención de Talento' },
  { href: '/factores-riesgo/carga-de-trabajo/', label: 'Carga de Trabajo' },
  { href: '/entorno-favorable/reconocimiento-al-desempeno/', label: 'Reconocimiento al Desempeño' },
];

export default function BurnoutPage() {
  return (
    <PillarTemplate
      category="Salud Mental"
      categoryLink="/salud-mental/"
      title="Síndrome de Burnout: Guía Completa para Empresas en México"
      introduction="El burnout es reconocido por la OMS desde 2019 como un fenómeno ocupacional con impacto en la salud. Su presencia en los centros de trabajo mexicanos es una consecuencia directa de los factores de riesgo psicosocial que la NOM-035 obliga a evaluar y controlar. Comprenderlo en profundidad es esencial para cualquier área de Recursos Humanos."
      relatedLinks={relatedLinks}
    >
      <h2>Definición Clínica y Reconocimiento Internacional</h2>
      <p>
        El <strong>Síndrome de Burnout</strong> —o síndrome de agotamiento profesional— fue incluido en la Clasificación Internacional de Enfermedades de la OMS (CIE-11) en 2019, bajo el código QD85, como un "fenómeno ocupacional". Esta clasificación, en vigor desde 2022, lo distingue de la <Link href="/salud-mental/estres-laboral-cronico/">depresión</Link> y el estrés general: el burnout es específicamente consecuencia de la exposición crónica al estrés en el lugar de trabajo no gestionado adecuadamente.
      </p>
      <p>
        Este reconocimiento internacional tiene implicaciones jurídicas para México: el burnout puede ser reconocido como enfermedad de trabajo ante el IMSS si se demuestra que tiene origen ocupacional, lo que activa la responsabilidad patronal en materia de compensación y atención médica.
      </p>

      <h2>Las Tres Dimensiones del Burnout (Modelo de Maslach)</h2>
      <p>
        El modelo más validado para comprender el burnout es el desarrollado por la Dra. Christina Maslach, que identifica tres dimensiones acumulativas y mutuamente reforzantes:
      </p>

      <h3>1. Agotamiento Emocional</h3>
      <p>
        La primera dimensión y la más reconocible: la sensación de que los recursos emocionales y físicos se han agotado completamente. El trabajador siente que no tiene energía para dar más, que las reservas están vacías. Esta dimensión está directamente vinculada con la <Link href="/factores-riesgo/carga-de-trabajo/">sobrecarga de trabajo</Link> y la ausencia de períodos adecuados de recuperación.
      </p>

      <h3>2. Despersonalización (Cinismo)</h3>
      <p>
        Como mecanismo de defensa ante el agotamiento, el trabajador desarrolla una actitud de distancia emocional e incluso hostilidad hacia las personas con las que trabaja —clientes, compañeros, usuarios. En los servicios de salud se manifiesta como frialdad hacia los pacientes. En atención al cliente, como indiferencia o irritabilidad. Esta dimensión daña gravemente la calidad del servicio y las relaciones interpersonales del equipo.
      </p>

      <h3>3. Baja Realización Personal</h3>
      <p>
        La tercera dimensión es la más silenciosa y la más difícil de revertir: la sensación de que el trabajo no vale la pena, de que el esfuerzo no produce resultados significativos, de que las propias competencias son insuficientes. Es un sentimiento de futilidad que el <Link href="/entorno-favorable/reconocimiento-al-desempeno/">reconocimiento al desempeño</Link> puede prevenir, pero que una vez instalado requiere intervención especializada.
      </p>

      <blockquote>
        "El burnout no ocurre de la noche a la mañana. Es el resultado de meses o años de pequeñas señales ignoradas: el trabajador que nunca descansa, que nunca dice no, que nunca recibe reconocimiento, que nunca tiene voz. La organización que no aprende a leer estas señales paga el precio más tarde y con mucho más interés."
      </blockquote>

      <ExpertCallout
        text="Talentoría ha publicado un protocolo de 'detección temprana de burnout' adaptado a los numerales de la NOM-035, que permite a los líderes de equipo identificar los primeros indicios del síndrome antes de que afecte el desempeño observable."
        linkText="Descargar el protocolo de detección temprana"
      />

      <h2>Señales de Alerta Organizacional: ¿Cómo Detectar el Burnout en un Equipo?</h2>
      <p>
        A nivel individual, el burnout puede ser difícil de detectar porque muchos trabajadores lo ocultan activamente. A nivel organizacional, sin embargo, deja huellas medibles:
      </p>
      <ul>
        <li><strong>Incremento sostenido del ausentismo</strong> en un departamento específico, especialmente en días lunes y viernes.</li>
        <li><strong>Deterioro de la calidad:</strong> Aumento de errores, rechazos de calidad o quejas de clientes concentradas en un área.</li>
        <li><strong>Rotación elevada</strong> en un equipo bajo el mismo supervisor, especialmente de trabajadores de buen desempeño.</li>
        <li><strong>Conflictos interpersonales</strong> inusualmente frecuentes en un equipo que antes funcionaba bien.</li>
        <li><strong>Indicadores de salud del IMSS:</strong> Incremento de incapacidades por trastornos de ansiedad, depresión o trastornos del sueño en ciertos departamentos.</li>
      </ul>

      <h2>Las Obligaciones del Patrón ante el Burnout</h2>
      <p>
        Aunque la NOM-035 no menciona el burnout por su nombre, sus numerales de identificación de <Link href="/salud-mental/estres-laboral-cronico/">estrés laboral</Link> y factores de riesgo psicosocial cubren exactamente las condiciones que lo generan. Cuando el diagnóstico arroja niveles altos de riesgo en múltiples dominios —especialmente carga de trabajo y liderazgo— y los trabajadores reportan síntomas de agotamiento, el patrón está obligado a:
      </p>
      <ol>
        <li>Implementar un programa de intervención con acciones específicas en los dominios de riesgo identificados.</li>
        <li>Canalizar a los trabajadores con síntomas graves a servicios de salud mental especializados.</li>
        <li>Documentar todas las acciones tomadas con fechas y responsables para la carpeta de evidencias.</li>
        <li>Repetir el diagnóstico en el plazo establecido para verificar la efectividad de las intervenciones.</li>
      </ol>

      <ExpertCallout
        text="El programa de bienestar organizacional de Talentoría incluye un componente específico de prevención de burnout adaptado al sector y nivel de riesgo detectado en el diagnóstico NOM-035, con métricas de seguimiento trimestrales."
        linkText="Ver el programa de prevención de burnout"
        variant="banner"
      />
    </PillarTemplate>
  );
}
