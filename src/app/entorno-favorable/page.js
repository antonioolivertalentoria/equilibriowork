import SectionHub from '@/components/SectionHub';

export const metadata = {
  title: 'Entorno Organizacional Favorable: Qué Exige la NOM-035 y Cómo Construirlo',
  description: 'El entorno organizacional favorable que promueve la NOM-035-STPS-2018: sentido de pertenencia, reconocimiento al desempeño, definición clara de responsabilidades, formación adecuada y participación real de los trabajadores.',
  alternates: { canonical: '/entorno-favorable/' },
  openGraph: { url: '/entorno-favorable/' },
};

const pages = [
  {
    emoji: '🤝',
    tag: 'Pertenencia',
    title: 'Sentido de Pertenencia',
    description: 'Por qué la identificación con la organización es un factor protector y no un adorno cultural.',
    href: '/entorno-favorable/sentido-de-pertenencia/',
  },
  {
    emoji: '🏆',
    tag: 'Reconocimiento',
    title: 'Reconocimiento al Desempeño',
    description: 'Cómo el reconocimiento sostenido reduce el riesgo psicosocial y mejora la retención del talento clave.',
    href: '/entorno-favorable/reconocimiento-al-desempeno/',
  },
  {
    emoji: '📌',
    tag: 'Claridad',
    title: 'Definición de Responsabilidades',
    description: 'La ambigüedad de rol como fuente de estrés: qué debe quedar por escrito y hasta qué nivel de detalle.',
    href: '/entorno-favorable/definicion-de-responsabilidades/',
  },
  {
    emoji: '🎓',
    tag: 'Capacitación',
    title: 'Formación y Capacitación',
    description: 'Capacitar para el puesto real que se ocupa: el vínculo entre competencia percibida y carga mental.',
    href: '/entorno-favorable/formacion-y-capacitacion/',
  },
  {
    emoji: '💬',
    tag: 'Comunicación',
    title: 'Participación y Comunicación',
    description: 'Canales efectivos de comunicación y participación de los trabajadores en las decisiones que los afectan.',
    href: '/entorno-favorable/participacion-y-comunicacion/',
  },
];

export default function EntornoFavorableHub() {
  return (
    <SectionHub
      tag="Prevención"
      title="Entorno Organizacional Favorable"
      introduction="La NOM-035 no se limita a prohibir lo dañino: obliga a promover condiciones que protegen. Estas cinco dimensiones son la cara preventiva de la norma y la parte que más impacto tiene en la permanencia del talento."
      basePath="/entorno-favorable/"
      calloutText="Promover un entorno organizacional favorable exige tocar liderazgo, comunicación y estructura, no solo publicar una política. Talentoría acompaña ese rediseño con programas de desarrollo y cultura."
    >
      {pages}
    </SectionHub>
  );
}
