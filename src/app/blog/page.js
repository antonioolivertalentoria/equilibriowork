import Link from 'next/link';

export const metadata = {
  title: 'Blog: Análisis y Recursos sobre NOM-035 y Bienestar Laboral',
  description: 'Artículos técnicos sobre NOM-035-STPS-2018, bienestar organizacional, riesgos psicosociales y estrategias de gestión de Capital Humano en México.',
  alternates: { canonical: '/blog/' },
  openGraph: { url: '/blog/' },
};

const posts = [
  {
    slug: 'guia-inspeccion-stps-2026',
    title: 'Guía Práctica para Pasar una Inspección STPS por NOM-035 en 2026',
    excerpt: 'Todo lo que necesita saber sobre cómo se desarrolla una inspección federal en materia de NOM-035: fases, preguntas al personal, evidencias y plazos de desahogo.',
    category: 'Normativa',
    date: '2026-04-15',
    readTime: '8 min',
  },
  {
    slug: 'diferencia-guia-referencia-2-y-3',
    title: 'Guía II vs. Guía III de la NOM-035: Diferencias, Alcances y Errores Comunes',
    excerpt: 'Una comparación técnica de los dos instrumentos de diagnóstico psicosocial de la NOM-035 para empresas medianas y grandes, con los errores de aplicación más frecuentes.',
    category: 'Diagnóstico',
    date: '2026-03-22',
    readTime: '6 min',
  },
  {
    slug: 'costo-estres-laboral-pymes-mexico',
    title: 'El Costo del Estrés Laboral para las PYMES en México: Datos y Análisis',
    excerpt: 'Análisis del impacto financiero del estrés laboral no gestionado en las pequeñas y medianas empresas mexicanas: ausentismo, rotación, errores y primas IMSS.',
    category: 'Análisis',
    date: '2026-03-10',
    readTime: '7 min',
  },
  {
    slug: 'como-redactar-politica-prevencion-riesgos',
    title: 'Cómo Redactar una Política de Prevención de Riesgos Psicosociales Efectiva',
    excerpt: 'Guía paso a paso para crear una Política de Prevención que cumpla con el numeral 5.1 de la NOM-035, sea conocida por todos los trabajadores y resista una inspección.',
    category: 'Documentación',
    date: '2026-02-28',
    readTime: '9 min',
  },
  {
    slug: 'bienestar-autentico-vs-salario-emocional',
    title: 'Bienestar Auténtico vs. Salario Emocional: Por qué la Distinción Importa',
    excerpt: 'El salario emocional puede enmascarar condiciones laborales dañinas. Un análisis crítico sobre la diferencia entre programas de bienestar reales y los que solo mejoran la imagen.',
    category: 'Análisis',
    date: '2026-02-10',
    readTime: '5 min',
  },
  {
    slug: 'checklist-documentos-nom-035',
    title: 'Checklist Completo de Documentos que Requiere la NOM-035 por Tamaño de Empresa',
    excerpt: 'Lista exhaustiva de las evidencias documentales exigidas por la NOM-035 según el número de trabajadores, con indicación de quién debe firmar, con qué periodicidad y cómo conservarlos.',
    category: 'Cumplimiento',
    date: '2026-01-20',
    readTime: '10 min',
  },
];

export default function BlogPage() {
  return (
    <div>
      <section className="hero-section">
        <div className="container">
          <div className="technical-sidebar">
            <h1>Blog: NOM-035 y Bienestar Organizacional en México</h1>
            <p style={{ fontSize: '1.15rem', color: 'var(--text-muted)', maxWidth: '680px', marginBottom: 0 }}>
              Análisis técnicos, guías prácticas y recursos para profesionales de Recursos Humanos en México que buscan dominar la NOM-035 y construir organizaciones más saludables.
            </p>
          </div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container" style={{ maxWidth: '960px' }}>
          <div style={{ display: 'grid', gap: '2rem' }}>
            {posts.map((post) => (
              <article key={post.slug} style={{ borderBottom: '1px solid var(--border)', paddingBottom: '2rem' }}>
                <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', marginBottom: '0.75rem' }}>
                  <span className="tag tag-soft">{post.category}</span>
                  <span style={{ fontSize: '0.8rem', color: 'var(--text-light)', fontFamily: 'var(--font-ui)' }}>
                    {new Date(post.date).toLocaleDateString('es-MX', { year: 'numeric', month: 'long', day: 'numeric' })} · {post.readTime} de lectura
                  </span>
                </div>
                <h2 style={{ marginTop: 0, marginBottom: '0.75rem', fontSize: '1.4rem' }}>
                  <Link href={`/blog/${post.slug}/`} style={{ color: 'var(--primary)', textDecoration: 'none' }}>
                    {post.title}
                  </Link>
                </h2>
                <p style={{ color: 'var(--text-muted)', marginBottom: '1rem' }}>{post.excerpt}</p>
                <Link href={`/blog/${post.slug}/`} style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--secondary)', textTransform: 'uppercase', letterSpacing: '0.05em', fontFamily: 'var(--font-ui)', textDecoration: 'underline' }}>
                  Leer artículo →
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
