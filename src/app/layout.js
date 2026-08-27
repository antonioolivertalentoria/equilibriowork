import "./globals.css";
import Script from "next/script";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const GA_ID = 'G-E7R47DWH21';

export const metadata = {
  title: {
    template: '%s | EquilibrioWork',
    default: 'EquilibrioWork — Bienestar Laboral y NOM-035 en México',
  },
  description:
    'Portal de referencia técnica sobre la NOM-035-STPS-2018, bienestar organizacional y prevención de riesgos psicosociales en México. Guías, herramientas y análisis expertos para áreas de Recursos Humanos.',
  metadataBase: new URL('https://equilibriowork.net'),
  alternates: { canonical: '/' },
  verification: { google: 'uvGqcMyNq6O5cpyciV7t6p8NiloX_XwO-R4ZpB9NrXE' },
  keywords: [
    'NOM-035', 'NOM-035-STPS-2018', 'bienestar laboral México',
    'riesgos psicosociales', 'factores de riesgo psicosocial',
    'cumplimiento STPS', 'salud mental laboral', 'estrés laboral',
    'burnout México', 'entorno organizacional favorable',
  ],
  openGraph: {
    title: 'EquilibrioWork — Bienestar Laboral y NOM-035 en México',
    description:
      'Referencia técnica completa sobre la NOM-035-STPS-2018 y la prevención de riesgos psicosociales. Herramientas, guías y análisis para profesionales de RH.',
    url: 'https://equilibriowork.net',
    siteName: 'EquilibrioWork',
    locale: 'es_MX',
    type: 'website',
    images: [
      {
        url: '/og-default.png',
        width: 1200,
        height: 630,
        alt: 'EquilibrioWork — Bienestar Laboral y NOM-035',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'EquilibrioWork — Bienestar Laboral y NOM-035',
    description: 'Referencia técnica sobre NOM-035-STPS-2018 en México.',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
};

const organizationJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'EquilibrioWork',
  url: 'https://equilibriowork.net',
  description:
    'Portal de autoridad técnica sobre bienestar laboral y NOM-035-STPS-2018 en México.',
  sameAs: ['https://talentoria.com/nom-035/'],
};

const websiteJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: 'EquilibrioWork',
  url: 'https://equilibriowork.net',
  potentialAction: {
    '@type': 'SearchAction',
    target: 'https://equilibriowork.net/blog/?q={search_term_string}',
    'query-input': 'required name=search_term_string',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="es-MX">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
        />
      </head>
      <body>
        <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
        <Script id="ga4-init" strategy="afterInteractive">
          {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${GA_ID}');`}
        </Script>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
