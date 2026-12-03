'use client';

import { useState } from 'react';
import { HandCoins } from 'lucide-react';
import { useGestion } from '../../../src/gestion/almacen';
import { cuentaMusico, fechaCorta, hoyIso, pesos, pesosCortos } from '../../../src/gestion/calculos';
import type { Musico } from '../../../src/gestion/tipos';
import {
  Explica,
  Boton,
  Campo,
  Cifra,
  Hoja,
  Selector,
  Tarjeta,
  Titulo,
  Vacio,
} from '../../../src/gestion/ui';

export default function PaginaNomina() {
  const g = useGestion();
  const { datos } = g;
  const [agrupacionId, setAgrupacionId] = useState('todas');
  const [adelanto, setAdelanto] = useState(false);
  const [detalle, setDetalle] = useState<Musico | null>(null);

  const musicos = datos.musicos.filter(
    (m) => agrupacionId === 'todas' || m.agrupacionId === agrupacionId,
  );
  const cuentas = musicos.map((m) => ({ musico: m, cuenta: cuentaMusico(datos, m) }));
  const totalNeto = cuentas.reduce((t, c) => t + Math.max(c.cuenta.neto, 0), 0);
  const totalAdelantos = cuentas.reduce((t, c) => t + c.cuenta.descuento, 0);
  const nombreAgr = (id: string) => datos.agrupaciones.find((a) => a.id === id)?.nombre ?? '';
  const pagos = [...datos.nominas].sort((a, b) => b.fecha.localeCompare(a.fecha)).slice(0, 8);
  const nombreMusico = (id: string) => datos.musicos.find((m) => m.id === id)?.nombre ?? '—';

  return (
    <div className="space-y-5">
      <Titulo
        accion={
          <Boton variante="secundario" onClick={() => setAdelanto(true)}>
            <HandCoins size={16} /> Dar adelanto
          </Boton>
        }
      >
        Nómina y adelantos
      </Titulo>
      <Explica>
        Lo que le debes a cada integrante por los shows ya hechos, con los adelantos descontados. Toca «Pagar» para dejar el pago registrado.
      </Explica>

      <div className="grid grid-cols-2 gap-3">
        <Cifra etiqueta="Total por pagar" valor={pesosCortos(totalNeto)} tono="alerta" />
        <Cifra etiqueta="Adelantos por descontar" valor={pesosCortos(totalAdelantos)} />
      </div>

      <Selector
        etiqueta="Agrupación"
        value={agrupacionId}
        onChange={(e) => setAgrupacionId(e.target.value)}
      >
        <option value="todas">Todas</option>
        {datos.agrupaciones.map((a) => (
          <option key={a.id} value={a.id}>
            {a.nombre}
          </option>
        ))}
      </Selector>

      <div className="space-y-2.5">
        {cuentas.map(({ musico, cuenta }) => (
          <Tarjeta key={musico.id}>
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <p className="truncate font-medium">{musico.nombre}</p>
                <p className="truncate text-sm text-hueso-tenue">
                  {musico.rol} · {nombreAgr(musico.agrupacionId)} · CC {musico.cedula}
                </p>
              </div>
              <div className="shrink-0 text-right">
                <p
                  className={`font-semibold tabular-nums ${cuenta.neto < 0 ? 'text-rose-300' : ''}`}
                >
                  {pesos(cuenta.neto)}
                </p>
                <p className="text-xs text-hueso-tenue">
                  {cuenta.neto < 0 ? 'queda debiendo' : 'a pagar'}
                </p>
              </div>
            </div>
            <p className="mt-2 text-sm text-hueso-tenue">
              {cuenta.pendientes.length} {cuenta.pendientes.length === 1 ? 'show' : 'shows'} ({pesos(cuenta.bruto)})
              {cuenta.descuento > 0 && ` − adelantos (${pesos(cuenta.descuento)})`}
              {cuenta.viaticos > 0 && ` · viáticos por entregar ${pesos(cuenta.viaticos)}`}
            </p>
            <div className="mt-3 flex gap-2">
              <Boton
                disabled={cuenta.neto <= 0}
                onClick={() => {
                  if (window.confirm(`¿Registrar pago de ${pesos(cuenta.neto)} a ${musico.nombre}?`))
                    g.pagarNomina(musico.id);
                }}
              >
                Pagar
              </Boton>
              <Boton variante="secundario" onClick={() => setDetalle(musico)}>
                Ver detalle
              </Boton>
            </div>
          </Tarjeta>
        ))}
      </div>

      <section>
        <Titulo>Últimos pagos</Titulo>
        {pagos.length === 0 ? (
          <Vacio>Todavía no se ha pagado ninguna nómina.</Vacio>
        ) : (
          <Tarjeta className="divide-y divide-[color:var(--linea)] py-1">
            {pagos.map((n) => (
              <div key={n.id} className="flex justify-between gap-3 py-2.5 text-sm">
                <span className="min-w-0 truncate">
                  {nombreMusico(n.musicoId)}
                  <span className="text-hueso-tenue"> · {fechaCorta(n.fecha)}</span>
                </span>
                <span className="shrink-0 font-medium tabular-nums">{pesos(n.neto)}</span>
              </div>
            ))}
          </Tarjeta>
        )}
      </section>

      <NuevoAdelanto abierta={adelanto} alCerrar={() => setAdelanto(false)} />
      <DetalleMusico musico={detalle} alCerrar={() => setDetalle(null)} />
    </div>
  );
}

function NuevoAdelanto({ abierta, alCerrar }: { abierta: boolean; alCerrar: () => void }) {
  const { datos, registrarAdelanto } = useGestion();
  const [musicoId, setMusicoId] = useState(datos.musicos[0]?.id ?? '');
  const [monto, setMonto] = useState('');
  const [nota, setNota] = useState('');

  return (
    <Hoja titulo="Dar adelanto" abierta={abierta} alCerrar={alCerrar}>
      <div className="space-y-3">
        <Selector etiqueta="Músico" value={musicoId} onChange={(e) => setMusicoId(e.target.value)}>
          {datos.agrupaciones.map((a) => (
            <optgroup key={a.id} label={a.nombre}>
              {datos.musicos
                .filter((m) => m.agrupacionId === a.id)
                .map((m) => (
                  <option key={m.id} value={m.id}>
                    {m.nombre} ({m.rol})
                  </option>
                ))}
            </optgroup>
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
        <Campo etiqueta="Motivo" value={nota} onChange={(e) => setNota(e.target.value)} />
        <p className="text-xs text-hueso-tenue">
          Se descuenta automáticamente en el próximo pago de nómina de este músico.
        </p>
        <Boton
          className="w-full"
          disabled={!musicoId || !(Number(monto) > 0)}
          onClick={() => {
            registrarAdelanto({
              musicoId,
              fecha: hoyIso(),
              monto: Number(monto),
              nota: nota.trim() || 'Adelanto',
            });
            setMonto('');
            setNota('');
            alCerrar();
          }}
        >
          Registrar adelanto
        </Boton>
      </div>
    </Hoja>
  );
}

function DetalleMusico({ musico, alCerrar }: { musico: Musico | null; alCerrar: () => void }) {
  const { datos } = useGestion();
  if (!musico) return null;
  const cuenta = cuentaMusico(datos, musico);
  const show = (id: string) => datos.shows.find((s) => s.id === id);

  return (
    <Hoja titulo={musico.nombre} abierta alCerrar={alCerrar}>
      <div className="space-y-4 text-sm">
        <p className="text-hueso-tenue">
          {musico.rol} · tarifa por show {pesos(musico.tarifaShow)}
        </p>
        <div>
          <p className="mb-1 text-xs uppercase tracking-wide text-hueso-tenue">Shows por pagar</p>
          {cuenta.pendientes.length === 0 && <p className="text-hueso-tenue">Ninguno.</p>}
          {cuenta.pendientes.map((p) => {
            const s = show(p.showId);
            return (
              <div key={p.id} className="flex justify-between gap-3 py-1">
                <span>{s ? `${fechaCorta(s.fecha)} · ${s.ciudad}` : 'Show'}</span>
                <span className="tabular-nums">{pesos(p.valor)}</span>
              </div>
            );
          })}
        </div>
        <div>
          <p className="mb-1 text-xs uppercase tracking-wide text-hueso-tenue">
            Adelantos por descontar
          </p>
          {cuenta.adelantos.length === 0 && <p className="text-hueso-tenue">Ninguno.</p>}
          {cuenta.adelantos.map((a) => (
            <div key={a.id} className="flex justify-between gap-3 py-1">
              <span>
                {fechaCorta(a.fecha)} · {a.nota}
              </span>
              <span className="tabular-nums">− {pesos(a.monto)}</span>
            </div>
          ))}
        </div>
        <div className="flex justify-between border-t border-[color:var(--linea)] pt-3 text-base font-semibold">
          <span>Neto a pagar</span>
          <span className="tabular-nums">{pesos(cuenta.neto)}</span>
        </div>
      </div>
    </Hoja>
  );
}
