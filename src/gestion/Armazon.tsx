'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  CalendarDays,
  FileText,
  Wallet,
  PieChart,
  Users,
} from 'lucide-react';
import { ProveedorGestion } from './almacen';

const NAV = [
  { href: '/gestion', etiqueta: 'Panel', Icono: LayoutDashboard },
  { href: '/gestion/shows', etiqueta: 'Shows', Icono: CalendarDays },
  { href: '/gestion/cotizaciones', etiqueta: 'Cotizar', Icono: FileText },
  { href: '/gestion/nomina', etiqueta: 'Nómina', Icono: Wallet },
  { href: '/gestion/finanzas', etiqueta: 'Finanzas', Icono: PieChart },
  { href: '/gestion/equipo', etiqueta: 'Equipo', Icono: Users },
];

// La app siempre va en oscuro, aunque el sitio esté en tema claro: se
// vuelven a fijar aquí los tokens que html[data-tema='claro'] reescribe.
const TEMA_OSCURO = {
  '--color-tinta': '#131009',
  '--color-tinta-2': '#1c1611',
  '--color-tinta-3': '#2a2014',
  '--color-hueso': '#f5efe3',
  '--color-hueso-tenue': '#c2baa9',
  '--color-oro': '#c9a84c',
  '--color-oro-claro': '#e7c766',
  '--linea': 'rgba(245, 239, 227, 0.12)',
  '--linea-fuerte': 'rgba(245, 239, 227, 0.22)',
} as React.CSSProperties;

/** Marco de la app: cabecera, contenido y barra inferior para el pulgar. */
export default function Armazon({ children }: { children: React.ReactNode }) {
  const ruta = usePathname();
  // La propuesta comercial es una página suelta, sin la barra de la app.
  if (ruta === '/gestion/propuesta') {
    return (
      <div style={TEMA_OSCURO} className="min-h-dvh bg-tinta text-hueso">
        {children}
      </div>
    );
  }

  return (
    <ProveedorGestion>
      <div style={TEMA_OSCURO} className="min-h-dvh bg-tinta text-hueso">
        <header className="sticky top-0 z-50 border-b border-[color:var(--linea)] bg-tinta/95 backdrop-blur">
          <div className="mx-auto flex max-w-3xl items-center justify-between px-4 py-3">
            <Link href="/gestion" className="font-display text-lg font-semibold text-hueso">
              Tarima <span className="text-oro">·</span>{' '}
              <span className="text-sm font-normal text-hueso-tenue">gestión de agrupaciones</span>
            </Link>
            <span className="rounded-full bg-oro/15 px-2.5 py-0.5 text-xs font-medium text-oro-claro">
              Demo
            </span>
          </div>
        </header>

        <div className="mx-auto max-w-3xl px-4 pb-28 pt-5">{children}</div>

        <nav
          aria-label="Secciones"
          className="fixed inset-x-0 bottom-0 z-50 border-t border-[color:var(--linea)] bg-tinta-2/95 pb-[env(safe-area-inset-bottom)] backdrop-blur"
        >
          <ul className="mx-auto grid max-w-3xl grid-cols-6">
            {NAV.map(({ href, etiqueta, Icono }) => {
              const activa = href === '/gestion' ? ruta === href : ruta.startsWith(href);
              return (
                <li key={href}>
                  <Link
                    href={href}
                    aria-current={activa ? 'page' : undefined}
                    className={`flex min-h-14 flex-col items-center justify-center gap-0.5 text-[11px] ${activa ? 'text-oro-claro' : 'text-hueso-tenue'}`}
                  >
                    <Icono size={20} />
                    {etiqueta}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </ProveedorGestion>
  );
}
