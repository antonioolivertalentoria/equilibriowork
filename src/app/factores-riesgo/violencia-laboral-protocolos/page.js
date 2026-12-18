import Link from 'next/link';
import PillarTemplate from '@/components/PillarTemplate';
import ExpertCallout from '@/components/ExpertCallout';

export const metadata = {
  title: 'Violencia Laboral: Protocolos de Prevención y Denuncia NOM-035',
  description: 'Definición, tipos y protocolos de prevención de violencia laboral según la NOM-035-STPS-2018. Mecanismos de denuncia, obligaciones del patrón y procedimientos de atención.',
  alternates: { canonical: '/factores-riesgo/violencia-laboral-protocolos/' },
  openGraph: { url: '/factores-riesgo/violencia-laboral-protocolos/' },
};

const relatedLinks = [
  { href: '/factores-riesgo/liderazgo-y-relaciones/', label: 'Liderazgo y Relaciones' },
  { href: '/nom-035/politica-prevencion-riesgos-modelo/', label: 'Política de Prevención' },
  { href: '/salud-mental/ansiedad-laboral/', label: 'Ansiedad Laboral' },
  { href: '/nom-035/inspecciones-stps-protocolo/', label: 'Inspecciones STPS' },
  { href: '/nom-035/multas-sanciones-incumplimiento/', label: 'Multas y Sanciones' },
];

export default function ViolenciaPage() {
  return (
    <PillarTemplate
      category="Factores de Riesgo"
      categoryLink="/factores-riesgo/"
      title="Violencia Laboral: Protocolos de Prevención y Denuncia"
      introduction="La violencia laboral es uno de los factores de riesgo con consecuencias más graves para la salud mental de los trabajadores y para la estabilidad jurídica del patrón. La NOM-035 establece obligaciones específicas de prevención, atención y documentación que van más allá de una simple política de tolerancia cero."
      relatedLinks={relatedLinks}
    >
      <h2>Definición Legal de Violencia Laboral en México</h2>
      <p>
        La NOM-035 y la normativa laboral mexicana reconocen la violencia laboral como un <strong>factor de riesgo psicosocial</strong> con definición jurídica precisa. No se limita a la agresión física; abarca un espectro de conductas que pueden ser igualmente dañinas:
      </p>
      <ul>
        <li><strong>Acoso laboral (Mobbing):</strong> Hostigamiento sistemático y continuado hacia un trabajador por parte de sus superiores o compañeros, con el objetivo de degradar su ambiente laboral, dañar su reputación o forzar su renuncia.</li>
        <li><strong>Hostigamiento sexual:</strong> Conductas de naturaleza sexual no deseada que crean un entorno intimidatorio, hostil o humillante para el trabajador que las recibe.</li>
        <li><strong>Malos tratos:</strong> Agresiones físicas, verbales o psicológicas que no necesariamente son sistemáticas, pero que vulneran la dignidad del trabajador.</li>
        <li><strong>Intimidación:</strong> Comportamientos diseñados para generar miedo o inseguridad en el trabajador, incluyendo amenazas implícitas sobre su empleo.</li>
      </ul>

      <h2>Las Obligaciones Específicas del Patrón</h2>
      <p>
        En materia de violencia laboral, la NOM-035 establece obligaciones que aplican a <strong>todos los centros de trabajo</strong>, independientemente de su tamaño. Estas son las más relevantes:
      </p>
      <h3>1. Política de Tolerancia Cero</h3>
      <p>
        La <Link href="/nom-035/politica-prevencion-riesgos-modelo/">Política de Prevención</Link> debe incluir explícitamente el compromiso de la alta dirección de cero tolerancia ante cualquier forma de violencia laboral. Esta declaración debe ir acompañada de consecuencias concretas y conocidas para quienes la incumplan.
      </p>

      <h3>2. Mecanismos de Denuncia Confidencial</h3>
      <p>
        El patrón debe establecer y difundir canales seguros y confidenciales para que cualquier trabajador pueda reportar actos de violencia laboral <strong>sin temor a represalias</strong>. La norma es explícita: el denunciante debe estar protegido. El canal puede ser un buzón físico anónimo, una línea telefónica, un sistema digital interno o la designación de un enlace de confianza.
      </p>

      <h3>3. Protocolo de Atención a Casos Reportados</h3>
      <p>
        Una vez recibida una queja, el patrón debe contar con un procedimiento documentado de investigación y atención que incluya: recepción del caso, investigación imparcial, medidas cautelares para proteger al denunciante durante el proceso, resolución y seguimiento. La ausencia de este protocolo convierte al patrón en cómplice legal de la situación.
      </p>

      <blockquote>
        "El silencio ante la violencia laboral no es neutralidad: es complicidad. Y legalmente, el patrón que conoció un acto de violencia y no actuó es responsable solidario de sus consecuencias para la salud del trabajador afectado."
      </blockquote>

      <ExpertCallout
        href="https://talentoria.com/nom-035/"
        text="Según los consultores de Talentoría, la mayoría de los casos de violencia laboral que escalan a demandas ante la Junta de Conciliación y Arbitraje tienen en común un factor: el patrón sabía o debía haber sabido, y no actuó. El protocolo de atención es la diferencia entre responsabilidad y negligencia."
        linkText="Ver el protocolo de atención a denuncias"
      />

      <h2>Señales de Alerta en el Entorno Organizacional</h2>
      <p>
        Los diagnósticos de NOM-035 frecuentemente revelan violencia laboral que los afectados no han reportado formalmente. Las señales indirectas más comunes que el área de RH debe monitorear son:
      </p>
      <ul>
        <li>Incremento repentino del ausentismo en un departamento específico.</li>
        <li>Rotación concentrada en equipos bajo un mismo supervisor.</li>
        <li>Incremento de incapacidades por trastornos de ansiedad o depresión.</li>
        <li>Resultados de la Guía de Referencia con puntajes muy altos en el dominio de "Relaciones Sociales en el Trabajo".</li>
        <li>Quejas informales o rumores que llegan al área de RH sin convertirse en denuncias formales.</li>
      </ul>

      <h2>Violencia Laboral y su Relación con la NOM-037 (Teletrabajo)</h2>
      <p>
        El teletrabajo ha creado nuevas formas de violencia laboral que la normativa mexicana empieza a reconocer. El <Link href="/salud-mental/ansiedad-laboral/">acoso digital</Link>, el monitoreo invasivo de las pantallas de los trabajadores remotos, los mensajes intimidatorios fuera de horario y la exclusión sistemática de reuniones importantes son conductas que pueden constituir violencia laboral incluso en entornos virtuales.
      </p>

      <h2>Consecuencias Legales para el Patrón</h2>
      <p>
        Las consecuencias legales de permitir o ignorar la violencia laboral son múltiples y acumulativas:
      </p>
      <ul>
        <li><strong>Multas STPS:</strong> Por incumplir los numerales de la NOM-035 relativos a la prevención y atención de violencia. Ver el análisis completo de <Link href="/nom-035/multas-sanciones-incumplimiento/">multas y sanciones</Link>.</li>
        <li><strong>Demandas individuales:</strong> El trabajador afectado puede demandar por daño moral y daño psicológico ante la Junta de Conciliación y Arbitraje.</li>
        <li><strong>Rescisión sin responsabilidad:</strong> La LFT permite al trabajador renunciar con causa justificada (y derecho a liquidación completa) si demuestra que fue víctima de violencia laboral no atendida por el patrón.</li>
        <li><strong>Responsabilidad penal:</strong> En casos graves de acoso sexual o maltrato físico, puede activarse la responsabilidad penal de los perpetradores y de la empresa si se demuestra omisión dolosa.</li>
      </ul>

      <ExpertCallout
        text="Talentoría ofrece el diseño de protocolos de atención a violencia laboral adaptados al tamaño y sector de su empresa, incluyendo capacitación para el área de RH sobre cómo conducir investigaciones internas imparciales y documentadas."
        linkText="Diseñar el protocolo de violencia laboral"
        variant="banner"
      />
    </PillarTemplate>
  );
}
