'use client';

import { useEffect, useRef, useState } from 'react';
import { Lightbulb, X } from 'lucide-react';

// Piezas de interfaz compartidas por las pantallas de /gestion.
// Pensadas para el pulgar: objetivos táctiles de 44 px o más.

export function Tarjeta({
  children,
  className = '',
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`g-tarjeta rounded-[var(--radius-tarjeta)] border border-[color:var(--linea)] bg-tinta-2 p-4 ${className}`}
    >
      {children}
    </div>
  );
}

/** Número que sube hasta su valor al aparecer o cambiar. */
export function Contando({ valor, formato }: { valor: number; formato: (n: number) => string }) {
  const [visto, setVisto] = useState(valor);
  const desde = useRef(0);
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setVisto(valor);
      return;
    }
    const inicio = desde.current;
    const t0 = performance.now();
    let cuadro = 0;
    const paso = (t: number) => {
      const k = Math.min((t - t0) / 700, 1);
      const suave = 1 - Math.pow(1 - k, 3);
      setVisto(inicio + (valor - inicio) * suave);
      if (k < 1) cuadro = requestAnimationFrame(paso);
      else desde.current = valor;
    };
    cuadro = requestAnimationFrame(paso);
    return () => cancelAnimationFrame(cuadro);
  }, [valor]);
  return <>{formato(Math.round(visto))}</>;
}

export function Titulo({ children, accion }: { children: React.ReactNode; accion?: React.ReactNode }) {
  return (
    <div className="mb-3 flex items-center justify-between gap-3">
      <h2 className="font-display text-lg font-semibold text-hueso">{children}</h2>
      {accion}
    </div>
  );
}

export function Cifra({
  etiqueta,
  valor,
  tono = 'normal',
}: {
  etiqueta: string;
  valor: React.ReactNode;
  tono?: 'normal' | 'bien' | 'alerta';
}) {
  const color =
    tono === 'bien' ? 'text-emerald-400' : tono === 'alerta' ? 'text-amber-400' : 'text-hueso';
  return (
    <Tarjeta className="g-cifra p-3.5">
      <p className="text-xs text-hueso-tenue">{etiqueta}</p>
      <p className={`mt-1 text-xl font-semibold tabular-nums ${color}`}>{valor}</p>
    </Tarjeta>
  );
}

const TONOS: Record<string, string> = {
  pendiente: 'bg-amber-400/15 text-amber-300',
  analizando: 'bg-sky-400/15 text-sky-300',
  aprobada: 'bg-emerald-400/15 text-emerald-300',
  rechazada: 'bg-rose-400/15 text-rose-300',
  confirmado: 'bg-sky-400/15 text-sky-300',
  realizado: 'bg-emerald-400/15 text-emerald-300',
  cancelado: 'bg-rose-400/15 text-rose-300',
};

export function Etiqueta({ estado }: { estado: string }) {
  return (
    <span
      className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-medium capitalize ${TONOS[estado] ?? 'bg-white/10 text-hueso-tenue'}`}
    >
      {estado}
    </span>
  );
}

export function Boton({
  children,
  variante = 'primario',
  className = '',
  ...resto
}: React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variante?: 'primario' | 'secundario' | 'peligro';
}) {
  const estilos = {
    primario: 'bg-oro text-tinta hover:bg-oro-claro',
    secundario: 'border border-[color:var(--linea-fuerte)] text-hueso hover:bg-white/5',
    peligro: 'border border-rose-400/40 text-rose-300 hover:bg-rose-400/10',
  }[variante];
  return (
    <button
      type="button"
      {...resto}
      className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-lg px-4 text-sm font-semibold transition-colors disabled:opacity-40 ${estilos} ${className}`}
    >
      {children}
    </button>
  );
}

const claseCampo =
  'mt-1 min-h-11 w-full rounded-lg border border-[color:var(--linea-fuerte)] bg-tinta px-3 text-base text-hueso outline-none focus:border-oro';

export function Campo({
  etiqueta,
  ...resto
}: React.InputHTMLAttributes<HTMLInputElement> & { etiqueta: string }) {
  return (
    <label className="block text-sm text-hueso-tenue">
      {etiqueta}
      <input {...resto} className={claseCampo} />
    </label>
  );
}

export function Selector({
  etiqueta,
  children,
  ...resto
}: React.SelectHTMLAttributes<HTMLSelectElement> & { etiqueta: string }) {
  return (
    <label className="block text-sm text-hueso-tenue">
      {etiqueta}
      <select {...resto} className={claseCampo}>
        {children}
      </select>
    </label>
  );
}

/** Hoja que sube desde abajo en móvil; centrada en pantallas grandes. */
export function Hoja({
  titulo,
  abierta,
  alCerrar,
  children,
}: {
  titulo: string;
  abierta: boolean;
  alCerrar: () => void;
  children: React.ReactNode;
}) {
  useEffect(() => {
    if (!abierta) return;
    const tecla = (e: KeyboardEvent) => e.key === 'Escape' && alCerrar();
    document.addEventListener('keydown', tecla);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', tecla);
      document.body.style.overflow = '';
    };
  }, [abierta, alCerrar]);

  if (!abierta) return null;
  return (
    <div
      className="fixed inset-0 z-[200] flex items-end justify-center bg-black/70 sm:items-center"
      onClick={alCerrar}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={titulo}
        onClick={(e) => e.stopPropagation()}
        className="max-h-[90dvh] w-full max-w-lg overflow-y-auto rounded-t-[var(--radius-grande)] border border-[color:var(--linea)] bg-tinta-2 p-5 pb-8 sm:rounded-[var(--radius-grande)]"
      >
        <div className="mb-4 flex items-center justify-between">
          <h2 className="font-display text-xl font-semibold text-hueso">{titulo}</h2>
          <button
            type="button"
            onClick={alCerrar}
            aria-label="Cerrar"
            className="flex size-11 items-center justify-center rounded-full text-hueso-tenue hover:bg-white/10"
          >
            <X size={20} />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}

export function Vacio({ children }: { children: React.ReactNode }) {
  return (
    <p className="rounded-[var(--radius-tarjeta)] border border-dashed border-[color:var(--linea)] p-6 text-center text-sm text-hueso-tenue">
      {children}
    </p>
  );
}

/** Una frase que dice qué es la pantalla y cómo se usa. */
export function Explica({ children }: { children: React.ReactNode }) {
  return (
    <p className="flex items-start gap-2.5 rounded-[var(--radius-tarjeta)] border border-[color:var(--linea)] bg-oro/[0.06] p-3.5 text-sm text-hueso-tenue">
      <Lightbulb size={18} className="mt-0.5 shrink-0 text-oro-claro" aria-hidden="true" />
      <span>{children}</span>
    </p>
  );
}
