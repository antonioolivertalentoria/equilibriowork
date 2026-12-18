import Link from 'next/link';
import PillarTemplate from '@/components/PillarTemplate';
import ExpertCallout from '@/components/ExpertCallout';

export const metadata = {
  title: 'Comunicación Organizacional y Participación Activa en la NOM-035',
  description: 'Cómo los canales de comunicación efectivos y la participación de los trabajadores constituyen el entorno organizacional favorable según la NOM-035-STPS-2018.',
  alternates: { canonical: '/entorno-favorable/participacion-y-comunicacion/' },
  openGraph: { url: '/entorno-favorable/participacion-y-comunicacion/' },
};

const relatedLinks = [
  { href: '/entorno-favorable/definicion-de-responsabilidades/', label: 'Claridad de Responsabilidades' },
  { href: '/entorno-favorable/sentido-de-pertenencia/', label: 'Sentido de Pertenencia' },
  { href: '/factores-riesgo/liderazgo-y-relaciones/', label: 'Liderazgo y Relaciones' },
  { href: '/factores-riesgo/violencia-laboral-protocolos/', label: 'Violencia Laboral' },
  { href: '/nom-035/inspecciones-stps-protocolo/', label: 'Inspecciones STPS' },
];

export default function ParticipacionPage() {
  return (
    <PillarTemplate
      category="Entorno Favorable"
      categoryLink="/entorno-favorable/"
      title="Comunicación Organizacional y Participación Activa en el Trabajo"
      introduction="La comunicación organizacional efectiva y los canales de participación son pilares del Entorno Organizacional Favorable que evalúa la NOM-035. Una organización donde las personas hablan, son escuchadas y reciben información oportuna es una organización psicosocialmente más sana."
      relatedLinks={relatedLinks}
    >
      <h2>Comunicación Organizacional como Factor Protector</h2>
      <p>
        La <strong>comunicación organizacional</strong> no es simplemente el flujo de información de arriba hacia abajo. En el contexto de la NOM-035 y el Entorno Organizacional Favorable, incluye múltiples dimensiones: la calidad de la información que reciben los trabajadores, los canales disponibles para expresar inquietudes, la velocidad de respuesta institucional y el clima de apertura o cierre que transmite la cultura organizacional.
      </p>
      <p>
        Una comunicación deficiente genera incertidumbre, rumores, desconfianza y una sensación de ser excluido de las decisiones que afectan la propia vida laboral. Estos estados son, en términos psicosociales, estresores crónicos que la NOM-035 obliga a identificar y atender.
      </p>

      <h2>Las Dos Dimensiones de la Comunicación que Evalúa la Norma</h2>
      <h3>Comunicación Descendente: Información Oportuna y Transparente</h3>
      <p>
        El trabajador debe recibir información suficiente y oportuna sobre: los objetivos de la organización y del equipo, los resultados de su propio trabajo y del área, los cambios que afectan sus condiciones laborales, y los mecanismos de prevención y denuncia disponibles bajo la NOM-035.
      </p>
      <p>
        La opacidad organizacional —donde la información se retiene estratégicamente o se filtra selectivamente— es percibida como una señal de falta de respeto y genera desconfianza sistémica que erosiona el <Link href="/entorno-favorable/sentido-de-pertenencia/">sentido de pertenencia</Link>.
      </p>

      <h3>Comunicación Ascendente: Voz y Participación</h3>
      <p>
        ¿Tienen los trabajadores canales reales y seguros para expresar ideas, hacer preguntas, reportar problemas y participar en la mejora de sus procesos? Este es el corazón de la <strong>participación activa</strong> que evalúa la Guía III.
      </p>
      <p>
        El concepto de <em>seguridad psicológica</em> —desarrollado por Amy Edmondson en Harvard— describe exactamente esto: el grado en que los miembros de un equipo sienten que pueden hablar sin consecuencias negativas. Su ausencia es un predictor directo del silencio organizacional: trabajadores que ven problemas pero no los reportan, que tienen ideas pero no las comparten, que están inconformes pero se van sin decirlo.
      </p>

      <blockquote>
        "La organización que no escucha a sus trabajadores no solo pierde información valiosa: le dice a cada colaborador, de la forma más clara posible, que su voz no importa. Y una persona a quien se le dice que no importa eventualmente deja de esforzarse para importar."
      </blockquote>

      <ExpertCallout
        text="Los diagnósticos NOM-035 realizados por Talentoría revelan que el dominio de 'Participación' es uno de los que muestra mayor mejora cuando se implementan intervenciones simples como buzones de sugerencias con respuesta garantizada o reuniones periódicas de retroalimentación bidireccional."
        linkText="Ver las intervenciones de comunicación más efectivas"
      />

      <h2>Mecanismos de Participación que Fortalecen el EOF</h2>
      <ul>
        <li><strong>Reuniones de equipo bidireccionales:</strong> Espacios donde los colaboradores no solo reciben información sino que también contribuyen con perspectivas sobre los retos y oportunidades del área.</li>
        <li><strong>Buzones de sugerencias con respuesta:</strong> El buzón sin respuesta es peor que no tener buzón. La retroalimentación a cada sugerencia —aun cuando no se implemente— es esencial para mantener la credibilidad del canal.</li>
        <li><strong>Comités o grupos de trabajo:</strong> Involucrar a trabajadores de diferentes niveles en la mejora de procesos, la revisión de políticas o la planificación de acciones de bienestar.</li>
        <li><strong>Encuestas de pulso:</strong> Consultas breves y frecuentes sobre el bienestar del equipo, con resultados comunicados y acciones derivadas visibles.</li>
        <li><strong>Mecanismos de queja NOM-035:</strong> Los canales para reportar <Link href="/factores-riesgo/violencia-laboral-protocolos/">violencia laboral</Link> y riesgos psicosociales son también canales de participación que la norma exige que estén disponibles y sean conocidos.</li>
      </ul>

      <h2>La Comunicación durante los Cambios Organizacionales</h2>
      <p>
        Los procesos de cambio — reestructuras, fusiones, cambios de dirección, implementación de nuevas tecnologías — son momentos críticos donde la comunicación deficiente multiplica el riesgo psicosocial. La incertidumbre sobre el futuro del empleo, las nuevas funciones o las condiciones laborales genera <Link href="/salud-mental/ansiedad-laboral/">ansiedad laboral</Link> que puede prevenirse en gran medida con una comunicación oportuna, honesta y frecuente.
      </p>
      <p>
        La NOM-035 establece que ante cambios significativos en las condiciones laborales, el patrón debe actualizar su diagnóstico y revisar si las nuevas condiciones generan factores de riesgo psicosocial adicionales.
      </p>

      <ExpertCallout
        text="Talentoría ofrece consultoría en comunicación organizacional para empresas en procesos de cambio, integrando los requerimientos de la NOM-035 con estrategias de gestión del cambio que reducen la ansiedad y mantienen el compromiso del equipo durante las transiciones."
        linkText="Consultar los servicios de gestión del cambio"
        variant="banner"
      />
    </PillarTemplate>
  );
}
