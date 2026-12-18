import SectionHub from '@/components/SectionHub';

export const metadata = {
  title: 'Factores de Riesgo Psicosocial en el Trabajo: Los 5 Dominios de la NOM-035',
  description: 'Análisis técnico de los factores de riesgo psicosocial que evalúa la NOM-035: carga de trabajo, falta de control sobre la tarea, jornadas que invaden la vida personal, liderazgo negativo y violencia laboral.',
  alternates: { canonical: '/factores-riesgo/' },
  openGraph: { url: '/factores-riesgo/' },
};

const pages = [
  {
    emoji: '📊',
    tag: 'Carga',
    title: 'Carga de Trabajo',
    description: 'Cuándo la exigencia deja de ser productiva y se vuelve un riesgo: ritmos, plazos imposibles y saturación cuantitativa y mental.',
    href: '/factores-riesgo/carga-de-trabajo/',
  },
  {
    emoji: '🎚️',
    tag: 'Autonomía',
    title: 'Falta de Control sobre el Trabajo',
    description: 'El factor más subestimado: poca autonomía sobre cómo, cuándo y con qué recursos se ejecuta la tarea.',
    href: '/factores-riesgo/falta-de-control/',
  },
  {
    emoji: '🕐',
    tag: 'Jornada',
    title: 'Jornada y Vida Personal',
    description: 'Jornadas extensas, rotación de turnos y disponibilidad permanente: cómo la NOM-035 y la LFT tratan la interferencia trabajo-familia.',
    href: '/factores-riesgo/jornada-y-vida-personal/',
  },
  {
    emoji: '👥',
    tag: 'Liderazgo',
    title: 'Liderazgo y Relaciones en el Trabajo',
    description: 'El estilo de mando y la calidad de las relaciones como fuente directa de riesgo psicosocial medible.',
    href: '/factores-riesgo/liderazgo-y-relaciones/',
  },
  {
    emoji: '🚫',
    tag: 'Violencia',
    title: 'Violencia Laboral y Protocolos',
    description: 'Acoso, hostigamiento y malos tratos: cómo identificarlos, qué protocolo exige la norma y cómo documentar los casos.',
    href: '/factores-riesgo/violencia-laboral-protocolos/',
  },
];

export default function FactoresRiesgoHub() {
  return (
    <SectionHub
      tag="Diagnóstico"
      title="Factores de Riesgo Psicosocial"
      introduction="La NOM-035 no evalúa el estado de ánimo de la plantilla: evalúa condiciones organizacionales concretas que producen daño. Estos son los dominios que la norma exige identificar y analizar en todo centro de trabajo mexicano."
      basePath="/factores-riesgo/"
      calloutText="Identificar los factores de riesgo es apenas el primer paso; lo que la STPS revisa es qué hizo la empresa después. Talentoría diseña e implementa las medidas de intervención derivadas del diagnóstico."
    >
      {pages}
    </SectionHub>
  );
}
