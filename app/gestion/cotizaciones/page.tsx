'use client';

import { useState } from 'react';
import { Plus } from 'lucide-react';
import { useGestion } from '../../../src/gestion/almacen';
import { fechaCorta, hoyIso, pesos, pesosCortos } from '../../../src/gestion/calculos';
import type { EstadoCotizacion } from '../../../src/gestion/tipos';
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
