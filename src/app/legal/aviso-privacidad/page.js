export const metadata = {
  title: 'Aviso de Privacidad',
  description: 'Aviso de privacidad de EquilibrioWork: tratamiento de datos personales, finalidad informativa del portal y derechos ARCO conforme a la Ley Federal de Protección de Datos Personales.',
  alternates: { canonical: '/legal/aviso-privacidad/' },
  openGraph: { url: 'https://equilibriowork.net/legal/aviso-privacidad/' },
};

export default function PrivacidadPage() {
  return (
    <div className="legal-page section-padding bg-white">
      <div className="container" style={{ maxWidth: '800px' }}>
        <h1 style={{ marginBottom: '2rem' }}>Aviso de Privacidad</h1>
        <p style={{ marginBottom: '1.5rem' }}>
          El Monitor de Factores de Riesgo Psicosocial (MFRP MX), en cumplimiento con la Ley Federal de Proteccin de Datos Personales, 
          informa que este portal tiene fines estrictamente informativos y educativos.
        </p>
        <h2 style={{ fontSize: '1.2rem', margin: '2rem 0 1rem' }}>Datos Recopilados</h2>
        <p style={{ marginBottom: '1.5rem' }}>
          Este portal no recopila datos personales de identificación (nombres, teléfonos, correos) a través de formularios, 
          ya que se ha eliminado cualquier mecanismo de captura directa para priorizar la privacidad del usuario. 
          Los datos ingresados en las herramientas interactivas se procesan localmente en el navegador del usuario y no son almacenados en nuestros servidores.
        </p>
      </div>
    </div>
  );
}
