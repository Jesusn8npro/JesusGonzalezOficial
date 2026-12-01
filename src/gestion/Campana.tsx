'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Bell } from 'lucide-react';
import { useGestion } from './almacen';
import { avisos } from './calculos';
import { Boton, Hoja } from './ui';

const CLAVE = 'gestion-avisos-leidos';

/** Campana de notificaciones: lo que el dueño debería mirar hoy. */
export default function Campana() {
  const { datos, listo } = useGestion();
  const [abierta, setAbierta] = useState(false);
  const [leidos, setLeidos] = useState<string[]>([]);

  useEffect(() => {
    try {
      setLeidos(JSON.parse(localStorage.getItem(CLAVE) ?? '[]') as string[]);
    } catch {
      /* sin almacenamiento: todo cuenta como nuevo */
    }
  }, []);

  const lista = avisos(datos);
  const nuevos = listo ? lista.filter((a) => !leidos.includes(a.id)).length : 0;

  const marcarLeidos = () => {
    const ids = lista.map((a) => a.id);
    setLeidos(ids);
    try {
      localStorage.setItem(CLAVE, JSON.stringify(ids));
    } catch {
      /* igual */
    }
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setAbierta(true)}
        aria-label={nuevos ? `Notificaciones: ${nuevos} nuevas` : 'Notificaciones'}
        className="relative flex size-11 items-center justify-center rounded-full text-hueso hover:bg-white/10"
      >
        <Bell size={21} />
        {nuevos > 0 && (
          <span className="absolute right-1 top-1 flex min-w-5 items-center justify-center rounded-full bg-oro px-1 text-[11px] font-bold leading-5 text-tinta">
            {nuevos}
          </span>
        )}
      </button>

      <Hoja titulo="Notificaciones" abierta={abierta} alCerrar={() => setAbierta(false)}>
        {lista.length === 0 ? (
          <p className="text-sm text-hueso-tenue">Todo al día. No hay nada pendiente.</p>
        ) : (
          <div className="space-y-2.5">
            {lista.map((a) => {
              const nuevo = !leidos.includes(a.id);
              return (
                <Link
                  key={a.id}
                  href={a.href}
                  onClick={() => setAbierta(false)}
                  className={`block rounded-[var(--radius-tarjeta)] border p-3.5 ${nuevo ? 'border-oro/60 bg-oro/10' : 'border-[color:var(--linea)]'}`}
                >
                  <p className="flex items-start gap-2 font-medium">
                    {nuevo && <span className="mt-1.5 size-2 shrink-0 rounded-full bg-oro" />}
                    {a.titulo}
                  </p>
                  <p className="mt-1 text-sm text-hueso-tenue">{a.detalle}</p>
                </Link>
              );
            })}
            {nuevos > 0 && (
              <Boton variante="secundario" className="w-full" onClick={marcarLeidos}>
                Marcar todas como leídas
              </Boton>
            )}
          </div>
        )}
        <p className="mt-4 text-xs text-hueso-tenue">
          En la versión real estos avisos también te pueden llegar al celular.
        </p>
      </Hoja>
    </>
  );
}
