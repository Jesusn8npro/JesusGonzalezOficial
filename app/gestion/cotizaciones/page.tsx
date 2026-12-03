'use client';

import { useState } from 'react';
import { Plus } from 'lucide-react';
import { useGestion } from '../../../src/gestion/almacen';
import { fechaCorta, hoyIso, pesos, pesosCortos } from '../../../src/gestion/calculos';
import type { Cotizacion, EstadoCotizacion } from '../../../src/gestion/tipos';
import {
  Explica,
  Boton,
  Campo,
  Cifra,
  Etiqueta,
  Hoja,
  Selector,
  Tarjeta,
  Titulo,
  Vacio,
} from '../../../src/gestion/ui';

const FILTROS: { clave: EstadoCotizacion | 'todas'; texto: string }[] = [
  { clave: 'todas', texto: 'Todas' },
  { clave: 'pendiente', texto: 'Pendientes' },
  { clave: 'analizando', texto: 'Analizando' },
  { clave: 'aprobada', texto: 'Aprobadas' },
  { clave: 'rechazada', texto: 'Rechazadas' },
];

export default function PaginaCotizaciones() {
  const g = useGestion();
  const { datos } = g;
  const [filtro, setFiltro] = useState<EstadoCotizacion | 'todas'>('todas');
  const [nueva, setNueva] = useState(false);
  const [abiertaId, setAbiertaId] = useState<string | null>(null);
  const abierta = datos.cotizaciones.find((c) => c.id === abiertaId) ?? null;

  const nombre = (id: string) => datos.agrupaciones.find((a) => a.id === id)?.nombre ?? '—';
  const lista = datos.cotizaciones
    .filter((c) => filtro === 'todas' || c.estado === filtro)
    .sort((a, b) => b.creada.localeCompare(a.creada));
  const abiertas = datos.cotizaciones.filter(
    (c) => c.estado === 'pendiente' || c.estado === 'analizando',
  );
  const enJuego = abiertas.reduce((t, c) => t + c.valor, 0);

  return (
    <div className="space-y-5">
      <Titulo
        accion={
          <Boton onClick={() => setNueva(true)}>
            <Plus size={16} /> Nueva
          </Boton>
        }
      >
        Cotizaciones
      </Titulo>
      <Explica>
        Aquí llegan las solicitudes de tu sitio web y las que creas tú. Ponles valor, hazles seguimiento y, al aprobarlas, se convierten solas en show.
      </Explica>

      <div className="grid grid-cols-2 gap-3">
        <Cifra etiqueta="Esperando respuesta" valor={String(abiertas.length)} tono="alerta" />
        <Cifra etiqueta="Plata en juego" valor={pesosCortos(enJuego)} />
      </div>

      <div className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1">
        {FILTROS.map((f) => (
          <button
            key={f.clave}
            type="button"
            onClick={() => setFiltro(f.clave)}
            className={`min-h-10 shrink-0 rounded-full px-4 text-sm ${filtro === f.clave ? 'bg-oro font-semibold text-tinta' : 'border border-[color:var(--linea-fuerte)] text-hueso-tenue'}`}
          >
            {f.texto}
          </button>
        ))}
      </div>

      {lista.length === 0 ? (
        <Vacio>No hay cotizaciones en este estado.</Vacio>
      ) : (
        <div className="space-y-2.5">
          {lista.map((c) => (
            <Tarjeta key={c.id}>
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <p className="truncate font-medium">{c.cliente}</p>
                  <p className="text-sm text-hueso-tenue">
                    {nombre(c.agrupacionId)} · {c.ciudad}
                  </p>
                  <p className="text-sm text-hueso-tenue">Evento: {fechaCorta(c.fechaEvento)}</p>
                </div>
                <div className="shrink-0 text-right">
                  <p className="font-semibold tabular-nums">
                    {c.valor > 0 ? pesos(c.valor) : 'Por cotizar'}
                  </p>
                  <Etiqueta estado={c.estado} />
                </div>
              </div>
              {c.notas && <p className="mt-2 text-sm text-hueso-tenue">“{c.notas}”</p>}
              <div className="mt-3 flex items-center justify-between gap-3">
                <span className="text-sm text-hueso-tenue">
                  {c.pendientes.filter((x) => !x.hecho).length === 0
                    ? 'Sin pendientes'
                    : `${c.pendientes.filter((x) => !x.hecho).length} pendientes por resolver`}
                </span>
                <Boton variante="secundario" onClick={() => setAbiertaId(c.id)}>
                  Ver detalle
                </Boton>
              </div>
              {(c.estado === 'pendiente' || c.estado === 'analizando') && (
                <div className="mt-3 flex flex-wrap gap-2">
                  {c.valor > 0 ? (
                    <Boton onClick={() => g.aprobarCotizacion(c.id)}>Aprobar → show</Boton>
                  ) : (
                    <PonerValor alGuardar={(v) => g.fijarValorCotizacion(c.id, v)} />
                  )}
                  {c.estado === 'pendiente' && (
                    <Boton
                      variante="secundario"
                      onClick={() => g.cambiarEstadoCotizacion(c.id, 'analizando')}
                    >
                      En análisis
                    </Boton>
                  )}
                  <Boton
                    variante="peligro"
                    onClick={() => g.cambiarEstadoCotizacion(c.id, 'rechazada')}
                  >
                    Rechazada
                  </Boton>
                </div>
              )}
            </Tarjeta>
          ))}
        </div>
      )}

      <NuevaCotizacion abierta={nueva} alCerrar={() => setNueva(false)} />
      <DetalleCotizacion
        key={abierta?.id}
        cotizacion={abierta}
        artista={abierta ? nombre(abierta.agrupacionId) : ''}
        alCerrar={() => setAbiertaId(null)}
      />
    </div>
  );
}

function NuevaCotizacion({ abierta, alCerrar }: { abierta: boolean; alCerrar: () => void }) {
  const { datos, crearCotizacion } = useGestion();
  const [agrupacionId, setAgrupacionId] = useState(datos.agrupaciones[0]?.id ?? '');
  const [cliente, setCliente] = useState('');
  const [ciudad, setCiudad] = useState('');
  const [fechaEvento, setFechaEvento] = useState(hoyIso());
  const [valor, setValor] = useState('');
  const [notas, setNotas] = useState('');

  // Referencia para cotizar: lo que cuesta la nómina de esa agrupación por show.
  const costoNomina = datos.musicos
    .filter((m) => m.agrupacionId === agrupacionId)
    .reduce((t, m) => t + m.tarifaShow, 0);
  const valido = agrupacionId && cliente.trim() && ciudad.trim() && Number(valor) > 0;

  return (
    <Hoja titulo="Nueva cotización" abierta={abierta} alCerrar={alCerrar}>
      <div className="space-y-3">
        <Selector
          etiqueta="Agrupación"
          value={agrupacionId}
          onChange={(e) => setAgrupacionId(e.target.value)}
        >
          {datos.agrupaciones.map((a) => (
            <option key={a.id} value={a.id}>
              {a.nombre}
            </option>
          ))}
        </Selector>
        <Campo etiqueta="Cliente" value={cliente} onChange={(e) => setCliente(e.target.value)} />
        <Campo etiqueta="Ciudad" value={ciudad} onChange={(e) => setCiudad(e.target.value)} />
        <Campo
          etiqueta="Fecha del evento"
          type="date"
          value={fechaEvento}
          onChange={(e) => setFechaEvento(e.target.value)}
        />
        <Campo
          etiqueta="Valor cotizado (COP)"
          type="number"
          inputMode="numeric"
          min={0}
          value={valor}
          onChange={(e) => setValor(e.target.value)}
        />
        <p className="text-xs text-hueso-tenue">
          La nómina de esta agrupación cuesta {pesos(costoNomina)} por show, sin gastos de viaje.
        </p>
        <Campo etiqueta="Notas" value={notas} onChange={(e) => setNotas(e.target.value)} />
        <Boton
          className="w-full"
          disabled={!valido}
          onClick={() => {
            crearCotizacion({
              agrupacionId,
              cliente: cliente.trim(),
              ciudad: ciudad.trim(),
              fechaEvento,
              valor: Number(valor),
              notas: notas.trim(),
            });
            setCliente('');
            setCiudad('');
            setValor('');
            setNotas('');
            alCerrar();
          }}
        >
          Guardar cotización
        </Boton>
      </div>
    </Hoja>
  );
}

/** Para solicitudes que llegan del sitio público sin valor. */
function PonerValor({ alGuardar }: { alGuardar: (valor: number) => void }) {
  const [valor, setValor] = useState('');
  return (
    <div className="flex w-full items-end gap-2">
      <div className="flex-1">
        <Campo
          etiqueta="Valor que le vas a cotizar (COP)"
          type="number"
          inputMode="numeric"
          min={0}
          value={valor}
          onChange={(e) => setValor(e.target.value)}
        />
      </div>
      <Boton disabled={!(Number(valor) > 0)} onClick={() => alGuardar(Number(valor))}>
        Guardar
      </Boton>
    </div>
  );
}

/** Todo lo de una cotización en un solo lugar: evento, contacto, tareas y decisión. */
function DetalleCotizacion({
  cotizacion: c,
  artista,
  alCerrar,
}: {
  cotizacion: Cotizacion | null;
  artista: string;
  alCerrar: () => void;
}) {
  const g = useGestion();
  const [descripcion, setDescripcion] = useState(c?.descripcion ?? '');
  const [notas, setNotas] = useState(c?.notas ?? '');
  const [valor, setValor] = useState(c && c.valor > 0 ? String(c.valor) : '');
  const [tarea, setTarea] = useState('');
  const [guardado, setGuardado] = useState(false);
  if (!c) return null;

  const hechas = c.pendientes.filter((p) => p.hecho).length;
  const abierta = c.estado === 'pendiente' || c.estado === 'analizando';
  const Dato = ({ a, b }: { a: string; b: string }) => (
    <div>
      <dt className="text-xs uppercase tracking-wide text-hueso-tenue">{a}</dt>
      <dd className="mt-0.5 text-sm text-hueso">{b || '—'}</dd>
    </div>
  );
  const claseArea =
    'mt-1 w-full rounded-lg border border-[color:var(--linea-fuerte)] bg-tinta px-3 py-2 text-base text-hueso outline-none focus:border-oro';

  return (
    <Hoja titulo={c.cliente} abierta alCerrar={alCerrar}>
      <div className="space-y-5">
        <div className="flex items-center justify-between gap-3">
          <p className="font-display text-2xl font-semibold tabular-nums">
            {c.valor > 0 ? pesos(c.valor) : 'Por cotizar'}
          </p>
          <Etiqueta estado={c.estado} />
        </div>

        <dl className="grid grid-cols-2 gap-x-4 gap-y-3 rounded-lg bg-tinta p-3.5">
          <Dato a="Artista" b={artista} />
          <Dato a="Fecha del evento" b={fechaCorta(c.fechaEvento)} />
          <Dato a="Ciudad" b={c.ciudad} />
          <Dato a="Tipo de evento" b={c.tipoEvento ?? ''} />
          <Dato a="Contacto" b={c.contacto ?? ''} />
          <Dato a="Recibida" b={fechaCorta(c.creada)} />
        </dl>

        <label className="block text-sm text-hueso-tenue">
          Descripción del evento
          <textarea
            rows={4}
            value={descripcion}
            onChange={(e) => {
              setDescripcion(e.target.value);
              setGuardado(false);
            }}
            placeholder="Cuántas personas, duración del show, qué pide el cliente…"
            className={claseArea}
          />
        </label>

        <div>
          <div className="flex items-center justify-between">
            <p className="text-xs uppercase tracking-wide text-hueso-tenue">Pendientes</p>
            <p className="text-xs text-hueso-tenue">
              {hechas} de {c.pendientes.length} listos
            </p>
          </div>
          <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-white/10">
            <div
              className="h-full rounded-full bg-oro transition-[width] duration-300"
              style={{ width: `${c.pendientes.length ? (hechas / c.pendientes.length) * 100 : 0}%` }}
            />
          </div>
          <ul className="mt-2 divide-y divide-[color:var(--linea)]">
            {c.pendientes.map((p) => (
              <li key={p.id}>
                <label className="flex min-h-11 cursor-pointer items-center gap-3 py-1.5 text-sm">
                  <input
                    type="checkbox"
                    checked={p.hecho}
                    onChange={() => g.alternarPendiente(c.id, p.id)}
                    className="size-5 shrink-0 accent-[#d4af37]"
                  />
                  <span className={p.hecho ? 'text-hueso-tenue line-through' : 'text-hueso'}>
                    {p.texto}
                  </span>
                </label>
              </li>
            ))}
          </ul>
          <div className="mt-2 flex items-end gap-2">
            <div className="flex-1">
              <Campo
                etiqueta="Agregar pendiente"
                value={tarea}
                onChange={(e) => setTarea(e.target.value)}
              />
            </div>
            <Boton
              variante="secundario"
              disabled={!tarea.trim()}
              onClick={() => {
                g.agregarPendiente(c.id, tarea.trim());
                setTarea('');
              }}
            >
              Agregar
            </Boton>
          </div>
        </div>

        <Campo
          etiqueta="Valor cotizado (COP)"
          type="number"
          inputMode="numeric"
          min={0}
          value={valor}
          onChange={(e) => {
            setValor(e.target.value);
            setGuardado(false);
          }}
        />
        <label className="block text-sm text-hueso-tenue">
          Notas internas
          <textarea
            rows={2}
            value={notas}
            onChange={(e) => {
              setNotas(e.target.value);
              setGuardado(false);
            }}
            className={claseArea}
          />
        </label>
        <Boton
          variante="secundario"
          className="w-full"
          onClick={() => {
            g.actualizarCotizacion(c.id, {
              descripcion: descripcion.trim(),
              notas: notas.trim(),
              valor: Number(valor) || 0,
            });
            setGuardado(true);
          }}
        >
          {guardado ? 'Cambios guardados' : 'Guardar cambios'}
        </Boton>

        {abierta && (
          <div className="flex flex-wrap gap-2 border-t border-[color:var(--linea)] pt-4">
            <Boton
              disabled={!(c.valor > 0)}
              onClick={() => {
                g.aprobarCotizacion(c.id);
                alCerrar();
              }}
            >
              Aprobar → show
            </Boton>
            {c.estado === 'pendiente' && (
              <Boton variante="secundario" onClick={() => g.cambiarEstadoCotizacion(c.id, 'analizando')}>
                En análisis
              </Boton>
            )}
            <Boton variante="peligro" onClick={() => g.cambiarEstadoCotizacion(c.id, 'rechazada')}>
              Rechazada
            </Boton>
          </div>
        )}
        {abierta && !(c.valor > 0) && (
          <p className="text-xs text-hueso-tenue">
            Para aprobarla, primero ponle un valor y guarda los cambios.
          </p>
        )}
      </div>
    </Hoja>
  );
}
