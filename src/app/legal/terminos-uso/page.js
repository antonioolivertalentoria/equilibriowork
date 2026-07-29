export const metadata = {
  title: 'Términos de Uso',
  description: 'Términos y condiciones de uso de EquilibrioWork: alcance informativo de los contenidos sobre NOM-035-STPS-2018, propiedad intelectual y limitación de responsabilidad.',
  alternates: { canonical: '/legal/terminos-uso/' },
  openGraph: { url: 'https://equilibriowork.net/legal/terminos-uso/' },
};

export default function TerminosPage() {
  return (
    <div className="legal-page section-padding bg-white">
      <div className="container" style={{ maxWidth: '800px' }}>
        <h1 style={{ marginBottom: '2rem' }}>Términos y Condiciones de Uso</h1>
        <p style={{ marginBottom: '1.5rem' }}>
          El acceso al Monitor de Factores de Riesgo Psicosocial (MFRP MX) implica la aceptación de los siguientes términos:
        </p>
        <h2 style={{ fontSize: '1.2rem', margin: '2rem 0 1rem' }}>1. Uso Informativo</h2>
        <p style={{ marginBottom: '1.5rem' }}>
          Cualquier resultado obtenido mediante las herramientas interactivas del portal tiene fines de orientación preventiva. 
          Bajo ninguna circunstancia sustituye a un diagnóstico clínico profesional o a una auditoría oficial de la STPS.
        </p>
        <h2 style={{ fontSize: '1.2rem', margin: '2rem 0 1rem' }}>2. Enlaces a Terceros</h2>
        <p style={{ marginBottom: '1.5rem' }}>
          Este portal puede contener enlaces a soluciones técnicas externas (como Talentoría). MFRP MX no se responsabiliza 
          por las transacciones o servicios contratados con terceros.
        </p>
      </div>
    </div>
  );
}
