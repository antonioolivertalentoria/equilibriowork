import Link from 'next/link';
import PillarTemplate from '@/components/PillarTemplate';
import ExpertCallout from '@/components/ExpertCallout';

export const metadata = {
  title: 'Ansiedad Laboral y su Impacto en la Productividad en México',
  description: 'Análisis de la ansiedad laboral como consecuencia de los factores de riesgo psicosocial: manifestaciones, impacto organizacional, detección y obligaciones del patrón bajo la NOM-035.',
  alternates: { canonical: '/salud-mental/ansiedad-laboral/' },
  openGraph: { url: '/salud-mental/ansiedad-laboral/' },
};

const relatedLinks = [
  { href: '/salud-mental/estres-laboral-cronico/', label: 'Estrés Laboral Crónico' },
  { href: '/salud-mental/burnout-sindrome-agotamiento/', label: 'Síndrome de Burnout' },
  { href: '/factores-riesgo/falta-de-control/', label: 'Falta de Control' },
  { href: '/factores-riesgo/violencia-laboral-protocolos/', label: 'Violencia Laboral' },
  { href: '/entorno-favorable/definicion-de-responsabilidades/', label: 'Claridad de Responsabilidades' },
];

export default function AnsiedadPage() {
  return (
    <PillarTemplate
      category="Salud Mental"
      categoryLink="/salud-mental/"
      title="Ansiedad Laboral y su Impacto en la Productividad Organizacional"
      introduction="La ansiedad laboral es una de las consecuencias más frecuentes y costosas de los factores de riesgo psicosocial no gestionados. Se diferencia del estrés en que no requiere un estímulo amenazante presente: es la anticipación de amenazas futuras, reales o imaginadas, que el trabajador percibe en su entorno organizacional."
      relatedLinks={relatedLinks}
    >
      <h2>¿Qué es la Ansiedad Laboral y Cómo se Diferencia del Estrés?</h2>
      <p>
        El <Link href="/salud-mental/estres-laboral-cronico/">estrés laboral</Link> es una respuesta reactiva a una situación presente: una carga excesiva, un conflicto, un plazo imposible. La <strong>ansiedad laboral</strong>, en cambio, es anticipatoria: el trabajador experimenta una activación fisiológica intensa ante la sola posibilidad de que algo malo ocurra — una evaluación de desempeño, una reunión con el supervisor, un error potencial.
      </p>
      <p>
        Esta distinción tiene implicaciones clínicas importantes: la ansiedad puede persistir incluso cuando los factores de riesgo objetivos se han reducido, porque el sistema nervioso del trabajador ya aprendió a interpretarse como amenazante. Por eso, las intervenciones sobre la ansiedad laboral deben actuar tanto sobre el entorno organizacional como sobre los recursos de afrontamiento del individuo.
      </p>

      <h2>Los Principales Generadores de Ansiedad en el Trabajo</h2>
      <p>
        La investigación organizacional y los diagnósticos NOM-035 identifican consistentemente los mismos factores como principales generadores de ansiedad laboral en el contexto mexicano:
      </p>
      <ul>
        <li><strong>Inseguridad laboral percibida:</strong> El miedo a perder el empleo —especialmente en contextos de restructura o cuando los contratos son precarios— es uno de los estresores crónicos más potentes y más difíciles de gestionar desde el área de RH.</li>
        <li><strong><Link href="/entorno-favorable/definicion-de-responsabilidades/">Ambigüedad de rol:</Link></strong> No saber exactamente qué se espera o cómo se evaluará genera una preocupación anticipatoria constante sobre el desempeño.</li>
        <li><strong>Cultura de error punitiva:</strong> Los entornos donde el error se castiga severamente y públicamente generan un miedo paralizante que impide la innovación y el aprendizaje.</li>
        <li><strong><Link href="/factores-riesgo/falta-de-control/">Falta de control</Link></strong> sobre decisiones que afectan directamente la vida laboral del trabajador.</li>
        <li><strong>Conflictos interpersonales no resueltos:</strong> La anticipación de interacciones hostiles con compañeros o supervisores genera activación ansiosa que puede durar días o semanas.</li>
        <li><strong><Link href="/factores-riesgo/violencia-laboral-protocolos/">Violencia laboral</Link> o acoso:</strong> Los trabajadores en ambientes de acoso desarrollan hipervigilancia constante que es clínicamente indistinguible de un trastorno de ansiedad generalizada.</li>
      </ul>

      <blockquote>
        "La ansiedad laboral no le dice al trabajador que está sobrecargado: le dice que está en peligro. Y ante el peligro, el cerebro no optimiza su rendimiento cognitivo: lo dedica todo a sobrevivir. Ninguna empresa puede prosperar con equipos en modo de supervivencia."
      </blockquote>

      <ExpertCallout
        text="El equipo clínico de Talentoría ha documentado que la ansiedad laboral generalizada en equipos de trabajo puede detectarse con hasta 6 meses de anticipación a través de indicadores organizacionales como el ausentismo, la calidad del trabajo y los conflictos interpersonales, antes de que el colaborador reporte síntomas subjetivos."
        linkText="Ver los indicadores de detección temprana de ansiedad"
      />

      <h2>Impacto Medible de la Ansiedad en la Productividad</h2>
      <p>
        Los costos de la ansiedad laboral para las organizaciones son concretos y cuantificables:
      </p>
      <ul>
        <li><strong>Presentismo:</strong> Un trabajador con ansiedad laboral puede estar físicamente presente pero cognitivamente ausente, reduciendo su productividad efectiva entre un 20% y un 40%.</li>
        <li><strong>Errores:</strong> La ansiedad deteriora las funciones ejecutivas (memoria de trabajo, planificación, toma de decisiones) que son esenciales para evitar errores en tareas complejas.</li>
        <li><strong>Creatividad e innovación:</strong> La ansiedad bloquea el pensamiento lateral y la generación de ideas. Los equipos ansiosos resuelven problemas de forma conservadora y evitan proponer soluciones innovadoras por miedo al fracaso.</li>
        <li><strong>Rotación:</strong> La ansiedad laboral crónica es una de las causas más frecuentes de renuncia voluntaria, especialmente entre los perfiles de mayor desempeño, que suelen tener más opciones en el mercado.</li>
      </ul>

      <h2>El Rol del Patrón en la Prevención de la Ansiedad Laboral</h2>
      <p>
        La NOM-035 coloca en el patrón la responsabilidad primaria de crear condiciones de trabajo que no generen daño psicosocial, incluyendo la ansiedad laboral. Las intervenciones más efectivas a nivel organizacional incluyen:
      </p>
      <ul>
        <li>Clarificar las expectativas y criterios de evaluación del desempeño para reducir la incertidumbre.</li>
        <li>Crear culturas de error constructivo donde el aprendizaje sea el objetivo, no la sanción.</li>
        <li>Garantizar la seguridad jurídica del empleo mediante comunicación transparente sobre la situación de la empresa.</li>
        <li>Capacitar a los <Link href="/factores-riesgo/liderazgo-y-relaciones/">líderes</Link> para detectar señales de ansiedad en sus equipos y derivar oportunamente a recursos de salud.</li>
        <li>Ofrecer acceso a servicios de orientación psicológica preventiva como parte del programa de bienestar.</li>
      </ul>

      <ExpertCallout
        text="Talentoría ofrece talleres de manejo de ansiedad laboral diseñados para el contexto organizacional mexicano, con metodología cognitivo-conductual aplicada al ámbito del trabajo. Complementan perfectamente los programas de intervención NOM-035."
        linkText="Conocer los talleres de manejo de ansiedad"
        variant="banner"
      />
    </PillarTemplate>
  );
}
