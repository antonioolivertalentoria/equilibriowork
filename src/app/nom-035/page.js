import SectionHub from '@/components/SectionHub';

export const metadata = {
  title: 'NOM-035-STPS-2018: Guía Normativa Completa para Empresas en México',
  description: 'Todo el marco normativo de la NOM-035-STPS-2018 en un solo lugar: obligaciones del patrón por tamaño de empresa, guías de referencia oficiales, protocolo de inspección de la STPS, multas por incumplimiento y política de prevención modelo.',
  alternates: { canonical: '/nom-035/' },
  openGraph: { url: '/nom-035/' },
};

const pages = [
  {
    emoji: '⚖️',
    tag: 'Obligaciones',
    title: 'Obligaciones del Patrón',
    description: 'Qué exige la norma según el número de trabajadores: difusión, identificación, evaluación, registros y plazos para evitar sanciones.',
    href: '/nom-035/obligaciones-patronales/',
  },
  {
    emoji: '📕',
    tag: 'Diagnóstico',
    title: 'Guías de Referencia Oficiales',
    description: 'Las cinco guías del anexo normativo explicadas: cuál aplica a cada centro de trabajo y cómo se interpretan sus resultados.',
    href: '/nom-035/guias-referencia-oficiales/',
  },
  {
    emoji: '🔍',
    tag: 'Inspecciones',
    title: 'Protocolo de Inspección STPS',
    description: 'Cómo se desarrolla una visita federal: fases, entrevistas al personal, evidencias que se solicitan y plazos de desahogo.',
    href: '/nom-035/inspecciones-stps-protocolo/',
  },
  {
    emoji: '💸',
    tag: 'Sanciones',
    title: 'Multas y Sanciones',
    description: 'El rango real de las multas por incumplimiento de la NOM-035, cómo se calculan en UMAs y qué agrava la sanción.',
    href: '/nom-035/multas-sanciones-incumplimiento/',
  },
  {
    emoji: '📄',
    tag: 'Documentación',
    title: 'Política de Prevención Modelo',
    description: 'Estructura y contenido mínimo de la Política de Prevención de Riesgos Psicosociales que pide el numeral 5.1.',
    href: '/nom-035/politica-prevencion-riesgos-modelo/',
  },
];

export default function NormativaHub() {
  return (
    <SectionHub
      tag="Marco Normativo"
      title="NOM-035-STPS-2018"
      introduction="La norma que obliga a todo centro de trabajo en México a identificar, analizar y prevenir los factores de riesgo psicosocial. Aquí está desglosada por obligaciones, instrumentos de diagnóstico, inspecciones y consecuencias del incumplimiento."
      note="⚠️ Este portal tiene fines informativos. El cumplimiento formal ante la STPS requiere evidencias documentadas y, en muchos casos, asesoría certificada."
      basePath="/nom-035/"
      calloutText="El cumplimiento de la NOM-035 no se demuestra con buenas intenciones, sino con un expediente completo. Talentoría acompaña el proceso de diagnóstico, intervención y documentación con más de 10 años de experiencia en el mercado laboral mexicano."
    >
      {pages}
    </SectionHub>
  );
}
