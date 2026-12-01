import type { Metadata } from 'next';
import Armazon from '../../src/gestion/Armazon';

export const metadata: Metadata = {
  title: { absolute: 'AFO Music · Gestión de agrupaciones' },
  description: 'Demo: shows, cotizaciones, adelantos, nómina y finanzas de agrupaciones musicales.',
  robots: { index: false, follow: false },
};

export default function GestionLayout({ children }: { children: React.ReactNode }) {
  return <Armazon>{children}</Armazon>;
}
