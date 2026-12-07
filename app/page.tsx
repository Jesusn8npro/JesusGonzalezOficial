import type { Metadata } from 'next';
import Inicio from '../src/paginas/inicio/Inicio';

export const metadata: Metadata = {
  title:
    'Jesús González | Acordeonero vallenato · Sitio oficial',
  description:
    'Sitio oficial de Jesús González, acordeonero y director musical. Su música, sus conciertos, su agenda y las contrataciones de su agrupación.',
  alternates: { canonical: '/' },
  openGraph: {
    title:
      'Jesús González | Acordeonero vallenato · Sitio oficial',
    description:
      'Sitio oficial del acordeonero Jesús González: conciertos, videos, agenda y contrataciones.',
    url: '/',
    images: ['/Imagenes/Jesus Gonzalez en concierto.jpg'],
  },
};

export default function Page() {
  return <Inicio />;
}
