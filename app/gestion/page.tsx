'use client';

import Link from 'next/link';
import { ArrowRight, RotateCcw } from 'lucide-react';
import { useGestion } from '../../src/gestion/almacen';
import {
  fechaCorta,
  flujo30Dias,
  hoyIso,
  mesDe,
  nombreMes,
  pesos,
  pesosCortos,
  resumenShow,
  totales,
} from '../../src/gestion/calculos';
import { Boton, Cifra, Etiqueta, Tarjeta, Titulo, Vacio } from '../../src/gestion/ui';

export default function PanelGestion() {
  const { datos, reiniciar } = useGestion();
  const hoy = hoyIso();
  const mes = mesDe(hoy);
  const t = totales(datos);
  const flujo = flujo30Dias(datos);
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
    <div className="space-y-6">
      <section>
        <p className="text-sm text-hueso-tenue">Últimos 30 días</p>
        <h1 className="font-display text-2xl font-semibold">Así va el negocio</h1>
        <div className="mt-4 grid grid-cols-2 gap-3">
          <Cifra etiqueta="Entró" valor={pesosCortos(flujo.ingresos)} tono="bien" />
          <Cifra etiqueta="Salió" valor={pesosCortos(flujo.egresos)} />
          <Cifra etiqueta="Por cobrar a clientes" valor={pesosCortos(t.porCobrar)} tono="alerta" />
          <Cifra etiqueta="Por pagar a músicos" valor={pesosCortos(t.porPagar)} tono="alerta" />
        </div>
        <p className="mt-3 text-sm text-hueso-tenue">
          {showsMes} shows en {nombreMes(mes)} · {pesos(t.adelantosVivos)} en adelantos sin descontar
        </p>
      </section>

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
                  <p className="font-semibold tabular-nums">{pesosCortos(c.valor)}</p>
                  <Etiqueta estado={c.estado} />
                </div>
              </Tarjeta>
            ))}
          </div>
        )}
      </section>

      <section className="border-t border-[color:var(--linea)] pt-5 text-sm text-hueso-tenue">
        <p>
          Esta es una demo con datos de ejemplo. Todo lo que cambies se guarda solo en este
          celular o computador.
        </p>
        <Boton
          variante="secundario"
          className="mt-3"
          onClick={() => {
            if (window.confirm('¿Volver a los datos de ejemplo iniciales?')) reiniciar();
          }}
        >
          <RotateCcw size={16} /> Reiniciar la demo
        </Boton>
      </section>
    </div>
  );
}
