'use client';

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import type {
  Adelanto,
  Cobro,
  Comunicado,
  Cotizacion,
  Datos,
  EstadoCotizacion,
  EstadoShow,
  Gasto,
  Logistica,
  Musico,
  Show,
} from './tipos';
import { crearSemilla, LOGISTICA_VACIA } from './semilla';
import { cuentaMusico, hoyIso } from './calculos';

// Almacén de la DEMO: los datos viven en el navegador (localStorage).
// En la versión real estas mismas acciones escriben en Supabase; las
// pantallas no cambian. Ver supabase/gestion/0001_esquema.sql.

const CLAVE = 'gestion-demo-v7';
const id = () =>
  typeof crypto !== 'undefined' && crypto.randomUUID
    ? crypto.randomUUID()
    : Math.random().toString(36).slice(2);

interface Acciones {
  crearShow(s: Omit<Show, 'id' | 'estado' | 'cotizacionId' | 'logistica'>, cotizacionId?: string): void;
  guardarLogistica(showId: string, logistica: Logistica, viaticoPorPersona: number): void;
  pagarViaticos(showId: string): void;
  cambiarEstadoShow(showId: string, estado: EstadoShow): void;
  registrarCobro(c: Omit<Cobro, 'id'>): void;
  registrarGasto(g: Omit<Gasto, 'id'>): void;
  crearCotizacion(c: Omit<Cotizacion, 'id' | 'estado' | 'creada' | 'pendientes'>): void;
  actualizarCotizacion(cotizacionId: string, cambios: Partial<Cotizacion>): void;
  agregarPendiente(cotizacionId: string, texto: string): void;
  alternarPendiente(cotizacionId: string, pendienteId: string): void;
  cambiarEstadoCotizacion(cotizacionId: string, estado: EstadoCotizacion): void;
  fijarValorCotizacion(cotizacionId: string, valor: number): void;
  aprobarCotizacion(cotizacionId: string): void;
  registrarAdelanto(a: Omit<Adelanto, 'id' | 'nominaId'>): void;
  pagarNomina(musicoId: string): void;
  crearAgrupacion(nombre: string): void;
  crearMusico(m: Omit<Musico, 'id'>): void;
  publicarComunicado(c: Omit<Comunicado, 'id' | 'fecha'>): void;
  quitarComunicado(comunicadoId: string): void;
  reiniciar(): void;
}

interface Contexto extends Acciones {
  datos: Datos;
  listo: boolean;
}

const Ctx = createContext<Contexto | null>(null);

const COLORES = ['#c9a84c', '#4fa3a5', '#c96a4c', '#8f7fd1', '#6aa86a'];

export function ProveedorGestion({ children }: { children: React.ReactNode }) {
  const [datos, setDatos] = useState<Datos>(crearSemilla);
  const [listo, setListo] = useState(false);

  // Carga tras montar: así servidor y cliente pintan lo mismo al inicio.
  useEffect(() => {
    try {
      const guardado = localStorage.getItem(CLAVE);
      if (guardado) setDatos(JSON.parse(guardado) as Datos);
    } catch {
      /* sin almacenamiento: la demo sigue en memoria */
    }
    setListo(true);
  }, []);

  useEffect(() => {
    if (!listo) return;
    try {
      localStorage.setItem(CLAVE, JSON.stringify(datos));
    } catch {
      /* igual */
    }
  }, [datos, listo]);

  const participacionesDe = useCallback(
    (d: Datos, showId: string, agrupacionId: string) =>
      d.musicos
        .filter((m) => m.agrupacionId === agrupacionId)
        .map((m) => ({
          id: id(),
          showId,
          musicoId: m.id,
          valor: m.tarifaShow,
          nominaId: null,
          viatico: 0,
          viaticoPagado: false,
        })),
    [],
  );

  const acciones = useMemo<Acciones>(
    () => ({
      crearShow(s, cotizacionId) {
        setDatos((d) => {
          const showId = id();
          return {
            ...d,
            shows: [
              ...d.shows,
              {
                ...s,
                id: showId,
                estado: 'confirmado',
                cotizacionId: cotizacionId ?? null,
                logistica: LOGISTICA_VACIA,
              },
            ],
            participaciones: [
              ...d.participaciones,
              ...participacionesDe(d, showId, s.agrupacionId),
            ],
          };
        });
      },
      // El viático por persona se aplica a los integrantes que aún no lo recibieron.
      guardarLogistica(showId, logistica, viaticoPorPersona) {
        setDatos((d) => ({
          ...d,
          shows: d.shows.map((s) => (s.id === showId ? { ...s, logistica } : s)),
          participaciones: d.participaciones.map((p) =>
            p.showId === showId && !p.viaticoPagado ? { ...p, viatico: viaticoPorPersona } : p,
          ),
        }));
      },
      // Entregar los viáticos los saca de lo que se debe y los deja como gasto del show.
      pagarViaticos(showId) {
        setDatos((d) => {
          const pendientes = d.participaciones.filter(
            (p) => p.showId === showId && !p.viaticoPagado && p.viatico > 0,
          );
          if (!pendientes.length) return d;
          const total = pendientes.reduce((t, p) => t + p.viatico, 0);
          return {
            ...d,
            participaciones: d.participaciones.map((p) =>
              p.showId === showId ? { ...p, viaticoPagado: true } : p,
            ),
            gastos: [
              ...d.gastos,
              {
                id: id(),
                showId,
                fecha: hoyIso(),
                categoria: 'viaticos',
                monto: total,
                descripcion: `Viáticos de ${pendientes.length} integrantes`,
              },
            ],
          };
        });
      },
      cambiarEstadoShow(showId, estado) {
        setDatos((d) => ({
          ...d,
          shows: d.shows.map((s) => (s.id === showId ? { ...s, estado } : s)),
        }));
      },
      registrarCobro(c) {
        setDatos((d) => ({ ...d, cobros: [...d.cobros, { ...c, id: id() }] }));
      },
      registrarGasto(g) {
        setDatos((d) => ({ ...d, gastos: [...d.gastos, { ...g, id: id() }] }));
      },
      crearCotizacion(c) {
        setDatos((d) => ({
          ...d,
          cotizaciones: [
            ...d.cotizaciones,
            {
              ...c,
              id: id(),
              estado: 'pendiente',
              creada: hoyIso(),
              // Toda cotización nace con las tareas básicas por resolver.
              pendientes: [
                'Confirmar disponibilidad del artista',
                'Definir el valor',
                'Enviar la cotización al cliente',
                'Confirmar lugar y horario',
                'Acordar el anticipo',
              ].map((texto) => ({ id: id(), texto, hecho: false })),
            },
          ],
        }));
      },
      actualizarCotizacion(cotizacionId, cambios) {
        setDatos((d) => ({
          ...d,
          cotizaciones: d.cotizaciones.map((c) => (c.id === cotizacionId ? { ...c, ...cambios } : c)),
        }));
      },
      agregarPendiente(cotizacionId, texto) {
        setDatos((d) => ({
          ...d,
          cotizaciones: d.cotizaciones.map((c) =>
            c.id === cotizacionId
              ? { ...c, pendientes: [...c.pendientes, { id: id(), texto, hecho: false }] }
              : c,
          ),
        }));
      },
      alternarPendiente(cotizacionId, pendienteId) {
        setDatos((d) => ({
          ...d,
          cotizaciones: d.cotizaciones.map((c) =>
            c.id === cotizacionId
              ? {
                  ...c,
                  pendientes: c.pendientes.map((p) =>
                    p.id === pendienteId ? { ...p, hecho: !p.hecho } : p,
                  ),
                }
              : c,
          ),
        }));
      },
      // Las solicitudes del sitio público llegan sin valor: lo pone el manager.
      fijarValorCotizacion(cotizacionId, valor) {
        setDatos((d) => ({
          ...d,
          cotizaciones: d.cotizaciones.map((c) => (c.id === cotizacionId ? { ...c, valor } : c)),
        }));
      },
      cambiarEstadoCotizacion(cotizacionId, estado) {
        setDatos((d) => ({
          ...d,
          cotizaciones: d.cotizaciones.map((c) =>
            c.id === cotizacionId ? { ...c, estado } : c,
          ),
        }));
      },
      // Aprobar una cotización la convierte en show confirmado.
      aprobarCotizacion(cotizacionId) {
        setDatos((d) => {
          const c = d.cotizaciones.find((x) => x.id === cotizacionId);
          if (!c || c.estado === 'aprobada') return d;
          const showId = id();
          return {
            ...d,
            cotizaciones: d.cotizaciones.map((x) =>
              x.id === cotizacionId ? { ...x, estado: 'aprobada' } : x,
            ),
            shows: [
              ...d.shows,
              {
                id: showId,
                agrupacionId: c.agrupacionId,
                cotizacionId: c.id,
                fecha: c.fechaEvento,
                ciudad: c.ciudad,
                lugar: 'Por definir',
                contratante: c.cliente,
                valor: c.valor,
                estado: 'confirmado',
                logistica: LOGISTICA_VACIA,
              },
            ],
            participaciones: [
              ...d.participaciones,
              ...participacionesDe(d, showId, c.agrupacionId),
            ],
          };
        });
      },
      registrarAdelanto(a) {
        setDatos((d) => ({
          ...d,
          adelantos: [...d.adelantos, { ...a, id: id(), nominaId: null }],
        }));
      },
      // Paga todo lo pendiente del músico y descuenta sus adelantos.
      pagarNomina(musicoId) {
        setDatos((d) => {
          const musico = d.musicos.find((m) => m.id === musicoId);
          if (!musico) return d;
          const cuenta = cuentaMusico(d, musico);
          if (cuenta.neto <= 0) return d;
          const nominaId = id();
          const pagadas = new Set(cuenta.pendientes.map((p) => p.id));
          const descontados = new Set(cuenta.adelantos.map((a) => a.id));
          return {
            ...d,
            nominas: [
              ...d.nominas,
              {
                id: nominaId,
                musicoId,
                fecha: hoyIso(),
                bruto: cuenta.bruto,
                descuentoAdelantos: cuenta.descuento,
                neto: cuenta.neto,
              },
            ],
            participaciones: d.participaciones.map((p) =>
              pagadas.has(p.id) ? { ...p, nominaId } : p,
            ),
            adelantos: d.adelantos.map((a) =>
              descontados.has(a.id) ? { ...a, nominaId } : a,
            ),
          };
        });
      },
      crearAgrupacion(nombre) {
        setDatos((d) => ({
          ...d,
          agrupaciones: [
            ...d.agrupaciones,
            { id: id(), nombre, color: COLORES[d.agrupaciones.length % COLORES.length] },
          ],
        }));
      },
      crearMusico(m) {
        setDatos((d) => ({ ...d, musicos: [...d.musicos, { ...m, id: id() }] }));
      },
      // Lo que se publica aquí aparece de inmediato en el sitio web.
      publicarComunicado(c) {
        setDatos((d) => ({
          ...d,
          comunicados: [{ ...c, id: id(), fecha: hoyIso() }, ...d.comunicados],
        }));
      },
      quitarComunicado(comunicadoId) {
        setDatos((d) => ({
          ...d,
          comunicados: d.comunicados.filter((c) => c.id !== comunicadoId),
        }));
      },
      reiniciar() {
        setDatos(crearSemilla());
      },
    }),
    [participacionesDe],
  );

  const valor = useMemo(() => ({ datos, listo, ...acciones }), [datos, listo, acciones]);
  return <Ctx.Provider value={valor}>{children}</Ctx.Provider>;
}

export function useGestion(): Contexto {
  const c = useContext(Ctx);
  if (!c) throw new Error('useGestion debe usarse dentro de ProveedorGestion');
  return c;
}
