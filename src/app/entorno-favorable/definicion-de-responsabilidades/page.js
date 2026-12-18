import Link from 'next/link';
import PillarTemplate from '@/components/PillarTemplate';
import ExpertCallout from '@/components/ExpertCallout';

export const metadata = {
  title: 'Claridad de Funciones y Prevención del Estrés por Ambigüedad de Rol',
  description: 'La definición clara de responsabilidades como factor protector del entorno organizacional favorable en la NOM-035. Cómo la ambigüedad de rol genera estrés y cómo prevenirla.',
  alternates: { canonical: '/entorno-favorable/definicion-de-responsabilidades/' },
  openGraph: { url: '/entorno-favorable/definicion-de-responsabilidades/' },
};

const relatedLinks = [
  { href: '/factores-riesgo/falta-de-control/', label: 'Falta de Control' },
  { href: '/factores-riesgo/liderazgo-y-relaciones/', label: 'Liderazgo y Relaciones' },
  { href: '/entorno-favorable/participacion-y-comunicacion/', label: 'Participación y Comunicación' },
  { href: '/salud-mental/ansiedad-laboral/', label: 'Ansiedad Laboral' },
  { href: '/nom-035/guias-referencia-oficiales/', label: 'Guías de Referencia' },
];

export default function ResponsabilidadesPage() {
  return (
    <PillarTemplate
      category="Entorno Favorable"
      categoryLink="/entorno-favorable/"
      title="Claridad de Funciones y Prevención del Estrés por Ambigüedad de Rol"
      introduction="La ambigüedad de rol ocurre cuando el trabajador no tiene claridad sobre qué se espera de él, qué autoridad tiene, o cómo su trabajo encaja en los objetivos del equipo. La NOM-035 la reconoce como un factor de riesgo psicosocial que genera tensión constante y deteriora el desempeño."
      relatedLinks={relatedLinks}
    >
      <h2>La Ambigüedad de Rol como Factor de Riesgo</h2>
      <p>
        La <strong>ambigüedad de rol</strong> es la incertidumbre persistente sobre las expectativas, los límites de autoridad y los métodos de trabajo de un puesto. A diferencia de los retos estimulantes, esta incertidumbre no moviliza al trabajador: lo paraliza. El cerebro interpreta la falta de claridad como una amenaza difusa, activando el sistema de estrés de forma crónica.
      </p>
      <p>
        La NOM-035 evalúa este factor dentro del dominio del Entorno Organizacional Favorable porque una organización donde las responsabilidades están bien definidas es inherentemente menos estresante, independientemente de la carga de trabajo. La claridad es, en sí misma, un factor protector de la salud psicosocial.
      </p>

      <h2>Elementos de una Estructura de Responsabilidades Clara</h2>
      <h3>Descripción de Puesto Actualizada y Realista</h3>
      <p>
        El documento de descripción de puesto debe reflejar la realidad operativa actual del cargo, no la versión que existía hace cinco años. Debe incluir: las funciones principales y secundarias, los indicadores de desempeño, las herramientas y recursos a los que tiene acceso, las personas con las que interactúa y los límites de autoridad y decisión del puesto.
      </p>
      <p>
        Un trabajador que lee su descripción de puesto y la reconoce como su trabajo real siente una seguridad psicológica que es difícil de cuantificar, pero cuyos efectos son medibles en el rendimiento y el bienestar.
      </p>

      <h3>Líneas de Mando Sin Traslapes</h3>
      <p>
        La confusión sobre a quién reportar o quién tiene autoridad para dar instrucciones genera conflicto de rol constante. El trabajador que recibe órdenes contradictorias de dos supervisores con la misma jerarquía —o instrucciones de alguien que no es su jefe directo— opera en un estado de confusión que consume recursos cognitivos que deberían destinarse a la tarea.
      </p>

      <h3>Objetivos y Métricas Transparentes</h3>
      <p>
        El trabajador debe poder responder sin dudar a la pregunta: "¿Cómo sé si estoy haciendo bien mi trabajo?". La presencia de <Link href="/entorno-favorable/reconocimiento-al-desempeno/">métricas de desempeño</Link> claras, conocidas y alcanzables convierte la ambigüedad en estructura y permite la autoevaluación, la planificación y la sensación de control.
      </p>

      <blockquote>
        "Cuando el trabajador no sabe qué se espera de él, cualquier resultado puede ser erróneo. Esa incertidumbre es una fuente de ansiedad laboral tan poderosa como la propia sobrecarga de trabajo, y mucho más fácil de resolver con una buena gestión organizacional."
      </blockquote>

      <ExpertCallout
        text="El análisis metodológico de Talentoría muestra que la ambigüedad de rol es especialmente frecuente en empresas en crecimiento rápido donde los puestos evolucionan más rápido que las estructuras formales. Este es un momento crítico para revisar y actualizar las descripciones de cargo."
        linkText="Ver la metodología de clarificación de roles"
      />

      <h2>Prevención de los Traslapes de Funciones</h2>
      <p>
        El traslape de funciones —cuando dos o más personas son responsables de la misma tarea sin que esté claro quién tiene la decisión final— genera conflictos interpersonales, duplicación de esfuerzos y, finalmente, una situación donde nadie se hace responsable. La solución no es la rigidez, sino la claridad: definir quién <em>hace</em>, quién <em>aprueba</em>, quién <em>es consultado</em> y quién <em>es informado</em> para cada proceso relevante (modelo RACI).
      </p>

      <h2>Conexión con la Participación y la Comunicación</h2>
      <p>
        Una de las mejores formas de asegurar que las responsabilidades están claramente definidas es involucrar a los propios trabajadores en el proceso de documentación y revisión de sus funciones. La <Link href="/entorno-favorable/participacion-y-comunicacion/">participación activa</Link> garantiza que las descripciones de puesto sean precisas, que los procesos internos reflejen la realidad y que los colaboradores se sientan protagonistas de su propio rol en lugar de destinatarios pasivos de instrucciones.
      </p>

      <h2>Impacto sobre la Ansiedad Laboral</h2>
      <p>
        La ambigüedad de rol es un predictor directo de la <Link href="/salud-mental/ansiedad-laboral/">ansiedad laboral</Link>. Los trabajadores en puestos poco definidos reportan niveles significativamente más altos de preocupación anticipatoria: el temor de cometer errores sin saber cuáles son los criterios de lo "correcto", de ser evaluados con parámetros que desconocen o de perder su puesto sin haber fallado claramente en ninguna tarea específica.
      </p>
      <p>
        Resolver la ambigüedad de rol a través de estructuras claras y <Link href="/factores-riesgo/liderazgo-y-relaciones/">liderazgo que comunica con precisión</Link> es una de las intervenciones de mayor impacto sobre la ansiedad laboral y sobre los niveles de riesgo detectados en las evaluaciones de la NOM-035.
      </p>

      <ExpertCallout
        text="Talentoría ofrece talleres de 'arquitectura de roles' para equipos en crecimiento o en proceso de reorganización, ayudando a clarificar funciones, mapear procesos y actualizar descripciones de puesto alineadas a la estrategia organizacional."
        linkText="Conocer el taller de arquitectura de roles"
        variant="banner"
      />
    </PillarTemplate>
  );
}
