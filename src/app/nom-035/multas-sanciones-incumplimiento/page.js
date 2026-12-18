import Link from 'next/link';
import PillarTemplate from '@/components/PillarTemplate';
import ExpertCallout from '@/components/ExpertCallout';

export const metadata = {
  title: 'Multas por Incumplimiento de la NOM-035-STPS-2018',
  description: 'Análisis detallado de las sanciones económicas de la STPS por incumplir la NOM-035: rangos de multas en UMAs, agravantes, riesgo acumulativo y estrategias de mitigación.',
  alternates: { canonical: '/nom-035/multas-sanciones-incumplimiento/' },
  openGraph: { url: '/nom-035/multas-sanciones-incumplimiento/' },
};

const relatedLinks = [
  { href: '/nom-035/obligaciones-patronales/', label: 'Obligaciones del Patrón' },
  { href: '/nom-035/inspecciones-stps-protocolo/', label: 'Protocolos de Inspección' },
  { href: '/nom-035/guias-referencia-oficiales/', label: 'Guías de Referencia' },
  { href: '/herramientas/calculadora-costo-rotacion/', label: 'Calculadora de Costo de Rotación' },
];

export default function MultasPage() {
  return (
    <PillarTemplate
      category="NOM-035-STPS"
      categoryLink="/nom-035/"
      title="Multas y Sanciones por Incumplimiento de la NOM-035 en México"
      introduction="El incumplimiento de la NOM-035-STPS-2018 representa un riesgo financiero real y creciente. Las multas se calculan en UMAs, se aplican por cada infracción detectada y pueden multiplicarse por el número de trabajadores afectados, haciendo que una sola inspección desfavorable supere fácilmente el millón de pesos."
      relatedLinks={relatedLinks}
    >
      <h2>El Costo Económico del Incumplimiento: Más que una Multa</h2>
      <p>
        En México, las sanciones por violaciones a las normas de seguridad y salud en el trabajo —categoría en la que se clasifica la NOM-035— se determinan con base en el valor de la <strong>Unidad de Medida y Actualización (UMA)</strong>. El marco legal aplicable se encuentra en el <strong>Título Dieciséis de la Ley Federal del Trabajo (Artículos 992 al 1010)</strong> y en el Reglamento Federal de Seguridad y Salud en el Trabajo.
      </p>
      <p>
        Más allá del importe directo de las multas, el incumplimiento acarrea otros costos frecuentemente ignorados: el incremento en la <strong>prima de riesgo ante el IMSS</strong> por accidentes o enfermedades de trabajo derivadas del estrés, el costo de los litigios laborales individuales, y el daño reputacional que puede afectar la capacidad de la empresa para atraer y retener talento.
      </p>

      <h2>Cómo se Calculan las Sanciones</h2>
      <p>
        La autoridad determina el monto de la multa considerando un principio fundamental: <strong>cada numeral incumplido de la norma genera una infracción independiente</strong>. Esto significa que la falta de la Política de Prevención, la ausencia del diagnóstico y la carencia de un programa de intervención pueden sumar tres multas distintas aplicadas simultáneamente.
      </p>
      <p>
        Adicionalmente, en casos graves, la STPS puede multiplicar la sanción por el número de trabajadores directamente afectados. Y si la empresa vuelve a presentar los mismos incumplimientos en una inspección posterior, las multas pueden <strong>duplicarse por reincidencia</strong>.
      </p>

      <h2>Rangos de Multas Vigentes en México</h2>
      <table className="data-table">
        <thead>
          <tr>
            <th>Tipo de Infracción</th>
            <th>Rango en UMAs</th>
            <th>Monto Aproximado (MXN)</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Falta de Política de Prevención o difusión insuficiente</td>
            <td>50 – 250 UMAs</td>
            <td>$5,400 – $27,100</td>
          </tr>
          <tr>
            <td>No aplicar las Guías de Referencia correspondientes</td>
            <td>250 – 2,500 UMAs</td>
            <td>$27,100 – $271,400</td>
          </tr>
          <tr>
            <td>Carecer de Programa de Intervención ante riesgos altos</td>
            <td>250 – 5,000 UMAs</td>
            <td>$27,100 – $542,800</td>
          </tr>
          <tr>
            <td>No canalizar a trabajadores sujetos a ATS</td>
            <td>Variable por trabajador</td>
            <td>Potencialmente ilimitado</td>
          </tr>
          <tr>
            <td><strong>Sanción máxima acumulativa</strong></td>
            <td><strong>Variable</strong></td>
            <td><strong>Puede superar $1,000,000</strong></td>
          </tr>
        </tbody>
      </table>

      <blockquote>
        "Las multas no son el único riesgo económico; el incremento en la prima de riesgo ante el IMSS por accidentes o enfermedades de trabajo derivadas del estrés laboral crónico puede superar el costo de la sanción directa en el mediano plazo."
      </blockquote>

      <h2>Factores de Gravedad que Evalúa el Inspector</h2>
      <p>
        Al calificar la sanción, el inspector federal del trabajo evalúa varios criterios establecidos en el <strong>Artículo 992 de la LFT</strong>:
      </p>
      <ol>
        <li><strong>El carácter intencional u omisivo:</strong> Si el patrón ignoró deliberadamente quejas documentadas de sus trabajadores sobre violencia laboral o <Link href="/salud-mental/estres-laboral-cronico/">estrés crónico</Link>, la sanción se agrava.</li>
        <li><strong>La gravedad real del daño:</strong> Si el inspector encuentra evidencias de casos de <Link href="/salud-mental/burnout-sindrome-agotamiento/">burnout masivo</Link>, incapacidades frecuentes o renuncias por condiciones laborales, el monto escala.</li>
        <li><strong>El tamaño de la empresa:</strong> La capacidad económica del infractor se pondera para que la multa sea "disuasoria" sin amenazar la fuente de empleo.</li>
        <li><strong>La reincidencia:</strong> Haber recibido ya una sanción previa es el agravante más significativo en el cálculo.</li>
      </ol>

      <ExpertCallout
        text="Los consultores de Talentoría han documentado casos donde empresas con más de 200 trabajadores recibieron multas acumuladas superiores a $800,000 MXN por no contar con el programa de intervención a pesar de tener el diagnóstico realizado. El diagnóstico sin acciones de mejora no es cumplimiento."
        linkText="Ver análisis de casos de multas STPS"
      />

      <h2>ROI del Cumplimiento: La Matemática es Sencilla</h2>
      <p>
        El costo de implementar un proceso completo de cumplimiento de la NOM-035 — diagnóstico, política, programa de intervención y evidencias de difusión — es significativamente menor al riesgo potencial de una sola multa máxima. En términos de gestión de riesgos corporativos, la prevención ofrece un retorno de inversión inigualable.
      </p>
      <p>
        Más allá de las multas, las empresas que cumplen con la norma reportan mejoras tangibles: reducción del <Link href="/salud-mental/estres-laboral-cronico/">ausentismo</Link>, menor rotación de personal, y equipos con mayor productividad y compromiso. El cumplimiento no es un gasto; es una inversión en el capital humano de la organización.
      </p>

      <ExpertCallout
        text="Talentoría ha desarrollado un comparativo de costos: implementación de la NOM-035 versus riesgo de multas y litigios. El análisis demuestra que el punto de equilibrio financiero se alcanza antes del primer año de implementación."
        linkText="Ver el análisis de ROI del cumplimiento"
        variant="banner"
      />
    </PillarTemplate>
  );
}
