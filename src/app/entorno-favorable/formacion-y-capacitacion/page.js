import Link from 'next/link';
import PillarTemplate from '@/components/PillarTemplate';
import ExpertCallout from '@/components/ExpertCallout';

export const metadata = {
  title: 'Capacitación y Formación como Factor Protector NOM-035',
  description: 'Por qué la formación y capacitación son componentes del Entorno Organizacional Favorable en la NOM-035. Cómo un trabajador que aprende es un trabajador más sano y más comprometido.',
  alternates: { canonical: '/entorno-favorable/formacion-y-capacitacion/' },
  openGraph: { url: '/entorno-favorable/formacion-y-capacitacion/' },
};

const relatedLinks = [
  { href: '/entorno-favorable/reconocimiento-al-desempeno/', label: 'Reconocimiento al Desempeño' },
  { href: '/entorno-favorable/sentido-de-pertenencia/', label: 'Sentido de Pertenencia' },
  { href: '/salud-mental/retencion-talento-bienestar/', label: 'Retención de Talento' },
  { href: '/nom-035/obligaciones-patronales/', label: 'Obligaciones del Patrón' },
  { href: '/factores-riesgo/falta-de-control/', label: 'Falta de Control' },
];

export default function FormacionPage() {
  return (
    <PillarTemplate
      category="Entorno Favorable"
      categoryLink="/entorno-favorable/"
      title="Capacitación y Formación como Factor Protector en la NOM-035"
      introduction="La percepción del trabajador sobre sus oportunidades de desarrollo y formación profesional es un componente clave del Entorno Organizacional Favorable. Un colaborador que aprende, crece y se siente competente es un colaborador más resistente al estrés y más comprometido con la organización."
      relatedLinks={relatedLinks}
    >
      <h2>La Formación como Derecho y como Factor Protector</h2>
      <p>
        La <strong>Ley Federal del Trabajo</strong> reconoce la capacitación y el adiestramiento como derechos fundamentales del trabajador (Artículos 153-A al 153-X). La NOM-035 va más allá: reconoce que la <em>percepción</em> del trabajador sobre si la empresa invierte en su desarrollo es un indicador de bienestar psicosocial.
      </p>
      <p>
        Un trabajador que siente que está aprendiendo y creciendo profesionalmente tiene una fuente de motivación intrínseca que amortigua el impacto de las presiones cotidianas. Por el contrario, un trabajador estancado — que percibe que su trabajo no le aportará ningún conocimiento o habilidad nueva — es mucho más vulnerable al <Link href="/salud-mental/burnout-sindrome-agotamiento/">agotamiento</Link> y al desenganche organizacional.
      </p>

      <h2>Lo que Evalúa la Guía de Referencia III en este Dominio</h2>
      <p>
        La <Link href="/nom-035/guias-referencia-oficiales/">Guía de Referencia III</Link> evalúa la percepción del trabajador sobre tres aspectos específicos de la formación:
      </p>
      <ul>
        <li><strong>Acceso a capacitación técnica:</strong> ¿Recibo la capacitación necesaria para hacer bien mi trabajo actual?</li>
        <li><strong>Oportunidades de desarrollo:</strong> ¿Esta empresa me da herramientas para crecer y avanzar en mi carrera?</li>
        <li><strong>Aplicabilidad del aprendizaje:</strong> ¿Puedo aplicar en mi trabajo las habilidades y conocimientos que adquiero?</li>
      </ul>
      <p>
        Es importante notar que el instrumento mide la <em>percepción</em> del trabajador, no necesariamente el número de horas de capacitación impartidas. Una empresa puede tener un presupuesto enorme de formación y aun así obtener puntuaciones bajas si la capacitación no es percibida como relevante o aplicable al trabajo real.
      </p>

      <blockquote>
        "Invertir en la formación del trabajador no es generosidad: es inteligencia de negocio. Cada peso invertido en desarrollar a las personas se recupera en reducción de errores, menor rotación y mayor capacidad de innovación organizacional."
      </blockquote>

      <ExpertCallout
        href="https://talentoria.com/capacitacion-personal/"
        text="Talentoría ha documentado que las empresas con programas de capacitación percibidos como relevantes por sus trabajadores obtienen puntuaciones hasta 40% superiores en el dominio de Formación de la Guía III, con impacto directo sobre el nivel de riesgo global del centro de trabajo."
        linkText="Ver el impacto de la formación en los diagnósticos NOM-035"
      />

      <h2>Tipos de Formación que Impactan el Bienestar</h2>
      <h3>Capacitación Técnica y de Seguridad</h3>
      <p>
        El trabajador que domina las herramientas, los procesos y los procedimientos de seguridad de su puesto trabaja con mayor confianza y menor ansiedad. La capacitación técnica reduce los errores, los accidentes y la frustración derivada de no saber cómo enfrentar una situación laboral específica.
      </p>

      <h3>Formación en Habilidades Blandas</h3>
      <p>
        Las habilidades de comunicación, gestión del tiempo, resolución de conflictos y manejo del estrés son competencias que impactan directamente la capacidad del trabajador para enfrentar los factores de riesgo psicosocial. Un trabajador que sabe comunicarse asertivamente es menos vulnerable a la acumulación de frustración. Uno que gestiona bien su tiempo percibe menor sobrecarga.
      </p>

      <h3>Capacitación sobre la NOM-035</h3>
      <p>
        La norma misma exige que los trabajadores sean sensibilizados sobre los riesgos psicosociales y los mecanismos de prevención. Esta capacitación cumple un doble propósito: es una obligación normativa y, bien diseñada, genera en los trabajadores una mayor conciencia sobre su propio bienestar y sus derechos.
      </p>

      <h2>La Formación como Estrategia de Retención</h2>
      <p>
        Las empresas que invierten visiblemente en el desarrollo profesional de sus colaboradores reportan tasas de retención significativamente superiores. En el mercado laboral mexicano actual, la <em>propuesta de valor del empleador</em> (Employee Value Proposition) debe incluir de forma clara y creíble las oportunidades de crecimiento que ofrece la organización.
      </p>
      <p>
        Un colaborador que siente que la empresa invierte en su futuro tiene una razón adicional para permanecer —más allá del salario— que complementa otras estrategias de <Link href="/salud-mental/retencion-talento-bienestar/">retención de talento</Link>.
      </p>

      <ExpertCallout
        text="Talentoría ofrece la capacitación obligatoria sobre riesgos psicosociales y NOM-035 con metodología presencial y digital, incluyendo las evidencias de asistencia y comprensión requeridas para la carpeta de cumplimiento ante la STPS."
        linkText="Ver el programa de capacitación NOM-035"
        variant="banner"
      />
    </PillarTemplate>
  );
}
