'use client';

import { useState } from 'react';
import { Plus } from 'lucide-react';
import { useGestion } from '../../../src/gestion/almacen';
import {
  fechaCorta,
  flujo30Dias,
  flujoMes,
  hoyIso,
  mesDe,
  nombreMes,
  pesos,
  pesosCortos,
  utilidadPorAgrupacion,
} from '../../../src/gestion/calculos';
import type { CategoriaGasto } from '../../../src/gestion/tipos';
import { Explica, Boton, Campo, Cifra, Hoja, Selector, Tarjeta, Titulo } from '../../../src/gestion/ui';

const CATEGORIAS: CategoriaGasto[] = ['oficina', 'transporte', 'hotel', 'viaticos', 'sonido', 'otro'];

export default function PaginaFinanzas() {
  const { datos } = useGestion();
  const [nuevo, setNuevo] = useState(false);
  const hoy = hoyIso();
  const mes = mesDe(hoy);
  const [a, m] = mes.split('-').map(Number);
  const anterior = `${m === 1 ? a - 1 : a}-${String(m === 1 ? 12 : m - 1).padStart(2, '0')}`;
  const meses = [anterior, mes].map((x) => ({ mes: x, f: flujoMes(datos, x) }));
  const actual = flujo30Dias(datos);
  const tope = Math.max(...meses.flatMap((x) => [x.f.ingresos, x.f.egresos]), 1);
  const porAgrupacion = utilidadPorAgrupacion(datos);

  // Movimientos recientes: todo lo que entró y salió, en una sola lista.
  const nombreMusico = (id: string) => datos.musicos.find((x) => x.id === id)?.nombre ?? '—';
  const contratante = (id: string) => datos.shows.find((s) => s.id === id)?.contratante ?? 'Show';
  const movimientos = [
    ...datos.cobros.map((c) => ({ id: c.id, fecha: c.fecha, texto: `Cobro · ${contratante(c.showId)}`, monto: c.monto })),
    ...datos.gastos.map((x) => ({ id: x.id, fecha: x.fecha, texto: `Gasto · ${x.descripcion}`, monto: -x.monto })),
    ...datos.nominas.map((n) => ({ id: n.id, fecha: n.fecha, texto: `Nómina · ${nombreMusico(n.musicoId)}`, monto: -n.neto })),
    ...datos.adelantos.map((d) => ({ id: d.id, fecha: d.fecha, texto: `Adelanto · ${nombreMusico(d.musicoId)}`, monto: -d.monto })),
  ]
    .sort((x, y) => y.fecha.localeCompare(x.fecha))
    .slice(0, 12);

  return (
    <div className="space-y-6">
      <Titulo
        accion={
          <Boton variante="secundario" onClick={() => setNuevo(true)}>
            <Plus size={16} /> Gasto general
          </Boton>
        }
      >
        Finanzas
      </Titulo>
      <Explica>
        Tu plata en un solo lugar: lo que entró, lo que salió, lo que te queda y cuánto deja cada artista.
      </Explica>

      <div className="grid grid-cols-2 gap-3">
        <Cifra etiqueta="Entró (30 días)" valor={pesosCortos(actual.ingresos)} tono="bien" />
        <Cifra etiqueta="Salió (30 días)" valor={pesosCortos(actual.egresos)} />
      </div>
      <Tarjeta>
        <div className="flex items-baseline justify-between">
          <p className="text-sm text-hueso-tenue">Lo que queda (30 días)</p>
          <p className={`text-2xl font-semibold tabular-nums ${actual.neto < 0 ? 'text-rose-300' : 'text-emerald-400'}`}>
            {pesos(actual.neto)}
          </p>
        </div>
        <dl className="mt-3 space-y-1 text-sm text-hueso-tenue">
          {[
            ['Nómina pagada', actual.nomina],
            ['Adelantos entregados', actual.adelantos],
            ['Gastos (viajes, sonido, oficina)', actual.gastos],
          ].map(([k, v]) => (
            <div key={k} className="flex justify-between">
              <dt>{k}</dt>
              <dd className="tabular-nums">{pesos(v as number)}</dd>
            </div>
          ))}
        </dl>
      </Tarjeta>

      <section>
        <Titulo>Entradas y salidas por mes</Titulo>
        <Tarjeta className="space-y-4">
          {meses.map(({ mes: x, f }) => (
            <div key={x}>
              <p className="mb-1.5 text-sm capitalize">{nombreMes(x)}</p>
              {[
                { texto: 'Entró', valor: f.ingresos, color: 'bg-emerald-400' },
                { texto: 'Salió', valor: f.egresos, color: 'bg-rose-400' },
              ].map((b) => (
                <div key={b.texto} className="mb-1 flex items-center gap-2 text-xs text-hueso-tenue">
                  <span className="w-9 shrink-0">{b.texto}</span>
                  <span className="h-3 flex-1 overflow-hidden rounded-full bg-white/5">
                    <span
                      className={`block h-full rounded-full ${b.color}`}
                      style={{ width: `${(b.valor / tope) * 100}%` }}
                    />
                  </span>
                  <span className="w-16 shrink-0 text-right tabular-nums text-hueso">
                    {pesosCortos(b.valor)}
                  </span>
                </div>
              ))}
            </div>
          ))}
        </Tarjeta>
      </section>

      <section>
        <Titulo>Utilidad por agrupación</Titulo>
        <div className="space-y-2.5">
          {porAgrupacion.map((p) => (
            <Tarjeta key={p.agrupacion.id} className="flex items-center justify-between gap-3">
              <div className="min-w-0">
                <p className="flex items-center gap-2 truncate font-medium">
                  <span className="size-2.5 shrink-0 rounded-full" style={{ background: p.agrupacion.color }} />
                  {p.agrupacion.nombre}
                </p>
                <p className="text-sm text-hueso-tenue">
                  {p.shows} {p.shows === 1 ? 'show realizado' : 'shows realizados'} · facturó {pesosCortos(p.facturado)}
                </p>
              </div>
              <p className="shrink-0 font-semibold tabular-nums text-emerald-400">
                {pesosCortos(p.utilidad)}
              </p>
            </Tarjeta>
          ))}
        </div>
        <p className="mt-2 text-xs text-hueso-tenue">
          Utilidad = valor de los shows realizados menos nómina y gastos de cada show.
        </p>
      </section>

      <section>
        <Titulo>Últimos movimientos</Titulo>
        <Tarjeta className="divide-y divide-[color:var(--linea)] py-1">
          {movimientos.map((x) => (
            <div key={x.id} className="flex justify-between gap-3 py-2.5 text-sm">
              <span className="min-w-0 truncate">
                {x.texto}
                <span className="text-hueso-tenue"> · {fechaCorta(x.fecha)}</span>
              </span>
              <span className={`shrink-0 font-medium tabular-nums ${x.monto > 0 ? 'text-emerald-400' : ''}`}>
                {x.monto > 0 ? '+' : '−'} {pesos(Math.abs(x.monto))}
              </span>
            </div>
          ))}
        </Tarjeta>
      </section>

      <GastoGeneral abierta={nuevo} alCerrar={() => setNuevo(false)} />
    </div>
  );
}

function GastoGeneral({ abierta, alCerrar }: { abierta: boolean; alCerrar: () => void }) {
  const { registrarGasto } = useGestion();
  const [categoria, setCategoria] = useState<CategoriaGasto>('oficina');
  const [monto, setMonto] = useState('');
  const [descripcion, setDescripcion] = useState('');

  return (
    <Hoja titulo="Gasto general" abierta={abierta} alCerrar={alCerrar}>
      <div className="space-y-3">
        <p className="text-sm text-hueso-tenue">
          Para gastos de la empresa que no son de un show. Los gastos de un show se registran
          dentro del show.
        </p>
        <Selector
          etiqueta="Tipo"
          value={categoria}
          onChange={(e) => setCategoria(e.target.value as CategoriaGasto)}
        >
          {CATEGORIAS.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </Selector>
        <Campo
          etiqueta="Monto (COP)"
          type="number"
          inputMode="numeric"
          min={0}
          value={monto}
          onChange={(e) => setMonto(e.target.value)}
        />
        <Campo
          etiqueta="Descripción"
          value={descripcion}
          onChange={(e) => setDescripcion(e.target.value)}
        />
        <Boton
          className="w-full"
          disabled={!(Number(monto) > 0) || !descripcion.trim()}
          onClick={() => {
            registrarGasto({
              showId: null,
              fecha: hoyIso(),
              categoria,
              monto: Number(monto),
              descripcion: descripcion.trim(),
            });
            setMonto('');
            setDescripcion('');
            alCerrar();
          }}
        >
          Registrar gasto
        </Boton>
      </div>
    </Hoja>
  );
}
