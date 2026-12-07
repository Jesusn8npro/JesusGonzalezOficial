import type { Metadata } from 'next';

const IMAGEN = { url: '/gestion/logo-afo.jpg', width: 945, height: 597, alt: 'AFO · Andrés Farid Ortiz Music S.A.S' };

export const metadata: Metadata = {
  title: { absolute: 'Propuesta para AFO · Andrés Farid Ortiz Music' },
  description: 'Sitio web y panel de administración para AFO: qué incluye, cómo funciona y la inversión.',
  openGraph: {
    type: 'website',
    siteName: 'AFO · Andrés Farid Ortiz Music',
    title: 'Propuesta para AFO · Andrés Farid Ortiz Music',
    description: 'Sitio web y panel de administración para AFO: qué incluye, cómo funciona y la inversión.',
    url: '/gestion/propuesta',
    images: [IMAGEN],
  },
  twitter: { card: 'summary_large_image', title: 'Propuesta para AFO · Andrés Farid Ortiz Music', description: 'Sitio web y panel de administración para AFO: qué incluye, cómo funciona y la inversión.', images: [IMAGEN.url] },
};

export default function Capa({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
