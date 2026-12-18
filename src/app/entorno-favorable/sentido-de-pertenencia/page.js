import Link from 'next/link';
import PillarTemplate from '@/components/PillarTemplate';
import ExpertCallout from '@/components/ExpertCallout';

export const metadata = {
  title: 'Sentido de Pertenencia en el Entorno Organizacional Favorable',
  description: 'Por qué el sentido de pertenencia es un factor protector clave en la NOM-035 y cómo desarrollarlo en la organización para reducir el riesgo psicosocial y la rotación de personal.',
  alternates: { canonical: '/entorno-favorable/sentido-de-pertenencia/' },
  openGraph: { url: '/entorno-favorable/sentido-de-pertenencia/' },
};

const relatedLinks = [
  { href: '/entorno-favorable/reconocimiento-al-desempeno/', label: 'Reconocimiento al Desempeño' },
  { href: '/entorno-favorable/participacion-y-comunicacion/', label: 'Participación y Comunicación' },
  { href: '/salud-mental/retencion-talento-bienestar/', label: 'Retención de Talento' },
  { href: '/nom-035/guias-referencia-oficiales/', label: 'Guía de Referencia III' },
  { href: '/factores-riesgo/liderazgo-y-relaciones/', label: 'Liderazgo y Relaciones' },
];

export default function PertenenciaPage() {
  return (
    <PillarTemplate
      category="Entorno Favorable"
      categoryLink="/entorno-favorable/"
      title="Sentido de Pertenencia en el Entorno Organizacional Favorable"
      introduction="El sentido de pertenencia es la percepción del trabajador de ser parte significativa de la organización: de que su presencia importa, que sus contribuciones son valoradas y que los objetivos de la empresa se alinean con los suyos. La NOM-035 lo reconoce como un factor protector que amortigua el impacto de los riesgos psicosociales."
      relatedLinks={relatedLinks}
    >
      <h2>El Entorno Organizacional Favorable como Contrapartida de los Riesgos</h2>
      <p>
        La NOM-035 no es solo un instrumento para identificar lo que está mal en la organización; también obliga a los centros de trabajo con más de 50 trabajadores a evaluar y fortalecer los <strong>factores protectores</strong> que contrarrestan los riesgos psicosociales. El Entorno Organizacional Favorable (EOF) es este conjunto de condiciones positivas.
      </p>
      <p>
        El sentido de pertenencia es uno de los pilares del EOF más directamente vinculados con la resiliencia organizacional. Un trabajador que se siente parte de algo más grande que su tarea inmediata tiene una tolerancia natural mayor a las presiones cotidianas, comete menos errores bajo estrés y toma decisiones más alineadas con los valores de la organización sin necesidad de supervisión constante.
      </p>

      <h2>Componentes del Sentido de Pertenencia según la Guía III</h2>
      <h3>Identificación con la Misión y los Valores</h3>
      <p>
        El trabajador debe percibir que la razón de ser de la organización le resulta significativa y que los valores declarados se practican en la realidad cotidiana. La brecha entre los valores escritos en la pared y los comportamientos observados en la operación es una de las causas más frecuentes de desconexión y cinismo organizacional.
      </p>

      <h3>Sensación de Contribución Significativa</h3>
      <p>
        Cada persona necesita percibir que su trabajo tiene un impacto real: que lo que hace importa para los resultados del equipo, del cliente y de la organización. Los colaboradores que no pueden ver la conexión entre su tarea y el propósito mayor de la empresa son especialmente vulnerables al <Link href="/salud-mental/burnout-sindrome-agotamiento/">agotamiento por falta de sentido</Link>.
      </p>

      <h3>Sentimiento de Ser Tratado con Justicia</h3>
      <p>
        La percepción de equidad —que las reglas son las mismas para todos y que las decisiones se toman con criterios objetivos y transparentes— es un componente central del sentido de pertenencia. La inequidad percibida, aunque sea subjetiva, destruye la cohesión del equipo y genera resentimiento acumulado.
      </p>

      <blockquote>
        "La pertenencia no se genera con un evento de integración al año ni con una camiseta con el logo de la empresa. Se construye día a día, en cada conversación, en cada decisión, en cada momento en que un colaborador se pregunta: '¿Me importan a ellos como yo me importo a mí?'"
      </blockquote>

      <ExpertCallout
        text="Según el análisis de diagnósticos NOM-035 de Talentoría, las empresas con niveles altos de sentido de pertenencia reportan tasas de rotación voluntaria hasta 3 veces menores que las de su mismo sector. El vínculo entre pertenencia y permanencia es uno de los más sólidos en la investigación organizacional."
        linkText="Ver el análisis de pertenencia y retención"
      />

      <h2>Estrategias para Fortalecer el Sentido de Pertenencia</h2>
      <p>
        Construir pertenencia no requiere grandes presupuestos, sino coherencia y consistencia en las acciones cotidianas:
      </p>
      <ul>
        <li><strong>Comunicación de propósito:</strong> Conectar regularmente el trabajo de cada equipo con el impacto en el cliente final y en el propósito mayor de la organización. No solo en la inducción: en las reuniones de equipo, en las comunicaciones internas, en las evaluaciones de desempeño.</li>
        <li><strong>Inclusión en decisiones:</strong> Consultar a los trabajadores sobre cambios que afectan su trabajo antes de implementarlos. El <Link href="/entorno-favorable/participacion-y-comunicacion/">modelo de participación activa</Link> es un pilar del EOF.</li>
        <li><strong>Onboarding profundo:</strong> Dedicar tiempo y estructura a la integración de los nuevos colaboradores, no solo a la capacitación técnica, sino a la comprensión de la cultura, los valores y los equipos.</li>
        <li><strong>Rituales de equipo:</strong> Celebraciones de logros, reconocimientos públicos y espacios informales de conexión humana que refuerzan la identidad colectiva.</li>
        <li><strong>Liderazgo cercano:</strong> Los <Link href="/factores-riesgo/liderazgo-y-relaciones/">líderes</Link> que conocen a sus colaboradores como personas —y no solo como recursos— son los mejores constructores de pertenencia.</li>
      </ul>

      <h2>El Sentido de Pertenencia como Estrategia de Retención</h2>
      <p>
        En el mercado laboral mexicano actual, el salario ya no es el único —ni el principal— factor de retención para los perfiles de mayor valor. Las generaciones actualmente mayoritarias en la fuerza laboral (Millennials y Centennials) priorizan encontrar trabajo con propósito, en equipos que los valoran, en organizaciones donde sientan que pertenecen.
      </p>
      <p>
        Fortalecer el sentido de pertenencia es, por tanto, una estrategia directa de <Link href="/salud-mental/retencion-talento-bienestar/">retención del talento clave</Link> que puede reducir el costo de rotación —uno de los más altos y menos visibles en los estados financieros de las empresas mexicanas.
      </p>

      <ExpertCallout
        text="Talentoría ofrece programas de 'onboarding cultural' y talleres de conexión con el propósito organizacional que han demostrado mejorar los indicadores de sentido de pertenencia en las evaluaciones del EOF dentro de la NOM-035."
        linkText="Conocer los programas de cultura organizacional"
        variant="banner"
      />
    </PillarTemplate>
  );
}
