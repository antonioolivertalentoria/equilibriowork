export default function sitemap() {
  const baseUrl = 'https://equilibriowork.net';
  const now = new Date().toISOString();

  const routes = [
    '',
    '/nom-035/obligaciones-patronales',
    '/nom-035/guias-referencia-oficiales',
    '/nom-035/inspecciones-stps-protocolo',
    '/nom-035/multas-sanciones-incumplimiento',
    '/nom-035/politica-prevencion-riesgos-modelo',
    '/factores-riesgo/carga-de-trabajo',
    '/factores-riesgo/falta-de-control',
    '/factores-riesgo/jornada-y-vida-personal',
    '/factores-riesgo/liderazgo-y-relaciones',
    '/factores-riesgo/violencia-laboral-protocolos',
    '/entorno-favorable/sentido-de-pertenencia',
    '/entorno-favorable/reconocimiento-al-desempeno',
    '/entorno-favorable/definicion-de-responsabilidades',
    '/entorno-favorable/formacion-y-capacitacion',
    '/entorno-favorable/participacion-y-comunicacion',
    '/salud-mental/estres-laboral-cronico',
    '/salud-mental/burnout-sindrome-agotamiento',
    '/salud-mental/ansiedad-laboral',
    '/salud-mental/retencion-talento-bienestar',
    '/salud-mental/sujetos-acontecimientos-traumaticos',
    '/herramientas',
    '/herramientas/calculadora-costo-rotacion',
    '/herramientas/selector-guia-referencia',
    '/herramientas/checklist-inspeccion-stps',
    '/herramientas/generador-politica-prevencion',
    '/herramientas/evaluador-jornada-laboral',
    '/herramientas/test-liderazgo-positivo',
    '/herramientas/evaluador-carga-trabajo',
    '/herramientas/selector-medidas-intervencion',
    '/blog',
    '/blog/guia-inspeccion-stps-2026',
    '/blog/diferencia-guia-referencia-2-y-3',
    '/blog/costo-estres-laboral-pymes-mexico',
    '/blog/como-redactar-politica-prevencion-riesgos',
    '/blog/bienestar-autentico-vs-salario-emocional',
    '/blog/checklist-documentos-nom-035',
    '/legal/aviso-privacidad',
    '/legal/terminos-uso',
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route}/`,
    lastModified: now,
    changeFrequency: route === '' ? 'weekly' : 'monthly',
    priority: route === '' ? 1 : route.startsWith('/blog') ? 0.6 : 0.8,
  }));
}
