import type { Metadata, Viewport } from 'next';
import { EMPRESA } from '@/content/empresa';
import { HOME_CONTENT } from '@/content/paginas';
import { Footer } from '@/components/Footer';
import { Header } from '@/components/Header';
import './globals.css';

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#0b0c0d',
};

export const metadata: Metadata = {
  metadataBase: new URL(EMPRESA.dominio),
  title: {
    default: HOME_CONTENT.seo.title,
    template: '%s',
  },
  description: HOME_CONTENT.seo.description,
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'pt_PT',
    url: EMPRESA.dominio,
    siteName: EMPRESA.denominacao,
    title: HOME_CONTENT.seo.title,
    description: HOME_CONTENT.seo.description,
    images: [
      {
        url: '/og-multipreve.png',
        width: 1200,
        height: 630,
        alt: 'Multipreve – Portas, portões e proteção contra incêndio em Braga',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: HOME_CONTENT.seo.title,
    description: HOME_CONTENT.seo.description,
    images: ['/og-multipreve.png'],
  },
  icons: {
    icon: [
      { url: '/favicon.svg', type: 'image/svg+xml' },
      { url: '/favicon.ico', sizes: '32x32' },
    ],
  },
};

const LOCAL_BUSINESS_JSONLD = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  '@id': `${EMPRESA.dominio}/#empresa`,
  name: EMPRESA.denominacao,
  url: EMPRESA.dominio,
  telephone: '+351253687060',
  faxNumber: '+351253687062',
  email: EMPRESA.email,
  foundingDate: String(EMPRESA.anoFundacao),
  taxID: '505674629',
  address: {
    '@type': 'PostalAddress',
    streetAddress: EMPRESA.moradaLinha1,
    addressLocality: 'Nogueira, Braga',
    postalCode: '4715-238',
    addressCountry: 'PT',
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: EMPRESA.coordenadas.lat,
    longitude: EMPRESA.coordenadas.lng,
  },
  sameAs: [EMPRESA.redes.facebook, EMPRESA.redes.linkedin],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-PT">
      <body className="flex flex-col min-h-dvh antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(LOCAL_BUSINESS_JSONLD) }}
        />
        <a href="#conteudo" className="mp-skip-link">
          Saltar para o conteúdo principal
        </a>
        <Header />
        <main id="conteudo" className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
