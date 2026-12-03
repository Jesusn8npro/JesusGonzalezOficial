'use client';

import Link from 'next/link';
import {
  ArrowRight,
  CalendarDays,
  FileText,
  Globe,
  RotateCcw,
  Sparkles,
  Wallet,
} from 'lucide-react';
import { useGestion } from '../../src/gestion/almacen';
import {
  fechaCorta,
  flujo30Dias,
  gananciaDueno,
  recomendaciones,
  hoyIso,
  mesDe,
  nombreMes,
  pesos,
  pesosCortos,
  resumenShow,
  totales,
} from '../../src/gestion/calculos';
import { Boton, Cifra, Contando, Etiqueta, Tarjeta, Titulo, Vacio } from '../../src/gestion/ui';

const ACCESOS = [
  { href: '/gestion/shows', texto: 'Shows', detalle: 'Fechas, viajes y cobros', Icono: CalendarDays },
  { href: '/gestion/cotizaciones', texto: 'Cotizaciones', detalle: 'Solicitudes y seguimiento', Icono: FileText },
  { href: '/gestion/nomina', texto: 'Pagar músicos', detalle: 'Nómina y adelantos', Icono: Wallet },
  { href: '/gestion/web', texto: 'Mi sitio web', detalle: 'Noticias y agenda', Icono: Globe },
];

export default function PanelGestion() {
  const { datos, reiniciar } = useGestion();
  const hoy = hoyIso();
  const mes = mesDe(hoy);
  const t = totales(datos);
  const flujo = flujo30Dias(datos);
  const ganancia = gananciaDueno(datos);
  const consejos = recomendaciones(datos);
  const nombreAgrupacion = (id: string) =>
    datos.agrupaciones.find((a) => a.id === id)?.nombre ?? '—';

  const proximos = datos.shows
    .filter((s) => s.estado === 'confirmado' && s.fecha >= hoy)
    .sort((a, b) => a.fecha.localeCompare(b.fecha))
    .slice(0, 4);
  const showsMes = datos.shows.filter(
    (s) => mesDe(s.fecha) === mes && s.estado !== 'cancelado',
  ).length;
  const abiertas = datos.cotizaciones.filter(
    (c) => c.estado === 'pendiente' || c.estado === 'analizando',
  );

  return (
    <div className="flex flex-col gap-6 lg:grid lg:grid-cols-2 lg:items-start lg:gap-8">
      <section className="lg:col-span-2 rounded-[var(--radius-tarjeta)] border border-oro/50 bg-oro/10 p-4 text-sm">
        <p className="font-semibold text-oro-claro">Esta es una muestra para que la pruebes</p>
        <p className="mt-1 text-hueso-tenue">
          Los datos son de ejemplo: crea shows, registra adelantos y paga nóminas sin miedo. La
          versión real funciona con tu información, conectada a una base de datos privada, y tú
          tienes el control de todo.
        </p>
        <Link href="/gestion/propuesta" className="mt-2 inline-flex items-center gap-1 font-semibold text-oro-claro">
          Ver qué incluye y cuándo se entrega <ArrowRight size={14} />
        </Link>
        <Link href="/gestion/sitio" className="mt-2 flex items-center gap-1 font-semibold text-oro-claro">
          Ver el sitio web público de AFO <ArrowRight size={14} />
        </Link>
      </section>

      <nav aria-label="Accesos rápidos" className="lg:col-span-2">
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {ACCESOS.map(({ href, texto, detalle, Icono }) => (
            <li key={href}>
              <Link
                href={href}
                className="g-tarjeta flex h-full min-h-24 flex-col justify-between rounded-[var(--radius-tarjeta)] border border-[color:var(--linea-fuerte)] bg-tinta-2 p-3.5"
              >
                <Icono size={22} className="text-oro-claro" aria-hidden="true" />
                <span>
                  <span className="block font-semibold">{texto}</span>
                  <span className="block text-xs text-hueso-tenue">{detalle}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <section className="lg:col-span-2">
        <p className="text-sm text-hueso-tenue">Últimos 30 días</p>
        <h1 className="font-display text-2xl font-semibold">Así va el negocio</h1>
        <div className="mt-4 grid grid-cols-2 gap-3 lg:grid-cols-4">
          <Cifra etiqueta="Entró" valor={<Contando valor={flujo.ingresos} formato={pesosCortos} />} tono="bien" />
          <Cifra etiqueta="Salió" valor={<Contando valor={flujo.egresos} formato={pesosCortos} />} />
          <Cifra etiqueta="Por cobrar a clientes" valor={<Contando valor={t.porCobrar} formato={pesosCortos} />} tono="alerta" />
          <Cifra etiqueta="Por pagar a músicos" valor={<Contando valor={t.porPagar} formato={pesosCortos} />} tono="alerta" />
        </div>
        <p className="mt-3 text-sm text-hueso-tenue">
          {showsMes} shows en {nombreMes(mes)} · {pesos(t.adelantosVivos)} en adelantos sin descontar ·{' '}
          {pesos(t.viaticosPorPagar)} en viáticos por entregar
        </p>
      </section>

      <section>
        <Titulo>Tu ganancia como dueño</Titulo>
        <Tarjeta>
          <p className="text-3xl font-semibold tabular-nums text-oro-claro">
            <Contando valor={ganancia.total} formato={pesos} />
          </p>
          <p className="mt-1 text-sm text-hueso-tenue">
            Lo que te queda de {ganancia.shows} shows realizados, después de pagar músicos y
            gastos.
          </p>
          <dl className="mt-3 space-y-1 border-t border-[color:var(--linea)] pt-3 text-sm text-hueso-tenue">
            <div className="flex justify-between">
              <dt>Utilidad de los shows</dt>
              <dd className="tabular-nums text-hueso">{pesos(ganancia.deShows)}</dd>
            </div>
            <div className="flex justify-between">
              <dt>Gastos generales de la empresa</dt>
              <dd className="tabular-nums text-hueso">− {pesos(ganancia.generales)}</dd>
            </div>
          </dl>
          <Link href="/gestion/finanzas" className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-oro-claro">
            Ver por agrupación <ArrowRight size={14} />
          </Link>
        </Tarjeta>
      </section>

      {consejos.length > 0 && (
        <section>
          <Titulo>
            <span className="flex items-center gap-2">
              <Sparkles size={18} className="text-oro-claro" /> Asistente
            </span>
          </Titulo>
          <div className="space-y-2.5">
            {consejos.map((c) => (
              <Tarjeta key={c.titulo}>
                <p className="font-medium">{c.titulo}</p>
                <p className="mt-1 text-sm text-hueso-tenue">{c.detalle}</p>
              </Tarjeta>
            ))}
          </div>
          <p className="mt-2 text-xs text-hueso-tenue">
            En la muestra estas recomendaciones salen de reglas fijas. En la versión real, una
            inteligencia artificial revisa tu información y te dice qué cobrar, qué mejorar y dónde
            se te está yendo la plata.
          </p>
        </section>
      )}

      <section>
        <Titulo
          accion={
            <Link href="/gestion/shows" className="flex items-center gap-1 text-sm text-oro-claro">
              Ver todos <ArrowRight size={14} />
            </Link>
          }
        >
          Próximos shows
        </Titulo>
        {proximos.length === 0 ? (
          <Vacio>No hay shows confirmados por venir.</Vacio>
        ) : (
          <div className="space-y-2.5">
            {proximos.map((s) => {
              const r = resumenShow(datos, s);
              return (
                <Tarjeta key={s.id} className="flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <p className="text-xs uppercase tracking-wide text-oro-claro">
                      {fechaCorta(s.fecha)}
                    </p>
                    <p className="truncate font-medium">{nombreAgrupacion(s.agrupacionId)}</p>
                    <p className="truncate text-sm text-hueso-tenue">
                      {s.ciudad} · {s.contratante}
                    </p>
                  </div>
                  <div className="shrink-0 text-right">
                    <p className="font-semibold tabular-nums">{pesosCortos(s.valor)}</p>
                    {r.porCobrar > 0 && (
                      <p className="text-xs text-amber-300">falta {pesosCortos(r.porCobrar)}</p>
                    )}
                  </div>
                </Tarjeta>
              );
            })}
          </div>
        )}
      </section>

      <section>
        <Titulo
          accion={
            <Link
              href="/gestion/cotizaciones"
              className="flex items-center gap-1 text-sm text-oro-claro"
            >
              Ver todas <ArrowRight size={14} />
            </Link>
          }
        >
          Propuestas por definir
        </Titulo>
        {abiertas.length === 0 ? (
          <Vacio>No hay propuestas esperando respuesta.</Vacio>
        ) : (
          <div className="space-y-2.5">
            {abiertas.map((c) => (
              <Tarjeta key={c.id} className="flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <p className="truncate font-medium">{c.cliente}</p>
                  <p className="truncate text-sm text-hueso-tenue">
                    {nombreAgrupacion(c.agrupacionId)} · {fechaCorta(c.fechaEvento)}
                  </p>
                </div>
                <div className="shrink-0 text-right">
                  <p className="font-semibold tabular-nums">
                    {c.valor > 0 ? pesosCortos(c.valor) : 'Por cotizar'}
                  </p>
                  <Etiqueta estado={c.estado} />
                </div>
              </Tarjeta>
            ))}
          </div>
        )}
      </section>

      <section className="lg:col-span-2 border-t border-[color:var(--linea)] pt-5 text-sm text-hueso-tenue">
        <p>
          Todo lo que cambies en la muestra se guarda solo en este celular o computador.
        </p>
        <Boton
          variante="secundario"
          className="mt-3"
          onClick={() => {
            if (window.confirm('¿Volver a los datos de ejemplo iniciales?')) reiniciar();
          }}
        >
          <RotateCcw size={16} /> Volver a los datos de ejemplo
        </Boton>
      </section>
    </div>
  );
}
