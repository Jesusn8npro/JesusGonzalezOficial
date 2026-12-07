import type { Metadata } from 'next';

const IMAGEN = { url: '/gestion/logo-afo.jpg', width: 945, height: 597, alt: 'AFO · Andrés Farid Ortiz Music S.A.S' };

export const metadata: Metadata = {
  title: { absolute: 'AFO · Andrés Farid Ortiz Music | Artistas y contrataciones' },
  description: 'Muestra del sitio web de AFO: sus artistas, la agenda, las noticias y cómo contratarlos.',
  openGraph: {
    type: 'website',
    siteName: 'AFO · Andrés Farid Ortiz Music',
    title: 'AFO · Andrés Farid Ortiz Music | Artistas y contrataciones',
    description: 'Muestra del sitio web de AFO: sus artistas, la agenda, las noticias y cómo contratarlos.',
    url: '/gestion/sitio',
    images: [IMAGEN],
  },
  twitter: { card: 'summary_large_image', title: 'AFO · Andrés Farid Ortiz Music | Artistas y contrataciones', description: 'Muestra del sitio web de AFO: sus artistas, la agenda, las noticias y cómo contratarlos.', images: [IMAGEN.url] },
};

export default function Capa({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
