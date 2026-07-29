import Link from 'next/link';
import PillarTemplate from '@/components/PillarTemplate';
import ExpertCallout from '@/components/ExpertCallout';

export const metadata = {
  title: 'Acontecimientos Traumáticos Severos en el Trabajo',
  description: 'Guía técnica sobre los ATS en la NOM-035: qué son, cuáles son las obligaciones del patrón ante trabajadores sujetos a eventos traumáticos, y cómo aplicar la Guía de Referencia I.',
  alternates: { canonical: '/salud-mental/sujetos-acontecimientos-traumaticos/' },
  openGraph: { url: '/salud-mental/sujetos-acontecimientos-traumaticos/' },
};

const relatedLinks = [
  { href: '/nom-035/guias-referencia-oficiales/', label: 'Guía de Referencia I (ATS)' },
  { href: '/nom-035/obligaciones-patronales/', label: 'Obligaciones del Patrón' },
  { href: '/salud-mental/ansiedad-laboral/', label: 'Ansiedad Laboral' },
  { href: '/salud-mental/estres-laboral-cronico/', label: 'Estrés Laboral Crónico' },
  { href: '/nom-035/inspecciones-stps-protocolo/', label: 'Inspecciones STPS' },
];

export default function ATSPage() {
  return (
    <PillarTemplate
      category="Salud Mental"
      categoryLink="/salud-mental/"
      title="Trabajadores Sujetos a Acontecimientos Traumáticos Severos (ATS)"
      introduction="Los ATS son eventos de alta intensidad emocional que pueden generar secuelas psicológicas graves si no se atienden oportunamente. La NOM-035 hace de su identificación y atención la primera y más universal de las obligaciones patronales, aplicable a todos los centros de trabajo en México sin excepción."
      relatedLinks={relatedLinks}
    >
      <h2>Definición Técnica de ATS según la NOM-035</h2>
      <p>
        La norma define los <strong>Acontecimientos Traumáticos Severos (ATS)</strong> como aquellos eventos que tienen el potencial de producir una alteración grave de la salud psíquica del trabajador que los experimenta directamente o que los presencia. Su característica diferenciadora es la intensidad: generan una respuesta de horror, desamparo o miedo intenso que supera los mecanismos normales de afrontamiento del individuo.
      </p>
      <p>
        Es importante señalar que la exposición a un ATS no significa automáticamente que el trabajador desarrollará un trastorno. La respuesta depende de factores individuales (resiliencia, historia personal, recursos de apoyo) y de factores organizacionales (qué tan rápido y bien respondió la empresa). La diferencia entre un ATS que deja secuelas y uno que no la deja está frecuentemente en la <em>calidad de la respuesta institucional</em>.
      </p>

      <h2>Eventos Reconocidos como ATS</h2>
      <p>
        La norma y la literatura científica en psicología del trauma reconocen los siguientes tipos de eventos como ATS en el contexto laboral:
      </p>
      <ul>
        <li><strong>Accidentes laborales graves:</strong> Presenciar o sufrir un accidente con consecuencias físicas severas o mortales para el propio trabajador o para compañeros.</li>
        <li><strong>Muerte de compañeros de trabajo:</strong> El fallecimiento de un colega durante la jornada laboral o como consecuencia directa de un accidente de trabajo.</li>
        <li><strong>Violencia delictiva:</strong> Ser víctima o testigo de asaltos, robos con violencia, secuestros o extorsiones ocurridos durante o con motivo del trabajo (comisión de servicio, en transporte de la empresa).</li>
        <li><strong>Desastres naturales:</strong> Terremotos, inundaciones, incendios u otras catástrofes que afecten al trabajador en su lugar de trabajo.</li>
        <li><strong>Accidentes de tránsito graves:</strong> Cuando ocurren durante el desempeño de funciones laborales y con consecuencias severas.</li>
        <li><strong>Violencia extrema:</strong> Episodios de violencia física intensa presenciados o sufridos en el lugar de trabajo.</li>
      </ul>

      <h2>La Guía de Referencia I: Aplicación Obligatoria Universal</h2>
      <p>
        La <Link href="/nom-035/guias-referencia-oficiales/">Guía de Referencia I</Link> es el instrumento que la NOM-035 establece para identificar a los trabajadores que han experimentado ATS. Su aplicación es obligatoria para todos los centros de trabajo en México, independientemente del número de empleados.
      </p>
      <p>
        La guía se estructura en cuatro secciones progresivas. La Sección I identifica si el trabajador vivió algún evento calificable como ATS. Solo si la respuesta es afirmativa, se continúa con las secciones siguientes, que evalúan la presencia e intensidad de síntomas postraumáticos: re-experimentación del evento, evitación de estímulos asociados, alteraciones del estado de ánimo y activación fisiológica elevada.
      </p>

      <h3>Criterio de Canalización</h3>
      <p>
        Si el trabajador supera los umbrales establecidos en las secciones de síntomas, el patrón tiene la <strong>obligación inmediata e irrenunciable</strong> de canalizarlo a servicios de salud especializados —médicos o psicológicos— y documentar esta acción con el nombre del trabajador (protegido en confidencialidad), la fecha de canalización y el servicio al que fue referido.
      </p>

      <blockquote>
        "Un accidente ocurre en segundos. Sus consecuencias psicológicas no atendidas pueden durar años. La canalización oportuna es la diferencia entre un trabajador que supera el trauma y uno que desarrolla un trastorno por estrés postraumático que afectará cada aspecto de su vida y de su trabajo."
      </blockquote>

      <ExpertCallout
        text="Según los consultores de Talentoría, el principal error de las empresas ante un ATS es esperar a que el trabajador 'pida ayuda' — la mayoría no lo harán por estigma o por no reconocer sus propios síntomas. El protocolo debe ser activo: la empresa identifica y ofrece, no espera."
        linkText="Ver el protocolo de atención inmediata a ATS"
      />

      <h2>Protocolo de Actuación Organizacional ante un ATS</h2>
      <p>
        Cuando ocurre un evento clasificable como ATS, la empresa debe activar un protocolo documentado que incluya:
      </p>
      <ol>
        <li><strong>Primeras horas:</strong> Garantizar la seguridad física del área y de las personas. Separar a los trabajadores directamente afectados del lugar del evento si es posible. Evitar que deban continuar trabajando inmediatamente después del suceso.</li>
        <li><strong>Primeros días:</strong> Aplicar la Guía de Referencia I a todos los trabajadores que estuvieron presentes durante el evento. Identificar a quienes superan los umbrales de síntomas.</li>
        <li><strong>Primera semana:</strong> Canalizar a servicios de salud especializados a quienes lo requieran. Informar al equipo sobre los recursos disponibles. Mantener comunicación abierta sin minimizar la gravedad del evento.</li>
        <li><strong>Seguimiento:</strong> Monitorear la evolución de los trabajadores afectados. Documentar todas las acciones en la carpeta de evidencias NOM-035.</li>
      </ol>

      <h2>ATS y Sectores de Alto Riesgo</h2>
      <p>
        Ciertos sectores tienen una prevalencia estadísticamente mayor de ATS por la naturaleza de su actividad: seguridad privada, transporte, servicios de emergencia, salud, banca, manufactura pesada y comercio en zonas de alta incidencia delictiva. En estos contextos, el patrón debe implementar medidas preventivas adicionales y asegurar que el equipo de RH está capacitado para responder con rapidez y precisión ante cada incidente.
      </p>

      <ExpertCallout
        text="Talentoría ofrece capacitación específica sobre protocolos de atención a ATS para empresas en sectores de alto riesgo, incluyendo entrenamiento en primeros auxilios psicológicos y diseño de la carpeta de evidencias requerida por la NOM-035."
        linkText="Ver el programa de atención a ATS para sectores de riesgo"
        variant="banner"
      />
    </PillarTemplate>
  );
}
