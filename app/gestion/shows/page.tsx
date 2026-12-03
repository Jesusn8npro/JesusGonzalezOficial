'use client';

import { useState } from 'react';
import { ChevronLeft, ChevronRight, Plus, TriangleAlert } from 'lucide-react';
import { useGestion } from '../../../src/gestion/almacen';
import {
  aFecha,
  fechaCorta,
  hayCruce,
  hoyIso,
  mesDe,
  nombreMes,
  pesos,
  pesosCortos,
  resumenShow,
} from '../../../src/gestion/calculos';
import type { CategoriaGasto, Logistica, Show } from '../../../src/gestion/tipos';
import {
  Explica,
  Boton,
  Campo,
  Etiqueta,
  Hoja,
  Selector,
  Tarjeta,
  Titulo,
  Vacio,
} from '../../../src/gestion/ui';

const CATEGORIAS: CategoriaGasto[] = ['transporte', 'hotel', 'viaticos', 'sonido', 'otro'];

function moverMes(mes: string, delta: number): string {
  const [a, m] = mes.split('-').map(Number);
  const d = new Date(a, m - 1 + delta, 1);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
}

export default function PaginaShows() {
  const g = useGestion();
  const { datos } = g;
  const [mes, setMes] = useState(mesDe(hoyIso()));
  const [nuevo, setNuevo] = useState(false);
  const [abiertoId, setAbiertoId] = useState<string | null>(null);

  const agrupacion = (id: string) => datos.agrupaciones.find((a) => a.id === id);
  const delMes = datos.shows
    .filter((s) => mesDe(s.fecha) === mes)
    .sort((a, b) => a.fecha.localeCompare(b.fecha));
  const abierto = datos.shows.find((s) => s.id === abiertoId) ?? null;

  // Cuadrícula del mes (lunes a domingo).
  const [anio, numMes] = mes.split('-').map(Number);
  const diasEnMes = new Date(anio, numMes, 0).getDate();
  const huecos = (new Date(anio, numMes - 1, 1).getDay() + 6) % 7;
  const celdas: (number | null)[] = [
    ...Array<null>(huecos).fill(null),
    ...Array.from({ length: diasEnMes }, (_, i) => i + 1),
  ];
  const porDia = new Map<number, Show[]>();
  delMes
    .filter((s) => s.estado !== 'cancelado')
    .forEach((s) => {
      const d = aFecha(s.fecha).getDate();
      porDia.set(d, [...(porDia.get(d) ?? []), s]);
    });
  const hoy = hoyIso();

  return (
    <div className="space-y-5">
      <Titulo
        accion={
          <Boton onClick={() => setNuevo(true)}>
            <Plus size={16} /> Nuevo show
          </Boton>
        }
      >
        Calendario de shows
      </Titulo>
      <Explica>
        Todas las fechas de tus artistas. Toca un show para ver cuánto deja, registrar pagos del cliente, quiénes viajan, el hotel, el transporte y los viáticos.
      </Explica>

      <Tarjeta>
        <div className="mb-3 flex items-center justify-between">
          <button
            type="button"
            aria-label="Mes anterior"
            onClick={() => setMes(moverMes(mes, -1))}
            className="flex size-11 items-center justify-center rounded-full hover:bg-white/10"
          >
            <ChevronLeft size={20} />
          </button>
          <p className="font-medium capitalize">{nombreMes(mes)}</p>
          <button
            type="button"
            aria-label="Mes siguiente"
            onClick={() => setMes(moverMes(mes, 1))}
            className="flex size-11 items-center justify-center rounded-full hover:bg-white/10"
          >
            <ChevronRight size={20} />
          </button>
        </div>
        <div className="grid grid-cols-7 gap-1 text-center text-xs text-hueso-tenue">
          {['L', 'M', 'M', 'J', 'V', 'S', 'D'].map((d, i) => (
            <span key={i} className="py-1">
              {d}
            </span>
          ))}
          {celdas.map((dia, i) => {
            if (dia === null) return <span key={i} />;
            const shows = porDia.get(dia) ?? [];
            const esHoy = `${mes}-${String(dia).padStart(2, '0')}` === hoy;
            return (
              <button
                key={i}
                type="button"
                disabled={shows.length === 0}
                onClick={() => setAbiertoId(shows[0].id)}
                className={`flex aspect-square flex-col items-center justify-center rounded-lg text-sm ${esHoy ? 'border border-oro text-oro-claro' : 'text-hueso'} ${shows.length ? 'bg-white/5 font-semibold' : ''}`}
              >
                {dia}
                <span className="mt-0.5 flex h-1.5 gap-0.5">
                  {shows.map((s) => (
                    <span
                      key={s.id}
                      className="size-1.5 rounded-full"
                      style={{ background: agrupacion(s.agrupacionId)?.color }}
                    />
                  ))}
                </span>
              </button>
            );
          })}
        </div>
        <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs text-hueso-tenue">
          {datos.agrupaciones.map((a) => (
            <span key={a.id} className="flex items-center gap-1.5">
              <span className="size-2 rounded-full" style={{ background: a.color }} />
              {a.nombre}
            </span>
          ))}
        </div>
      </Tarjeta>

      {delMes.length === 0 ? (
        <Vacio>No hay shows en {nombreMes(mes)}.</Vacio>
      ) : (
        <div className="space-y-2.5">
          {delMes.map((s) => {
            const r = resumenShow(datos, s);
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => setAbiertoId(s.id)}
                className="block w-full text-left"
              >
                <Tarjeta className="flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <p className="text-xs uppercase tracking-wide text-oro-claro">
                      {fechaCorta(s.fecha)}
                    </p>
                    <p className="truncate font-medium">{agrupacion(s.agrupacionId)?.nombre}</p>
                    <p className="truncate text-sm text-hueso-tenue">
                      {s.ciudad} · {s.contratante}
                    </p>
                  </div>
                  <div className="shrink-0 space-y-1 text-right">
                    <p className="font-semibold tabular-nums">{pesosCortos(s.valor)}</p>
                    <Etiqueta estado={s.estado} />
                    {r.porCobrar > 0 && (
                      <p className="text-xs text-amber-300">falta {pesosCortos(r.porCobrar)}</p>
                    )}
                  </div>
                </Tarjeta>
              </button>
            );
          })}
        </div>
      )}

      <NuevoShow abierta={nuevo} alCerrar={() => setNuevo(false)} />
      <DetalleShow show={abierto} alCerrar={() => setAbiertoId(null)} />
    </div>
  );
}

function NuevoShow({ abierta, alCerrar }: { abierta: boolean; alCerrar: () => void }) {
  const { datos, crearShow } = useGestion();
  const [agrupacionId, setAgrupacionId] = useState(datos.agrupaciones[0]?.id ?? '');
  const [fecha, setFecha] = useState(hoyIso());
  const [ciudad, setCiudad] = useState('');
  const [lugar, setLugar] = useState('');
  const [contratante, setContratante] = useState('');
  const [valor, setValor] = useState('');
  const cruce = hayCruce(datos, agrupacionId, fecha);
  const valido = agrupacionId && fecha && ciudad.trim() && contratante.trim() && Number(valor) > 0;

  return (
    <Hoja titulo="Nuevo show" abierta={abierta} alCerrar={alCerrar}>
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
        <Campo etiqueta="Fecha" type="date" value={fecha} onChange={(e) => setFecha(e.target.value)} />
        {cruce && (
          <p className="flex items-start gap-2 rounded-lg bg-amber-400/10 p-3 text-sm text-amber-300">
            <TriangleAlert size={16} className="mt-0.5 shrink-0" />
            Esta agrupación ya tiene un show ese día. Puedes guardarlo igual.
          </p>
        )}
        <Campo etiqueta="Ciudad" value={ciudad} onChange={(e) => setCiudad(e.target.value)} />
        <Campo etiqueta="Lugar" value={lugar} onChange={(e) => setLugar(e.target.value)} />
        <Campo
          etiqueta="Contratante"
          value={contratante}
          onChange={(e) => setContratante(e.target.value)}
        />
        <Campo
          etiqueta="Valor del show (COP)"
          type="number"
          inputMode="numeric"
          min={0}
          value={valor}
          onChange={(e) => setValor(e.target.value)}
        />
        <Boton
          className="w-full"
          disabled={!valido}
          onClick={() => {
            crearShow({
              agrupacionId,
              fecha,
              ciudad: ciudad.trim(),
              lugar: lugar.trim() || 'Por definir',
              contratante: contratante.trim(),
              valor: Number(valor),
            });
            setCiudad('');
            setLugar('');
            setContratante('');
            setValor('');
            alCerrar();
          }}
        >
          Guardar show
        </Boton>
      </div>
    </Hoja>
  );
}

function DetalleShow({ show, alCerrar }: { show: Show | null; alCerrar: () => void }) {
  const g = useGestion();
  const { datos } = g;
  const [cobro, setCobro] = useState('');
  const [gasto, setGasto] = useState('');
  const [categoria, setCategoria] = useState<CategoriaGasto>('transporte');
  if (!show) return null;

  const r = resumenShow(datos, show);
  const agrupacion = datos.agrupaciones.find((a) => a.id === show.agrupacionId);
  const cobros = datos.cobros.filter((c) => c.showId === show.id);
  const gastos = datos.gastos.filter((x) => x.showId === show.id);
  const parts = datos.participaciones.filter((p) => p.showId === show.id);
  const Fila = ({ a, b, fuerte }: { a: string; b: string; fuerte?: boolean }) => (
    <div className={`flex justify-between gap-3 py-1 text-sm ${fuerte ? 'font-semibold text-hueso' : 'text-hueso-tenue'}`}>
      <span>{a}</span>
      <span className="tabular-nums">{b}</span>
    </div>
  );

  return (
    <Hoja titulo={agrupacion?.nombre ?? 'Show'} abierta alCerrar={alCerrar}>
      <div className="space-y-5">
        <div>
          <div className="flex items-center justify-between">
            <p className="text-sm uppercase tracking-wide text-oro-claro">{fechaCorta(show.fecha)}</p>
            <Etiqueta estado={show.estado} />
          </div>
          <p className="mt-1 text-sm text-hueso-tenue">
            {show.lugar}, {show.ciudad} · {show.contratante}
          </p>
        </div>

        <div className="rounded-lg bg-tinta p-3">
          <p className="mb-1 text-xs uppercase tracking-wide text-hueso-tenue">Liquidación</p>
          <Fila a="Valor del show" b={pesos(show.valor)} />
          <Fila a={`Nómina (${parts.length} integrantes)`} b={`− ${pesos(r.nomina)}`} />
          <Fila a="Gastos" b={`− ${pesos(r.gastos)}`} />
          {r.viaticosPendientes > 0 && (
            <Fila a="Viáticos por entregar" b={`− ${pesos(r.viaticosPendientes)}`} />
          )}
          <div className="mt-1 border-t border-[color:var(--linea)] pt-1">
            <Fila a="Utilidad" b={pesos(r.utilidad)} fuerte />
          </div>
        </div>

        <div>
          <p className="mb-1 text-xs uppercase tracking-wide text-hueso-tenue">Cobros al cliente</p>
          {cobros.map((c) => (
            <Fila key={c.id} a={`${fechaCorta(c.fecha)} · ${c.nota}`} b={pesos(c.monto)} />
          ))}
          <Fila a="Falta por cobrar" b={pesos(r.porCobrar)} fuerte />
          {r.porCobrar > 0 && show.estado !== 'cancelado' && (
            <div className="mt-2 flex items-end gap-2">
              <div className="flex-1">
                <Campo
                  etiqueta="Registrar pago recibido"
                  type="number"
                  inputMode="numeric"
                  min={0}
                  placeholder={String(r.porCobrar)}
                  value={cobro}
                  onChange={(e) => setCobro(e.target.value)}
                />
              </div>
              <Boton
                disabled={!(Number(cobro) > 0)}
                onClick={() => {
                  g.registrarCobro({
                    showId: show.id,
                    fecha: hoyIso(),
                    monto: Number(cobro),
                    nota: cobros.length ? 'Abono' : 'Anticipo',
                  });
                  setCobro('');
                }}
              >
                Sumar
              </Boton>
            </div>
          )}
        </div>

        <div>
          <p className="mb-1 text-xs uppercase tracking-wide text-hueso-tenue">
            Integrantes que van ({parts.length})
          </p>
          <div className="divide-y divide-[color:var(--linea)]">
            {parts.map((p) => {
              const m = datos.musicos.find((x) => x.id === p.musicoId);
              return (
                <div key={p.id} className="flex items-center justify-between gap-3 py-2 text-sm">
                  <span className="min-w-0">
                    <span className="block truncate text-hueso">{m?.nombre ?? '—'}</span>
                    <span className="block truncate text-xs text-hueso-tenue">
                      {m?.rol} · CC {m?.cedula}
                    </span>
                  </span>
                  <span className="shrink-0 text-right tabular-nums">
                    <span className="block text-hueso">{pesos(p.valor)}</span>
                    {p.viatico > 0 && (
                      <span className={`block text-xs ${p.viaticoPagado ? 'text-emerald-400' : 'text-amber-300'}`}>
                        viático {pesos(p.viatico)} {p.viaticoPagado ? '· entregado' : '· se debe'}
                      </span>
                    )}
                  </span>
                </div>
              );
            })}
          </div>
          {r.viaticosPendientes > 0 && (
            <Boton variante="secundario" className="mt-2" onClick={() => g.pagarViaticos(show.id)}>
              Entregar viáticos ({pesos(r.viaticosPendientes)})
            </Boton>
          )}
        </div>

        <FormLogistica
          key={show.id}
          show={show}
          viaticoActual={parts.find((p) => !p.viaticoPagado)?.viatico ?? parts[0]?.viatico ?? 0}
        />

        <div>
          <p className="mb-1 text-xs uppercase tracking-wide text-hueso-tenue">Gastos del show</p>
          {gastos.length === 0 && <p className="text-sm text-hueso-tenue">Sin gastos registrados.</p>}
          {gastos.map((x) => (
            <Fila key={x.id} a={`${x.categoria} · ${x.descripcion}`} b={pesos(x.monto)} />
          ))}
          <div className="mt-2 grid grid-cols-[1fr_1fr_auto] items-end gap-2">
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
              etiqueta="Monto"
              type="number"
              inputMode="numeric"
              min={0}
              value={gasto}
              onChange={(e) => setGasto(e.target.value)}
            />
            <Boton
              variante="secundario"
              disabled={!(Number(gasto) > 0)}
              onClick={() => {
                g.registrarGasto({
                  showId: show.id,
                  fecha: hoyIso(),
                  categoria,
                  monto: Number(gasto),
                  descripcion: 'Registrado desde el show',
                });
                setGasto('');
              }}
            >
              Sumar
            </Boton>
          </div>
        </div>

        <div className="flex flex-wrap gap-2 border-t border-[color:var(--linea)] pt-4">
          {show.estado === 'confirmado' && (
            <>
              <Boton onClick={() => g.cambiarEstadoShow(show.id, 'realizado')}>
                Marcar como realizado
              </Boton>
              <Boton variante="peligro" onClick={() => g.cambiarEstadoShow(show.id, 'cancelado')}>
                Cancelar show
              </Boton>
            </>
          )}
          {show.estado !== 'confirmado' && (
            <Boton variante="secundario" onClick={() => g.cambiarEstadoShow(show.id, 'confirmado')}>
              Volver a confirmado
            </Boton>
          )}
        </div>
        {show.estado === 'confirmado' && (
          <p className="text-xs text-hueso-tenue">
            Al marcarlo como realizado, lo de cada músico pasa a la nómina por pagar.
          </p>
        )}
      </div>
    </Hoja>
  );
}

function FormLogistica({ show, viaticoActual }: { show: Show; viaticoActual: number }) {
  const { guardarLogistica } = useGestion();
  const [l, setL] = useState<Logistica>(show.logistica);
  const [viatico, setViatico] = useState(String(viaticoActual || ''));
  const [guardado, setGuardado] = useState(false);
  const cambiar = (campo: keyof Logistica, valor: string | number) => {
    setL((x) => ({ ...x, [campo]: valor }));
    setGuardado(false);
  };

  return (
    <div>
      <p className="mb-2 text-xs uppercase tracking-wide text-hueso-tenue">Logística del evento</p>
      <div className="space-y-3">
        <Campo
          etiqueta="Transporte (bus, van, avión…)"
          value={l.transporte}
          onChange={(e) => cambiar('transporte', e.target.value)}
        />
        <div className="grid grid-cols-2 gap-3">
          <Campo
            etiqueta="Hora de salida"
            type="time"
            value={l.horaSalida}
            onChange={(e) => cambiar('horaSalida', e.target.value)}
          />
          <Campo
            etiqueta="Horas de viaje"
            type="number"
            inputMode="decimal"
            min={0}
            value={l.horasViaje || ''}
            onChange={(e) => cambiar('horasViaje', Number(e.target.value))}
          />
        </div>
        <Campo etiqueta="Hotel" value={l.hotel} onChange={(e) => cambiar('hotel', e.target.value)} />
        <Campo
          etiqueta="Vestuario"
          value={l.vestuario}
          onChange={(e) => cambiar('vestuario', e.target.value)}
        />
        <Campo
          etiqueta="Viático por persona (COP)"
          type="number"
          inputMode="numeric"
          min={0}
          value={viatico}
          onChange={(e) => {
            setViatico(e.target.value);
            setGuardado(false);
          }}
        />
        <label className="block text-sm text-hueso-tenue">
          Observaciones del evento
          <textarea
            rows={3}
            value={l.observaciones}
            onChange={(e) => cambiar('observaciones', e.target.value)}
            className="mt-1 w-full rounded-lg border border-[color:var(--linea-fuerte)] bg-tinta px-3 py-2 text-base text-hueso outline-none focus:border-oro"
          />
        </label>
        <Boton
          variante="secundario"
          onClick={() => {
            guardarLogistica(show.id, l, Number(viatico) || 0);
            setGuardado(true);
          }}
        >
          {guardado ? 'Logística guardada' : 'Guardar logística'}
        </Boton>
      </div>
    </div>
  );
}
