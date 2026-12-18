import Link from 'next/link';

export const metadata = {
  title: 'EquilibrioWork — Bienestar Laboral y NOM-035-STPS-2018 en México',
  description:
    'Portal de referencia técnica sobre la NOM-035-STPS-2018. Guías, herramientas de diagnóstico y análisis expertos sobre bienestar organizacional y riesgos psicosociales en México.',
  alternates: { canonical: '/' },
  openGraph: { url: '/' },
};

const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: '¿Qué es la NOM-035-STPS-2018?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'La NOM-035-STPS-2018 es una Norma Oficial Mexicana que establece los lineamientos para identificar, analizar y prevenir factores de riesgo psicosocial en los centros de trabajo. Es obligatoria para todos los patrones en México y su incumplimiento puede derivar en multas de hasta 5,000 UMAs.',
      },
    },
    {
      '@type': 'Question',
      name: '¿Cuándo entró en vigor la NOM-035?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'La norma entró en vigor en dos etapas: la primera el 23 de octubre de 2019 (política de prevención y difusión) y la segunda el 23 de octubre de 2020 (identificación, análisis y prevención de factores de riesgo). Actualmente ambas etapas son exigibles.',
      },
    },
    {
      '@type': 'Question',
      name: '¿Qué son los factores de riesgo psicosocial?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Son aquellas condiciones presentes en el ambiente de trabajo que pueden dañar la salud mental y física del trabajador. Incluyen la sobrecarga de trabajo, la falta de control, el liderazgo negativo, la jornada excesiva, la violencia laboral y la falta de reconocimiento.',
      },
    },
    {
      '@type': 'Question',
      name: '¿Qué Guía de Referencia debe aplicar mi empresa?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Depende del número de trabajadores en cada centro de trabajo. Empresas de hasta 15 trabajadores aplican solo la Guía I. De 16 a 50 trabajadores aplican las Guías I y II. Más de 50 trabajadores deben aplicar las Guías I y III, que incluye la evaluación del Entorno Organizacional Favorable.',
      },
    },
    {
      '@type': 'Question',
      name: '¿Cuáles son las multas por incumplimiento de la NOM-035?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Las sanciones se calculan en Unidades de Medida y Actualización (UMAs) y pueden ir de 50 UMAs (aprox. $5,400 MXN) por faltas menores, hasta 5,000 UMAs (más de $540,000 MXN) por incumplimientos graves como no realizar el diagnóstico o carecer de un programa de intervención.',
      },
    },
  ],
};

const pillars = [
  {
    number: '01',
    title: 'Marco Normativo',
    desc: 'Obligaciones del patrón, guías de referencia, protocolos de inspección y multas de la STPS. Todo lo que necesita saber para cumplir la NOM-035.',
    href: '/nom-035/obligaciones-patronales/',
    color: 'var(--primary)',
  },
  {
    number: '02',
    title: 'Factores de Riesgo',
    desc: 'Carga de trabajo, falta de control, jornada laboral, liderazgo y violencia laboral. Los dominios que evalúan las Guías II y III.',
    href: '/factores-riesgo/carga-de-trabajo/',
    color: 'var(--secondary)',
  },
  {
    number: '03',
    title: 'Entorno Favorable',
    desc: 'Estrategias para fortalecer el sentido de pertenencia, reconocimiento, comunicación y desarrollo profesional en la organización.',
    href: '/entorno-favorable/sentido-de-pertenencia/',
    color: 'var(--accent)',
  },
  {
    number: '04',
    title: 'Salud Mental',
    desc: 'Prevención clínica del estrés crónico, burnout y ansiedad laboral. Protocolos para trabajadores sujetos a eventos traumáticos.',
    href: '/salud-mental/estres-laboral-cronico/',
    color: '#4A6741',
  },
];

const tools = [
  { title: 'Calculadora de Costo de Rotación', href: '/herramientas/calculadora-costo-rotacion/', emoji: '💰' },
  { title: '¿Qué Guía de Referencia me aplica?', href: '/herramientas/selector-guia-referencia/', emoji: '📋' },
  { title: 'Checklist de Inspección STPS', href: '/herramientas/checklist-inspeccion-stps/', emoji: '✅' },
  { title: 'Test de Liderazgo Positivo', href: '/herramientas/test-liderazgo-positivo/', emoji: '🧭' },
];

const faqs = [
  { q: '¿Qué es la NOM-035-STPS-2018?', a: 'Es la norma oficial que obliga a todos los patrones en México a identificar, analizar y prevenir los factores de riesgo psicosocial en sus centros de trabajo. Busca proteger la salud mental de los trabajadores y fomentar un entorno organizacional favorable.' },
  { q: '¿Cuándo entró en vigor la NOM-035?', a: 'En dos etapas: la primera en octubre de 2019 (política y difusión) y la segunda en octubre de 2020 (diagnóstico completo y programas de intervención). Actualmente ambas etapas son plenamente exigibles por la STPS.' },
  { q: '¿Qué Guía de Referencia debe aplicar mi empresa?', a: 'Depende del número de trabajadores por centro de trabajo: hasta 15 empleados = solo Guía I; de 16 a 50 = Guías I y II; más de 50 = Guías I y III. Use nuestra herramienta para verificar cuál le aplica.' },
  { q: '¿Cuáles son las multas por incumplimiento?', a: 'Las sanciones van de 50 hasta 5,000 UMAs por infracción (aproximadamente de $5,400 a $540,000 MXN), y pueden multiplicarse por el número de trabajadores afectados o en caso de reincidencia.' },
  { q: '¿Qué evidencias debo tener para una inspección?', a: 'Política de prevención firmada y difundida, resultados de las guías aplicadas, informe estadístico, programa de acciones preventivas y registros de canalizaciones médicas. Todo debe estar disponible de forma inmediata.' },
];

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      {/* ── HERO ── */}
      <section style={{ padding: '5rem 0 4rem', background: 'var(--bg-soft)', borderBottom: '1px solid var(--border)' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem', alignItems: 'center' }}>
            <div className="animate-fade-in">
              <span className="tag tag-secondary" style={{ marginBottom: '1.5rem', display: 'inline-block' }}>
                NOM-035-STPS-2018
              </span>
              <h1 style={{ marginBottom: '1.5rem' }}>
                Bienestar Laboral y NOM-035 en México
              </h1>
              <p style={{ fontSize: '1.15rem', color: 'var(--text-muted)', marginBottom: '2rem', maxWidth: '520px' }}>
                Referencia técnica independiente sobre la prevención de riesgos psicosociales. Guías, herramientas interactivas y análisis profundos para profesionales de Recursos Humanos.
              </p>
              <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                <Link href="/nom-035/obligaciones-patronales/" className="btn btn-primary">
                  Explorar la Normativa
                </Link>
                <Link href="/herramientas/" className="btn btn-outline">
                  Ver Herramientas
                </Link>
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              {[
                { num: '75%', label: 'de trabajadores MX reportan estrés (IMSS)' },
                { num: '5,000', label: 'UMAs: multa máxima por incumplimiento' },
                { num: '3', label: 'niveles de obligaciones según plantilla' },
                { num: '2020', label: 'año en que entró en vigor la norma completa' },
              ].map((s) => (
                <div key={s.label} className="stat-box">
                  <span className="stat-number">{s.num}</span>
                  <span className="stat-label">{s.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── ¿QUÉ ES LA NOM-035? ── */}
      <section className="section-padding bg-white">
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '5rem', alignItems: 'start' }}>
            <div>
              <h2 style={{ marginTop: 0 }}>¿Qué es la NOM-035-STPS-2018 y por qué importa?</h2>
              <p>
                La <strong>Norma Oficial Mexicana NOM-035-STPS-2018</strong> obliga a todos los patrones en México a identificar, analizar y prevenir los <strong>factores de riesgo psicosocial</strong> presentes en sus centros de trabajo. Entró en vigor en dos etapas (2019 y 2020) y hoy es plenamente exigible por la Secretaría del Trabajo y Previsión Social (STPS).
              </p>
              <p>
                Su incumplimiento no es una cuestión menor: las multas pueden superar el millón de pesos en casos graves, y el daño reputacional ante un litigio laboral puede ser aún más costoso. Sin embargo, las empresas que la implementan correctamente reportan mejoras medibles en productividad, retención de talento y clima organizacional.
              </p>
              <p>
                Este portal reúne el análisis técnico más completo disponible en español sobre la norma: desde la interpretación de sus numerales hasta las estrategias de intervención psicosocial más efectivas para el contexto laboral mexicano.
              </p>
              <Link href="/nom-035/obligaciones-patronales/" className="btn btn-primary">
                Leer análisis completo →
              </Link>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              {[
                { icon: '⚖️', title: 'Base Legal', text: 'Fundamentada en el Art. 132 de la LFT y el Reglamento Federal de Seguridad y Salud en el Trabajo.' },
                { icon: '🏭', title: 'Aplica a Todos', text: 'Todo centro de trabajo en territorio mexicano, sin importar giro, tamaño ni sector económico.' },
                { icon: '📊', title: 'Diagnóstico Obligatorio', text: 'Las Guías de Referencia I, II y III son instrumentos de medición validados por la STPS.' },
                { icon: '🛡️', title: 'Protección Doble', text: 'Protege a los trabajadores de riesgos psicosociales y al patrón de sanciones administrativas.' },
              ].map((item) => (
                <div key={item.title} style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start', padding: '1.25rem', border: '1px solid var(--border)', borderRadius: '8px' }}>
                  <span style={{ fontSize: '1.5rem', flexShrink: 0 }}>{item.icon}</span>
                  <div>
                    <strong style={{ display: 'block', marginBottom: '0.25rem', fontFamily: 'var(--font-ui)', fontSize: '0.95rem' }}>{item.title}</strong>
                    <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--text-muted)' }}>{item.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── PILARES ── */}
      <section className="section-padding bg-soft">
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
            <h2 style={{ marginTop: 0 }}>Ejes Estratégicos de Análisis</h2>
            <p style={{ color: 'var(--text-muted)', maxWidth: '600px', margin: '0 auto' }}>
              Cuatro dominios de conocimiento para dominar la NOM-035 y construir organizaciones más saludables.
            </p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1.5rem' }}>
            {pillars.map((p) => (
              <Link key={p.href} href={p.href} className="card">
                <span style={{ fontFamily: 'var(--font-ui)', fontSize: '0.7rem', fontWeight: 700, color: p.color, letterSpacing: '0.1em', textTransform: 'uppercase', display: 'block', marginBottom: '1rem' }}>
                  {p.number}
                </span>
                <h3 style={{ fontSize: '1.3rem', color: 'var(--primary)', marginTop: 0, marginBottom: '0.75rem' }}>{p.title}</h3>
                <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginBottom: '1.5rem' }}>{p.desc}</p>
                <span style={{ fontSize: '0.8rem', fontWeight: 700, textTransform: 'uppercase', color: p.color, letterSpacing: '0.05em', fontFamily: 'var(--font-ui)' }}>
                  Explorar análisis técnico →
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── HERRAMIENTAS ── */}
      <section className="section-padding bg-white">
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '5rem', alignItems: 'center' }}>
            <div>
              <span className="tag tag-accent" style={{ marginBottom: '1rem', display: 'inline-block' }}>8 Herramientas Gratuitas</span>
              <h2 style={{ marginTop: '0.5rem' }}>Instrumentos de Diagnóstico Interactivos</h2>
              <p style={{ color: 'var(--text-muted)', marginBottom: '2rem' }}>
                Calculadoras, autoevaluaciones y generadores diseñados con la lógica real de la norma para que cualquier empresa pueda realizar un pre-diagnóstico inmediato.
              </p>
              <ul style={{ listStyle: 'none', padding: 0, marginBottom: '2rem' }}>
                {tools.map((t) => (
                  <li key={t.href} style={{ marginBottom: '0.75rem' }}>
                    <Link href={t.href} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', fontSize: '0.95rem', color: 'var(--primary)', fontFamily: 'var(--font-ui)' }}>
                      <span style={{ fontSize: '1.2rem' }}>{t.emoji}</span>
                      <span style={{ textDecoration: 'underline', textDecorationColor: 'var(--accent)' }}>{t.title}</span>
                    </Link>
                  </li>
                ))}
              </ul>
              <Link href="/herramientas/" className="btn btn-primary">
                Ver todas las herramientas
              </Link>
            </div>
            <div className="card" style={{ background: 'var(--bg-soft)', padding: '2.5rem' }}>
              <span style={{ fontSize: '2.5rem', display: 'block', marginBottom: '1rem' }}>🏆</span>
              <h3 style={{ marginTop: 0, color: 'var(--primary)' }}>¿Requiere un diagnóstico certificado?</h3>
              <p style={{ fontSize: '0.95rem', color: 'var(--text-muted)', marginBottom: '1.5rem' }}>
                Las herramientas de este portal son excelentes para una evaluación preliminar. Sin embargo, la validez ante una inspección de la STPS requiere procesos estrictamente apegados a la norma con evidencias documentadas.
              </p>
              <p style={{ fontSize: '0.95rem', color: 'var(--text-muted)', marginBottom: '1.5rem' }}>
                El equipo de{' '}
                <a href="https://talentoria.com/nom-035/" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--secondary)', fontWeight: 600, textDecoration: 'underline' }}>
                  Talentoría
                </a>{' '}
                realiza diagnósticos certificados y programas de implementación adaptados a cada sector y tamaño de empresa.
              </p>
              <a href="https://talentoria.com/nom-035/" target="_blank" rel="noopener noreferrer" className="btn-institutional">
                Conocer el servicio profesional
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section className="section-padding bg-soft">
        <div className="container" style={{ maxWidth: '860px' }}>
          <h2 style={{ marginTop: 0, textAlign: 'center', marginBottom: '3rem' }}>Preguntas Frecuentes sobre la NOM-035</h2>
          <div>
            {faqs.map((faq) => (
              <div key={faq.q} className="faq-item">
                <div className="faq-question">{faq.q}</div>
                <p className="faq-answer">{faq.a}</p>
              </div>
            ))}
          </div>
          <div style={{ textAlign: 'center', marginTop: '3rem' }}>
            <Link href="/blog/" className="btn btn-outline">Ver más artículos técnicos</Link>
          </div>
        </div>
      </section>

      {/* ── RESPALDO EXPERTO ── */}
      <section className="section-padding bg-white" style={{ borderTop: '1px solid var(--border)' }}>
        <div className="container" style={{ maxWidth: '780px', textAlign: 'center' }}>
          <h2 style={{ marginTop: 0 }}>Sobre este portal</h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '1.05rem' }}>
            EquilibrioWork es un sitio informativo independiente creado para acercar el conocimiento técnico sobre la NOM-035 a los profesionales de Recursos Humanos en México. El contenido se elabora con el respaldo metodológico del equipo de{' '}
            <a href="https://talentoria.com/nom-035/" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--secondary)', fontWeight: 700, textDecoration: 'underline' }}>
              Talentoría
            </a>
            , firma especializada en bienestar organizacional y cumplimiento normativo con más de 10 años de experiencia en el mercado mexicano.
          </p>
          <p style={{ color: 'var(--text-muted)', fontSize: '1.05rem' }}>
            Para información sobre implementación formal, diagnósticos certificados y programas de intervención psicosocial, le invitamos a consultar directamente los servicios disponibles en{' '}
            <a href="https://talentoria.com/nom-035/" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--secondary)', fontWeight: 700 }}>
              talentoria.com/nom-035
            </a>.
          </p>
        </div>
      </section>
    </>
  );
}
