import type { Datos, Musico, Show } from './tipos';

const formatoPesos = new Intl.NumberFormat('es-CO', {
  style: 'currency',
  currency: 'COP',
  maximumFractionDigits: 0,
});

export const pesos = (n: number) => formatoPesos.format(n);

/** $1.250.000 → "$1,3 M" para tarjetas pequeñas. */
export function pesosCortos(n: number): string {
  const abs = Math.abs(n);
  if (abs >= 1_000_000) {
    return `${n < 0 ? '-' : ''}$${(abs / 1_000_000).toLocaleString('es-CO', { maximumFractionDigits: 1 })} M`;
  }
  return pesos(n);
}

const MESES = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];
const DIAS = ['dom', 'lun', 'mar', 'mié', 'jue', 'vie', 'sáb'];

export function aFecha(iso: string): Date {
  const [a, m, d] = iso.split('-').map(Number);
  return new Date(a, m - 1, d);
}

export function hoyIso(): string {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

export function fechaCorta(iso: string): string {
  const d = aFecha(iso);
  return `${DIAS[d.getDay()]} ${d.getDate()} ${MESES[d.getMonth()]}`;
}

export const mesDe = (iso: string) => iso.slice(0, 7);

export function nombreMes(mesIso: string): string {
  const [a, m] = mesIso.split('-').map(Number);
  return `${MESES[m - 1]} ${a}`;
}

const suma = (xs: number[]) => xs.reduce((t, x) => t + x, 0);

// ---------- Shows ----------

export function resumenShow(datos: Datos, show: Show) {
  const cobrado = suma(datos.cobros.filter((c) => c.showId === show.id).map((c) => c.monto));
  const gastos = suma(datos.gastos.filter((g) => g.showId === show.id).map((g) => g.monto));
  const nomina = suma(
    datos.participaciones.filter((p) => p.showId === show.id).map((p) => p.valor),
  );
  return {
    cobrado,
    porCobrar: show.estado === 'cancelado' ? 0 : Math.max(show.valor - cobrado, 0),
    gastos,
    nomina,
    utilidad: show.valor - gastos - nomina,
  };
}

/** Shows de la misma agrupación el mismo día (para avisar de cruces). */
export function hayCruce(datos: Datos, agrupacionId: string, fecha: string, ignorarId?: string) {
  return datos.shows.some(
    (s) =>
      s.agrupacionId === agrupacionId &&
      s.fecha === fecha &&
      s.estado !== 'cancelado' &&
      s.id !== ignorarId,
  );
}

// ---------- Nómina ----------

export function cuentaMusico(datos: Datos, musico: Musico) {
  const realizados = new Set(
    datos.shows.filter((s) => s.estado === 'realizado').map((s) => s.id),
  );
  const pendientes = datos.participaciones.filter(
    (p) => p.musicoId === musico.id && p.nominaId === null && realizados.has(p.showId),
  );
  const adelantos = datos.adelantos.filter(
    (a) => a.musicoId === musico.id && a.nominaId === null,
  );
  const bruto = suma(pendientes.map((p) => p.valor));
  const descuento = suma(adelantos.map((a) => a.monto));
  return {
    pendientes,
    adelantos,
    bruto,
    descuento,
    // Si los adelantos superan lo ganado, el músico queda debiendo (neto negativo).
    neto: bruto - descuento,
  };
}

// ---------- Panel y finanzas ----------

export function totales(datos: Datos) {
  const activos = datos.shows.filter((s) => s.estado !== 'cancelado');
  const porCobrar = suma(activos.map((s) => resumenShow(datos, s).porCobrar));
  const porPagar = suma(
    datos.musicos.map((m) => Math.max(cuentaMusico(datos, m).neto, 0)),
  );
  const adelantosVivos = suma(
    datos.adelantos.filter((a) => a.nominaId === null).map((a) => a.monto),
  );
  return { porCobrar, porPagar, adelantosVivos };
}

function flujo(datos: Datos, dentro: (fecha: string) => boolean) {
  const ingresos = suma(datos.cobros.filter((c) => dentro(c.fecha)).map((c) => c.monto));
  const gastos = suma(datos.gastos.filter((g) => dentro(g.fecha)).map((g) => g.monto));
  const nomina = suma(datos.nominas.filter((n) => dentro(n.fecha)).map((n) => n.neto));
  const adelantos = suma(datos.adelantos.filter((a) => dentro(a.fecha)).map((a) => a.monto));
  const egresos = gastos + nomina + adelantos;
  return { ingresos, gastos, nomina, adelantos, egresos, neto: ingresos - egresos };
}

/** Flujo de caja real de un mes: lo que entró y lo que salió. */
export const flujoMes = (datos: Datos, mes: string) => flujo(datos, (f) => mesDe(f) === mes);

/** Lo mismo para los últimos 30 días (no se vacía el día 1 del mes). */
export function flujo30Dias(datos: Datos) {
  const d = new Date();
  d.setDate(d.getDate() - 30);
  const desde = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  const hasta = hoyIso();
  return flujo(datos, (f) => f > desde && f <= hasta);
}

/** Utilidad por agrupación con los shows ya realizados. */
export function utilidadPorAgrupacion(datos: Datos) {
  return datos.agrupaciones.map((a) => {
    const shows = datos.shows.filter((s) => s.agrupacionId === a.id && s.estado === 'realizado');
    const res = shows.map((s) => resumenShow(datos, s));
    return {
      agrupacion: a,
      shows: shows.length,
      facturado: suma(shows.map((s) => s.valor)),
      utilidad: suma(res.map((r) => r.utilidad)),
    };
  });
}
