import Link from 'next/link';
import ExpertCallout from '@/components/ExpertCallout';
import { notFound } from 'next/navigation';

const posts = {
  'guia-inspeccion-stps-2026': {
    title: 'Guía Práctica para Pasar una Inspección STPS por NOM-035 en 2026',
    description: 'Todo lo que necesita saber sobre cómo se desarrolla una inspección federal en materia de NOM-035: fases, preguntas al personal, evidencias y plazos de desahogo.',
    category: 'Normativa',
    date: '2026-04-15',
    content: `
      Una inspección de la STPS en materia de NOM-035 puede presentarse sin aviso en cualquier momento. Sin embargo, las empresas que mantienen sus expedientes actualizados y han capacitado realmente a su personal no tienen nada que temer — y pueden convertir una inspección en una oportunidad para demostrar el compromiso institucional con el bienestar de sus equipos.
    `,
  },
  'diferencia-guia-referencia-2-y-3': {
    title: 'Guía II vs. Guía III de la NOM-035: Diferencias, Alcances y Errores Comunes',
    description: 'Una comparación técnica de los dos instrumentos de diagnóstico psicosocial de la NOM-035 para empresas medianas y grandes.',
    category: 'Diagnóstico',
    date: '2026-03-22',
    content: `La confusión entre la Guía II y la Guía III es uno de los errores de implementación más frecuentes en las empresas mexicanas que intentan cumplir la NOM-035 sin asesoría especializada.`,
  },
  'costo-estres-laboral-pymes-mexico': {
    title: 'El Costo del Estrés Laboral para las PYMES en México: Datos y Análisis',
    description: 'Análisis del impacto financiero del estrés laboral no gestionado en las pequeñas y medianas empresas mexicanas.',
    category: 'Análisis',
    date: '2026-03-10',
    content: `Las PYMES en México concentran el 99% de las unidades económicas del país y generan el 72% del empleo formal. Sin embargo, son también el segmento con menor acceso a recursos de bienestar organizacional y mayor exposición a los costos del estrés laboral no gestionado.`,
  },
  'como-redactar-politica-prevencion-riesgos': {
    title: 'Cómo Redactar una Política de Prevención de Riesgos Psicosociales Efectiva',
    description: 'Guía paso a paso para crear una Política de Prevención que cumpla con el numeral 5.1 de la NOM-035.',
    category: 'Documentación',
    date: '2026-02-28',
    content: `La Política de Prevención es el primer documento que buscará cualquier inspector de la STPS. Redactarla bien es un paso fundamental que no admite improvisación.`,
  },
  'bienestar-autentico-vs-salario-emocional': {
    title: 'Bienestar Auténtico vs. Salario Emocional: Por qué la Distinción Importa',
    description: 'Un análisis crítico sobre la diferencia entre programas de bienestar reales y los que solo mejoran la imagen.',
    category: 'Análisis',
    date: '2026-02-10',
    content: `El "salario emocional" — fruta en la oficina, día de cumpleaños libre, ping-pong en el lobby — se ha convertido en una tendencia de employer branding que, bien intencionada, puede enmascarar condiciones laborales fundamentalmente dañinas.`,
  },
  'checklist-documentos-nom-035': {
    title: 'Checklist Completo de Documentos que Requiere la NOM-035 por Tamaño de Empresa',
    description: 'Lista exhaustiva de las evidencias documentales exigidas por la NOM-035 según el número de trabajadores.',
    category: 'Cumplimiento',
    date: '2026-01-20',
    content: `El éxito ante una inspección de la STPS depende menos de tener el diagnóstico perfecto y más de tener la carpeta de evidencias completa, organizada y accesible. Este checklist lo ayuda a no olvidar nada.`,
  },
};

export async function generateStaticParams() {
  return Object.keys(posts).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = posts[slug];
  if (!post) return {};
  return {
    title: post.title,
    description: post.description,
    alternates: { canonical: `/blog/${slug}/` },
    openGraph: { title: post.title, description: post.description, url: `https://equilibriowork.net/blog/${slug}/` },
  };
}

export default async function BlogPost({ params }) {
  const { slug } = await params;
  const post = posts[slug];
  if (!post) notFound();

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    dateModified: post.date,
    author: { '@type': 'Organization', name: 'EquilibrioWork' },
    publisher: { '@type': 'Organization', name: 'EquilibrioWork', url: 'https://equilibriowork.net' },
    mainEntityOfPage: `https://equilibriowork.net/blog/${slug}/`,
  };

  return (
    <div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <section className="hero-section">
        <div className="container">
          <nav className="breadcrumb" aria-label="Ruta de navegación">
            <Link href="/">Inicio</Link><span className="breadcrumb-sep">/</span>
            <Link href="/blog/">Blog</Link><span className="breadcrumb-sep">/</span>
            <span>{post.title.substring(0, 40)}…</span>
          </nav>
          <span className="tag tag-secondary" style={{ marginBottom: '1rem', display: 'inline-block' }}>{post.category}</span>
          <h1 style={{ maxWidth: '800px' }}>{post.title}</h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', fontFamily: 'var(--font-ui)', marginBottom: 0 }}>
            {new Date(post.date).toLocaleDateString('es-MX', { year: 'numeric', month: 'long', day: 'numeric' })}
          </p>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container" style={{ maxWidth: '780px' }}>
          <div className="deep-content">
            <p style={{ fontSize: '1.15rem', color: 'var(--text-muted)', borderLeft: '5px solid var(--accent)', paddingLeft: '1.5rem', fontStyle: 'italic' }}>
              {post.description}
            </p>

            <p>{post.content}</p>

            <h2>Para profundizar en este tema</h2>
            <p>
              Este artículo forma parte de la guía de referencia técnica de EquilibrioWork sobre la NOM-035-STPS-2018. Le recomendamos complementar esta lectura con los análisis detallados disponibles en nuestras secciones de{' '}
              <Link href="/nom-035/obligaciones-patronales/">obligaciones del patrón</Link>,{' '}
              <Link href="/nom-035/guias-referencia-oficiales/">guías de referencia</Link> y{' '}
              <Link href="/nom-035/inspecciones-stps-protocolo/">protocolos de inspección</Link>.
            </p>

            <ExpertCallout
              text="Para implementación formal y certificada de los procesos descritos en este artículo, el equipo de Talentoría ofrece consultoría especializada en NOM-035 con más de 10 años de experiencia en el mercado laboral mexicano."
              linkText="Consultar a los especialistas de Talentoría"
              variant="banner"
            />

            <div style={{ marginTop: '3rem', padding: '2rem', background: 'var(--bg-soft)', borderRadius: '8px' }}>
              <h3 style={{ marginTop: 0 }}>Más artículos relacionados</h3>
              <Link href="/blog/" className="btn btn-outline">Ver todos los artículos →</Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
