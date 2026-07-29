import SectionHub from '@/components/SectionHub';

export const metadata = {
  title: 'Salud Mental en el Trabajo: Estrés, Burnout y Bienestar Organizacional',
  description: 'Las consecuencias clínicas y organizacionales de los riesgos psicosociales no atendidos en México: estrés laboral crónico, síndrome de burnout, ansiedad, acontecimientos traumáticos severos y su efecto sobre la retención de talento.',
  alternates: { canonical: '/salud-mental/' },
  openGraph: { url: '/salud-mental/' },
};

const pages = [
  {
    emoji: '🔥',
    tag: 'Estrés',
    title: 'Estrés Laboral Crónico',
    description: 'La diferencia entre presión puntual y estrés sostenido, y por qué el segundo termina en incapacidades y rotación.',
    href: '/salud-mental/estres-laboral-cronico/',
  },
  {
    emoji: '🪫',
    tag: 'Burnout',
    title: 'Síndrome de Burnout',
    description: 'Agotamiento, despersonalización y pérdida de realización personal: las tres dimensiones del burnout y cómo se detectan.',
    href: '/salud-mental/burnout-sindrome-agotamiento/',
  },
  {
    emoji: '💭',
    tag: 'Ansiedad',
    title: 'Ansiedad Laboral',
    description: 'Manifestaciones de la ansiedad en el entorno de trabajo y su relación con la incertidumbre y la falta de control.',
    href: '/salud-mental/ansiedad-laboral/',
  },
  {
    emoji: '🆘',
    tag: 'Acontecimientos',
    title: 'Acontecimientos Traumáticos Severos',
    description: 'Qué obliga a hacer la NOM-035 cuando un trabajador vive o presencia un evento traumático, y en qué plazo.',
    href: '/salud-mental/sujetos-acontecimientos-traumaticos/',
  },
  {
    emoji: '🔗',
    tag: 'Retención',
    title: 'Retención de Talento y Bienestar',
    description: 'El vínculo medible entre bienestar psicosocial y permanencia: qué cuesta realmente ignorarlo.',
    href: '/salud-mental/retencion-talento-bienestar/',
  },
];

export default function SaludMentalHub() {
  return (
    <SectionHub
      tag="Consecuencias"
      title="Salud Mental en el Trabajo"
      introduction="Cuando los factores de riesgo psicosocial no se atienden, el costo aparece en la salud de las personas y en los indicadores de la empresa. Esta sección analiza esos efectos y lo que la NOM-035 obliga a hacer ante ellos."
      note="⚠️ Los contenidos de esta sección son informativos y no sustituyen la valoración de un profesional de la salud mental."
      basePath="/salud-mental/"
      calloutText="Los programas de bienestar funcionan cuando parten de un diagnóstico real y no de una lista de beneficios. Talentoría diseña intervenciones de bienestar organizacional alineadas al perfil de riesgo de cada empresa."
    >
      {pages}
    </SectionHub>
  );
}
