import type { Metadata, Viewport } from 'next';
import { Fraunces, Poppins } from 'next/font/google';
import './globals.css';

// `subsets` solo decide qué se PRECARGA: latin cubre todo el español
// (á, ñ, ¿, ¡, «», rayas). latin-ext se sigue bajando solo si una página
// usa esos caracteres; precargarlo eran 6 archivos (~96 KB) sin usar.
const fuenteDisplay = Fraunces({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '900'],
  style: ['normal', 'italic'],
  variable: '--fuente-display',
  display: 'swap',
});

const fuenteSans = Poppins({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--fuente-sans',
  display: 'swap',
});

import BarraNavegacion from '../src/componentes/comunes/BarraNavegacion/BarraNavegacion';
import PieDePagina from '../src/componentes/comunes/PieDePagina/PieDePagina';
import BotonWhatsappFlotante from '../src/componentes/contrataciones/BotonWhatsappFlotante';
import ScriptsMedicion from './ScriptsMedicion';
import SoloSitioPublico from '../src/componentes/comunes/SoloSitioPublico';
import JsonLd from '../src/componentes/seo/JsonLd';
import {
  musicGroupSchema,
  localBusinessSchema,
} from '../src/componentes/seo/esquemas';

const SITIO = 'https://jesusgonzalez.com.co';
const OG_IMAGEN = '/Imagenes/Jesus Gonzalez en concierto.jpg';

export const metadata: Metadata = {
  metadataBase: new URL(SITIO),
  title: {
    default:
      'Jesús González | Acordeonero vallenato · Sitio oficial',
    template: '%s | Jesús González',
  },
  description:
    'Sitio oficial de Jesús González, acordeonero y director musical. Conciertos, videos, agenda y contrataciones del artista y su agrupación.',
  keywords: [
    'acordeonista vallenato',
    'Jesús González acordeonero',
    'concierto vallenato',
    'parranda vallenata',
    'show de vallenato',
    'agrupación vallenata',
    'contratar acordeonista Colombia',
    'Jesús González acordeonista',
  ],
  authors: [{ name: 'Jesús González' }],
  creator: 'Jesús González',
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    locale: 'es_CO',
    url: SITIO,
    siteName: 'Jesús González',
    title:
      'Jesús González | Acordeonero vallenato · Sitio oficial',
    description:
      'Sitio oficial del acordeonero y director musical Jesús González: conciertos, videos, agenda y contrataciones.',
    images: [
      {
        url: OG_IMAGEN,
        width: 1200,
        height: 630,
        alt: 'Jesús González tocando el acordeón en concierto',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title:
      'Jesús González | Acordeonero vallenato · Sitio oficial',
    description:
      'Sitio oficial del acordeonero Jesús González: conciertos, videos, agenda y contrataciones.',
    images: [OG_IMAGEN],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
  icons: {
    icon: '/Logo Jesus Gonzalez.png',
    apple: '/Logo Jesus Gonzalez.png',
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="es"
      suppressHydrationWarning
      className={`${fuenteDisplay.variable} ${fuenteSans.variable}`}
    >
      <head>
        {/* Tema oscuro/claro sin parpadeo (corre antes del primer paint) */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "(function(){try{var k='tema',t=localStorage.getItem(k);if(t!=='claro'){t='oscuro';}document.documentElement.dataset.tema=t;}catch(e){document.documentElement.dataset.tema='oscuro';}})();",
          }}
        />
      </head>
      <body>
        <JsonLd id="ld-musicgroup" data={musicGroupSchema()} />
        <JsonLd id="ld-business" data={localBusinessSchema()} />
        {/* GA4, Google Ads, Clarity y etiquetas: solo fuera de /admin */}
        <ScriptsMedicion />
        <div className="app-container">
          <SoloSitioPublico>
            <BarraNavegacion />
          </SoloSitioPublico>
          <main>{children}</main>
          <SoloSitioPublico>
            {/* Widget global de WhatsApp - Directo sin modal */}
            <BotonWhatsappFlotante />
            <PieDePagina />
          </SoloSitioPublico>
        </div>
      </body>
    </html>
  );
}
