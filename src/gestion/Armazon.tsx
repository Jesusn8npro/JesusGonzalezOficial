'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  CalendarDays,
  FileText,
  Wallet,
  PieChart,
  CircleHelp,
  Globe,
  Users,
} from 'lucide-react';
import { ProveedorGestion } from './almacen';
import Campana from './Campana';
import Guia from './Guia';

const NAV: { href: string; etiqueta: string; corta?: string; Icono: typeof LayoutDashboard }[] = [
  { href: '/gestion', etiqueta: 'Panel', Icono: LayoutDashboard },
  { href: '/gestion/shows', etiqueta: 'Shows', Icono: CalendarDays },
  { href: '/gestion/cotizaciones', etiqueta: 'Cotizaciones', corta: 'Cotizar', Icono: FileText },
  { href: '/gestion/nomina', etiqueta: 'Nómina', Icono: Wallet },
  { href: '/gestion/finanzas', etiqueta: 'Finanzas', Icono: PieChart },
  { href: '/gestion/equipo', etiqueta: 'Equipo', Icono: Users },
  { href: '/gestion/web', etiqueta: 'Sitio web', corta: 'Web', Icono: Globe },
];

// La app siempre va en oscuro, aunque el sitio esté en tema claro: se
// vuelven a fijar aquí los tokens que html[data-tema='claro'] reescribe.
const TEMA_OSCURO = {
  // Negro y dorado del logo de AFO.
  '--color-tinta': '#000000',
  '--color-tinta-2': '#111111',
  '--color-tinta-3': '#1c1c1c',
  '--color-hueso': '#ffffff',
  '--color-hueso-tenue': '#b5b0a3',
  '--color-oro': '#d4af37',
  '--color-oro-claro': '#f0cf6a',
  '--linea': 'rgba(212, 175, 55, 0.18)',
  '--linea-fuerte': 'rgba(212, 175, 55, 0.38)',
} as React.CSSProperties;

/** Marco de la app: cabecera, contenido y barra inferior para el pulgar. */
export default function Armazon({ children }: { children: React.ReactNode }) {
  const ruta = usePathname();
  const [guia, setGuia] = useState(false);

  // El recorrido se abre solo la primera vez que alguien entra al panel.
  useEffect(() => {
    if (ruta !== '/gestion') return;
    try {
      if (localStorage.getItem('gestion-guia-vista')) return;
      localStorage.setItem('gestion-guia-vista', '1');
    } catch {
      /* sin almacenamiento: se muestra igual */
    }
    setGuia(true);
  }, [ruta]);

  // El fondo del sitio también se pinta de negro mientras se usa la app:
  // así no asoma otro color al rebotar el scroll o bajo la barra inferior.
  useEffect(() => {
    const previo = document.body.style.background;
    document.body.style.background = '#000000';
    return () => {
      document.body.style.background = previo;
    };
  }, []);

  // La propuesta comercial es una página suelta, sin la barra de la app.
  if (ruta === '/gestion/propuesta') {
    return (
      <div style={TEMA_OSCURO} className="min-h-dvh bg-tinta text-hueso">
        {children}
      </div>
    );
  }

  // El catálogo de artistas es la cara pública: comparte los datos con la
  // app (una solicitud de aquí llega a Cotizaciones) pero no muestra su barra.
  if (ruta === '/gestion/sitio') {
    return (
      <ProveedorGestion>
        <div style={TEMA_OSCURO} className="min-h-dvh bg-tinta text-hueso">
          {children}
        </div>
      </ProveedorGestion>
    );
  }

  return (
    <ProveedorGestion>
      <div style={TEMA_OSCURO} className="min-h-dvh bg-tinta text-hueso">
        {/* Sin backdrop-blur: confinaría a la cabecera la hoja de notificaciones. */}
        <header className="sticky top-0 z-[60] border-b border-[color:var(--linea)] bg-tinta">
          <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-2">
            <Link href="/gestion" className="flex items-center gap-3">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/gestion/logo-afo.jpg"
                alt="AFO · Andrés Farid Ortiz Music S.A.S"
                width={945}
                height={597}
                className="h-11 w-auto"
              />
              <span className="hidden text-sm text-hueso-tenue sm:inline lg:hidden">Gestión de agrupaciones</span>
            </Link>
            {/* En computador el menú va arriba; en celular, abajo para el pulgar. */}
            <nav aria-label="Secciones" className="hidden lg:block">
              <ul className="flex items-center gap-1">
                {NAV.map(({ href, etiqueta, Icono }) => {
                  const activa = href === '/gestion' ? ruta === href : ruta.startsWith(href);
                  return (
                    <li key={href}>
                      <Link
                        href={href}
                        aria-current={activa ? 'page' : undefined}
                        className={`flex min-h-11 items-center gap-2 rounded-lg px-3 text-sm font-medium transition-colors ${activa ? 'bg-oro/15 text-oro-claro' : 'text-hueso-tenue hover:bg-white/5 hover:text-hueso'}`}
                      >
                        <Icono size={18} />
                        {etiqueta}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </nav>
            <span className="flex items-center gap-2">
              <span className="rounded-full bg-oro/15 px-2.5 py-0.5 text-xs font-medium text-oro-claro">
                Muestra
              </span>
              <button
                type="button"
                onClick={() => setGuia(true)}
                aria-label="Ver cómo funciona"
                className="flex size-11 items-center justify-center rounded-full text-hueso hover:bg-white/10"
              >
                <CircleHelp size={21} />
              </button>
              <Campana />
            </span>
          </div>
        </header>

        <div className="mx-auto max-w-3xl px-4 pb-28 pt-5 lg:max-w-5xl lg:pb-16 lg:pt-8">{children}</div>

        <Guia abierta={guia} alCerrar={() => setGuia(false)} />

        <nav
          aria-label="Secciones"
          className="lg:hidden fixed inset-x-0 bottom-0 z-50 border-t border-[color:var(--linea)] bg-tinta pb-[env(safe-area-inset-bottom)]"
        >
          <ul className="mx-auto grid max-w-3xl grid-cols-7">
            {NAV.map(({ href, etiqueta, corta, Icono }) => {
              const activa = href === '/gestion' ? ruta === href : ruta.startsWith(href);
              return (
                <li key={href}>
                  <Link
                    href={href}
                    aria-current={activa ? 'page' : undefined}
                    className={`flex min-h-14 flex-col items-center justify-center gap-0.5 text-[11px] ${activa ? 'text-oro-claro' : 'text-hueso-tenue'}`}
                  >
                    <Icono size={20} />
                    {corta ?? etiqueta}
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
