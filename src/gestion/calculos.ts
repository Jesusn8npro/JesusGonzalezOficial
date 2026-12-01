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
  const parts = datos.participaciones.filter((p) => p.showId === show.id);
  const nomina = suma(parts.map((p) => p.valor));
  // Los viáticos ya entregados quedan como gasto; aquí solo los que se deben.
  const viaticosPendientes = suma(parts.filter((p) => !p.viaticoPagado).map((p) => p.viatico));
  return {
    viaticosPendientes,
    cobrado,
    porCobrar: show.estado === 'cancelado' ? 0 : Math.max(show.valor - cobrado, 0),
    gastos,
    nomina,
    utilidad: show.valor - gastos - nomina - viaticosPendientes,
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
  const activos = new Set(
    datos.shows.filter((s) => s.estado !== 'cancelado').map((s) => s.id),
  );
  const viaticos = suma(
    datos.participaciones
      .filter((p) => p.musicoId === musico.id && !p.viaticoPagado && activos.has(p.showId))
      .map((p) => p.viatico),
  );
  const bruto = suma(pendientes.map((p) => p.valor));
  const descuento = suma(adelantos.map((a) => a.monto));
  return {
    pendientes,
    adelantos,
    viaticos,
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
  const viaticosPorPagar = suma(activos.map((s) => resumenShow(datos, s).viaticosPendientes));
  return { porCobrar, porPagar, adelantosVivos, viaticosPorPagar };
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

/** Lo que le queda al dueño: utilidad de los shows realizados menos gastos generales. */
export function gananciaDueno(datos: Datos) {
  const porAgrupacion = utilidadPorAgrupacion(datos);
  const deShows = suma(porAgrupacion.map((p) => p.utilidad));
  const generales = suma(datos.gastos.filter((g) => g.showId === null).map((g) => g.monto));
  return { deShows, generales, total: deShows - generales, shows: suma(porAgrupacion.map((p) => p.shows)) };
}

/**
 * Recomendaciones del asistente. En la muestra salen de reglas fijas sobre
 * los datos; en la versión real las redacta una IA con la información real.
 */
export function recomendaciones(datos: Datos): { titulo: string; detalle: string }[] {
  const lista: { titulo: string; detalle: string }[] = [];
  const hoy = hoyIso();
  const nombre = (id: string) => datos.agrupaciones.find((a) => a.id === id)?.nombre ?? '';

  const vencidos = datos.shows
    .filter((s) => s.estado === 'realizado')
    .map((s) => ({ s, falta: resumenShow(datos, s).porCobrar }))
    .filter((x) => x.falta > 0);
  if (vencidos.length) {
    const total = suma(vencidos.map((x) => x.falta));
    lista.push({
      titulo: `Cobra ${pesos(total)} de shows que ya se hicieron`,
      detalle: vencidos.map((x) => `${x.s.contratante} debe ${pesos(x.falta)}`).join(' · '),
    });
  }

  const sinAnticipo = datos.shows.filter(
    (s) => s.estado === 'confirmado' && s.fecha >= hoy && resumenShow(datos, s).cobrado === 0,
  );
  if (sinAnticipo.length) {
    lista.push({
      titulo: `${sinAnticipo.length} ${sinAnticipo.length === 1 ? 'show confirmado no tiene' : 'shows confirmados no tienen'} anticipo`,
      detalle: `${sinAnticipo.map((s) => `${s.contratante} (${fechaCorta(s.fecha)})`).join(' · ')}. Pide el anticipo antes de viajar.`,
    });
  }

  const abiertas = datos.cotizaciones.filter(
    (c) => c.estado === 'pendiente' || c.estado === 'analizando',
  );
  if (abiertas.length) {
    lista.push({
      titulo: `Hay ${pesos(suma(abiertas.map((c) => c.valor)))} en cotizaciones sin cerrar`,
      detalle: `${abiertas.map((c) => c.cliente).join(' · ')}. Un seguimiento esta semana puede convertirlas en shows.`,
    });
  }

  const ranking = utilidadPorAgrupacion(datos)
    .filter((p) => p.shows > 0)
    .map((p) => ({ ...p, margen: p.utilidad / p.facturado }))
    .sort((a, b) => b.margen - a.margen);
  if (ranking.length > 1) {
    const mejor = ranking[0];
    const peor = ranking[ranking.length - 1];
    lista.push({
      titulo: `${mejor.agrupacion.nombre} es la que más te deja por show`,
      detalle: `Te queda el ${Math.round(mejor.margen * 100)} % de lo que factura; ${peor.agrupacion.nombre} deja el ${Math.round(peor.margen * 100)} %. Revisa los gastos de viaje o la tarifa de ${peor.agrupacion.nombre}.`,
    });
  }

  const caros = datos.shows
    .filter((s) => s.estado === 'realizado')
    .map((s) => ({ s, r: resumenShow(datos, s) }))
    .filter((x) => x.r.gastos / x.s.valor > 0.18);
  if (caros.length) {
    const x = caros[0];
    lista.push({
      titulo: `El show de ${x.s.ciudad} gastó mucho en logística`,
      detalle: `${nombre(x.s.agrupacionId)}: ${pesos(x.r.gastos)} en gastos, el ${Math.round((x.r.gastos / x.s.valor) * 100)} % del valor del show. Cotiza el transporte y el hotel aparte en ciudades lejanas.`,
    });
  }

  return lista;
}

export interface Aviso {
  id: string;
  titulo: string;
  detalle: string;
  href: string;
}

/** Avisos de la campana: lo que el dueño debería saber hoy. */
export function avisos(datos: Datos): Aviso[] {
  const lista: Aviso[] = [];
  const hoy = hoyIso();
  const nombre = (id: string) => datos.agrupaciones.find((a) => a.id === id)?.nombre ?? '';
  const dias = (iso: string) => Math.round((aFecha(iso).getTime() - aFecha(hoy).getTime()) / 86400000);

  datos.cotizaciones
    .filter((c) => c.estado === 'pendiente' && c.valor === 0)
    .forEach((c) =>
      lista.push({
        id: `sol-${c.id}`,
        titulo: `Nueva solicitud desde el sitio web`,
        detalle: `${c.cliente} quiere a ${nombre(c.agrupacionId)} en ${c.ciudad} (${fechaCorta(c.fechaEvento)}). Ponle valor a la cotización.`,
        href: '/gestion/cotizaciones',
      }),
    );

  datos.shows
    .filter((s) => s.estado === 'confirmado' && dias(s.fecha) >= 0 && dias(s.fecha) <= 7)
    .forEach((s) => {
      const d = dias(s.fecha);
      lista.push({
        id: `prox-${s.id}`,
        titulo: `${nombre(s.agrupacionId)} toca ${d === 0 ? 'hoy' : d === 1 ? 'mañana' : `en ${d} días`}`,
        detalle: `${s.lugar}, ${s.ciudad} · ${s.contratante}.`,
        href: '/gestion/shows',
      });
      const r = resumenShow(datos, s);
      if (r.viaticosPendientes > 0)
        lista.push({
          id: `via-${s.id}`,
          titulo: `Viáticos por entregar: ${pesos(r.viaticosPendientes)}`,
          detalle: `Para el show de ${nombre(s.agrupacionId)} en ${s.ciudad} (${fechaCorta(s.fecha)}).`,
          href: '/gestion/shows',
        });
    });

  datos.shows
    .filter((s) => s.estado === 'confirmado' && dias(s.fecha) >= 0 && dias(s.fecha) <= 14 && !s.logistica.transporte)
    .forEach((s) =>
      lista.push({
        id: `log-${s.id}`,
        titulo: `Falta la logística de ${s.ciudad}`,
        detalle: `${nombre(s.agrupacionId)}, ${fechaCorta(s.fecha)}: sin transporte ni hotel definidos.`,
        href: '/gestion/shows',
      }),
    );

  datos.shows
    .filter((s) => s.estado === 'realizado')
    .forEach((s) => {
      const falta = resumenShow(datos, s).porCobrar;
      if (falta > 0)
        lista.push({
          id: `cobro-${s.id}`,
          titulo: `${s.contratante} te debe ${pesos(falta)}`,
          detalle: `Saldo del show de ${nombre(s.agrupacionId)} en ${s.ciudad}, ya realizado.`,
          href: '/gestion/shows',
        });
    });

  const porPagar = totales(datos).porPagar;
  if (porPagar > 0)
    lista.push({
      id: `nomina-${porPagar}`,
      titulo: `Nómina por pagar: ${pesos(porPagar)}`,
      detalle: 'Hay músicos con shows realizados sin pagar.',
      href: '/gestion/nomina',
    });

  return lista;
}
