'use client';

import { usePathname } from 'next/navigation';

/**
 * Oculta la barra, el pie y el botón de WhatsApp del sitio dentro de
 * /gestion, que es una app aparte con su propia navegación.
 */
export default function SoloSitioPublico({ children }: { children: React.ReactNode }) {
  const ruta = usePathname();
  if (ruta === '/gestion' || ruta.startsWith('/gestion/')) return null;
  return <>{children}</>;
}
