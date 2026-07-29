import Link from 'next/link';
import PillarTemplate from '@/components/PillarTemplate';
import ExpertCallout from '@/components/ExpertCallout';
import PoliticaGen from '@/components/tools/PoliticaGen';

export const metadata = {
  title: 'Política de Prevención de Riesgos Psicosociales NOM-035',
  description: 'Cómo redactar, implementar y difundir una Política de Prevención válida para la NOM-035-STPS-2018: elementos obligatorios, protocolo de implantación y blindaje ante inspecciones.',
  alternates: { canonical: '/nom-035/politica-prevencion-riesgos-modelo/' },
  openGraph: { url: '/nom-035/politica-prevencion-riesgos-modelo/' },
};

const relatedLinks = [
  { href: '/nom-035/obligaciones-patronales/', label: 'Obligaciones del Patrón' },
  { href: '/nom-035/inspecciones-stps-protocolo/', label: 'Cómo Pasar una Inspección' },
  { href: '/factores-riesgo/violencia-laboral-protocolos/', label: 'Violencia Laboral' },
  { href: '/entorno-favorable/sentido-de-pertenencia/', label: 'Entorno Favorable' },
  { href: '/herramientas/generador-politica-prevencion/', label: 'Generador de Política' },
];

export default function PoliticaPage() {
  return (
    <PillarTemplate
      category="NOM-035-STPS"
      categoryLink="/nom-035/"
      title="Cómo Redactar la Política de Prevención de Riesgos Psicosociales"
      introduction="La Política de Prevención es el primer documento que un inspector buscará. Pero una política genérica descargada de internet no es suficiente. Debe ser coherente con los hallazgos de su propio diagnóstico y conocida por el 100% de su plantilla para tener valor legal."
      tools={<PoliticaGen />}
      relatedLinks={relatedLinks}
    >
      <h2>Fundamento Normativo: ¿Por qué es Obligatoria?</h2>
      <p>
        De acuerdo con el <strong>numeral 5.1 de la NOM-035-STPS-2018</strong>, establecer, implantar y mantener por escrito una Política de Prevención de Riesgos Psicosociales es la primera obligación sustantiva de cualquier centro de trabajo en México, independientemente de su tamaño. Aplica desde los centros de trabajo con un solo empleado hasta los que cuentan con miles.
      </p>
      <p>
        No se trata de un documento decorativo. La política es el <strong>marco jurídico interno</strong> que rige las relaciones laborales en materia de bienestar y seguridad psicosocial. Su ausencia durante una inspección es una infracción directa e inmediata que puede acarrear sanciones incluso si el resto del expediente está en orden.
      </p>

      <h2>Los Tres Ejes Obligatorios de Contenido</h2>
      <p>
        Para que una política sea considerada válida ante la STPS, debe incluir compromisos explícitos y verificables en tres grandes ejes. No basta con mencionarlos de forma genérica; deben reflejar la realidad y los compromisos específicos de la organización.
      </p>

      <h3>Eje 1: Prevención de Factores de Riesgo Psicosocial</h3>
      <p>
        La política debe expresar el compromiso de la alta dirección de evitar condiciones laborales que generen daño psicosocial. Esto incluye compromisos concretos sobre la <Link href="/factores-riesgo/carga-de-trabajo/">gestión de la carga de trabajo</Link>, el respeto a los límites de la jornada, el fomento de la <Link href="/factores-riesgo/falta-de-control/">autonomía</Link> y el desarrollo de un <Link href="/factores-riesgo/liderazgo-y-relaciones/">liderazgo constructivo</Link>.
      </p>

      <h3>Eje 2: Prevención de la Violencia Laboral</h3>
      <p>
        Este eje es crítico y no negociable. La política debe establecer <strong>tolerancia cero ante el acoso, el hostigamiento y los malos tratos</strong>. Debe mencionar explícitamente la existencia de mecanismos de denuncia confidenciales que protejan al denunciante de cualquier tipo de represalia. Ver el análisis completo en nuestra sección sobre <Link href="/factores-riesgo/violencia-laboral-protocolos/">violencia laboral y sus protocolos</Link>.
      </p>

      <h3>Eje 3: Promoción del Entorno Organizacional Favorable</h3>
      <p>
        La política no solo debe prohibir lo negativo, sino comprometerse activamente a construir condiciones de bienestar. Esto incluye promover el <Link href="/entorno-favorable/sentido-de-pertenencia/">sentido de pertenencia</Link>, el <Link href="/entorno-favorable/reconocimiento-al-desempeno/">reconocimiento al desempeño</Link>, la <Link href="/entorno-favorable/formacion-y-capacitacion/">formación continua</Link> y la <Link href="/entorno-favorable/participacion-y-comunicacion/">participación activa</Link> de los trabajadores.
      </p>

      <blockquote>
        "Una política efectiva no es la que mejor redactada está, sino la que es conocida por el 100% de la plantilla y se aplica consistentemente en la toma de decisiones diarias. La brecha entre el documento y la práctica real es precisamente lo que un inspector busca detectar."
      </blockquote>

      <h2>El Protocolo de Implantación en Cuatro Pasos</h2>
      <p>
        La norma exige que la política sea <strong>establecida, implantada y mantenida</strong>. Esto implica un proceso continuo, no un evento único. El patrón debe demostrar evidencia de cuatro acciones concretas:
      </p>
      <ol>
        <li><strong>Redacción y firma:</strong> El documento debe estar firmado por la alta dirección o el representante legal. Una política firmada por un coordinador de RH puede ser cuestionada.</li>
        <li><strong>Publicación formal:</strong> Colocación en tableros de avisos en áreas de circulación, intranet corporativa, manuales de bienvenida o aplicaciones internas.</li>
        <li><strong>Sesiones de sensibilización:</strong> Reuniones, talleres o capacitaciones donde se explique el alcance de la política a todos los niveles de mando.</li>
        <li><strong>Acuses de conocimiento:</strong> Firma o confirmación digital de que cada colaborador fue informado de sus derechos y obligaciones derivados de la política.</li>
      </ol>

      <ExpertCallout
        text="Talentoría ha publicado plantillas de política de prevención adaptadas por sector (manufactura, servicios, salud, retail) que ya incluyen los elementos obligatorios según los hallazgos más frecuentes en las guías de referencia. Un punto de partida mucho más sólido que un documento genérico."
        linkText="Acceder a las plantillas sectoriales de Talentoría"
      />

      <h2>Política y Diagnóstico: La Coherencia que los Inspectores Verifican</h2>
      <p>
        Uno de los errores más frecuentes es tener una política genérica que no guarda relación con los resultados del diagnóstico. Si las <Link href="/nom-035/guias-referencia-oficiales/">Guías de Referencia</Link> arrojaron un riesgo alto en el dominio de <em>Liderazgo y Relaciones</em>, pero la política no menciona compromisos específicos para mejorar el estilo de mando, el inspector puede señalar incoherencia entre el diagnóstico y el marco de prevención.
      </p>
      <p>
        Una política bien diseñada debe ser un <strong>documento vivo</strong> que se actualice cada vez que se realice una nueva evaluación o cuando cambien significativamente las condiciones organizacionales: fusiones, cambios de dirección, reestructuras o eventos traumáticos colectivos.
      </p>

      <h2>La Guía de Referencia IV como Punto de Partida</h2>
      <p>
        La NOM-035 incluye en su Apéndice una <strong>Guía de Referencia IV</strong> con un modelo de política base que puede ser adaptado. Este modelo es una base útil para organizaciones pequeñas, pero para empresas medianas o grandes —con múltiples sucursales, alta rotación o sectores de alto riesgo— se requiere una adaptación técnica que integre los valores específicos de la marca y los indicadores de riesgo propios detectados en el diagnóstico.
      </p>

      <ExpertCallout
        text="Para organizaciones con más de 100 trabajadores o en sectores de alto riesgo psicosocial como manufactura, call centers o salud, el equipo de Talentoría ofrece el diseño de políticas personalizadas coherentes con los resultados del diagnóstico propio."
        linkText="Solicitar política personalizada"
        variant="banner"
      />
    </PillarTemplate>
  );
}
