import type { Metadata } from 'next';
import Armazon from '../../src/gestion/Armazon';

// Vista previa propia al compartir el enlace (WhatsApp, etc.): sin esto se
// heredaba el título y la foto del sitio de Jesús González.
const IMAGEN = { url: '/gestion/logo-afo.jpg', width: 945, height: 597, alt: 'AFO · Andrés Farid Ortiz Music S.A.S' };

export const metadata: Metadata = {
  title: { absolute: 'AFO Music · Panel de administración' },
  description: 'Muestra del panel de AFO: shows, cotizaciones, pagos a músicos y cuentas.',
  robots: { index: false, follow: false },
  openGraph: {
    type: 'website',
    siteName: 'AFO · Andrés Farid Ortiz Music',
    title: 'AFO Music · Panel de administración',
    description: 'Muestra del panel de AFO: shows, cotizaciones, pagos a músicos y cuentas.',
    url: '/gestion',
    images: [IMAGEN],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AFO Music · Panel de administración',
    description: 'Muestra del panel de AFO: shows, cotizaciones, pagos a músicos y cuentas.',
    images: [IMAGEN.url],
  },
};

export default function GestionLayout({ children }: { children: React.ReactNode }) {
  return <Armazon>{children}</Armazon>;
}
