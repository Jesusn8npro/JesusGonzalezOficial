'use client';

import { useState } from 'react';
import { Plus } from 'lucide-react';
import { useGestion } from '../../../src/gestion/almacen';
import { cuentaMusico, pesos } from '../../../src/gestion/calculos';
import { Explica, Boton, Campo, Hoja, Selector, Tarjeta, Titulo, Vacio } from '../../../src/gestion/ui';

export default function PaginaEquipo() {
  const g = useGestion();
  const { datos } = g;
  const [nuevaAgr, setNuevaAgr] = useState(false);
  const [nuevoMus, setNuevoMus] = useState(false);
  const [nombreAgr, setNombreAgr] = useState('');
  const [agrupacionId, setAgrupacionId] = useState(datos.agrupaciones[0]?.id ?? '');
  const [nombre, setNombre] = useState('');
  const [rol, setRol] = useState('');
  const [tarifa, setTarifa] = useState('');
  const [cedula, setCedula] = useState('');
  const [telefono, setTelefono] = useState('');

  return (
    <div className="space-y-5">
      <Titulo
        accion={
          <Boton variante="secundario" onClick={() => setNuevaAgr(true)}>
            <Plus size={16} /> Agrupación
          </Boton>
        }
      >
        Agrupaciones e integrantes
      </Titulo>
      <Explica>
        Tus artistas y sus integrantes, con cédula, teléfono, cargo y tarifa. Aquí ves cuánto se le debe a cada persona.
      </Explica>

      {datos.agrupaciones.map((a) => {
        const musicos = datos.musicos.filter((m) => m.agrupacionId === a.id);
        const costo = musicos.reduce((t, m) => t + m.tarifaShow, 0);
        return (
          <Tarjeta key={a.id}>
            <div className="flex items-center justify-between gap-3">
              <p className="flex min-w-0 items-center gap-2 font-display text-lg font-semibold">
                <span className="size-3 shrink-0 rounded-full" style={{ background: a.color }} />
                <span className="truncate">{a.nombre}</span>
              </p>
              <p className="shrink-0 text-right text-xs text-hueso-tenue">
                Nómina por show
                <span className="block text-sm font-semibold tabular-nums text-hueso">
                  {pesos(costo)}
                </span>
              </p>
            </div>
            {musicos.length === 0 ? (
              <p className="mt-3 text-sm text-hueso-tenue">Sin músicos todavía.</p>
            ) : (
              <ul className="mt-3 divide-y divide-[color:var(--linea)]">
                {musicos.map((m) => (
                  <li key={m.id} className="flex justify-between gap-3 py-2.5 text-sm">
                    <span className="min-w-0">
                      <span className="block truncate">
                        {m.nombre} <span className="text-hueso-tenue">· {m.rol}</span>
                      </span>
                      <span className="block truncate text-xs text-hueso-tenue">
                        CC {m.cedula || 'sin registrar'}
                        {m.telefono && ` · ${m.telefono}`}
                      </span>
                    </span>
                    <span className="shrink-0 text-right tabular-nums">
                      <span className="block">{pesos(m.tarifaShow)}</span>
                      {(() => {
                        const c = cuentaMusico(datos, m);
                        const debe = Math.max(c.neto, 0) + c.viaticos;
                        return debe > 0 ? (
                          <span className="block text-xs text-amber-300">se le debe {pesos(debe)}</span>
                        ) : null;
                      })()}
                    </span>
                  </li>
                ))}
              </ul>
            )}
            <Boton
              variante="secundario"
              className="mt-3"
              onClick={() => {
                setAgrupacionId(a.id);
                setNuevoMus(true);
              }}
            >
              <Plus size={16} /> Integrante
            </Boton>
          </Tarjeta>
        );
      })}
      {datos.agrupaciones.length === 0 && <Vacio>Crea tu primera agrupación.</Vacio>}

      <Hoja titulo="Nueva agrupación" abierta={nuevaAgr} alCerrar={() => setNuevaAgr(false)}>
        <div className="space-y-3">
          <Campo etiqueta="Nombre" value={nombreAgr} onChange={(e) => setNombreAgr(e.target.value)} />
          <Boton
            className="w-full"
            disabled={!nombreAgr.trim()}
            onClick={() => {
              g.crearAgrupacion(nombreAgr.trim());
              setNombreAgr('');
              setNuevaAgr(false);
            }}
          >
            Crear agrupación
          </Boton>
        </div>
      </Hoja>

      <Hoja titulo="Nuevo integrante" abierta={nuevoMus} alCerrar={() => setNuevoMus(false)}>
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
          <Campo etiqueta="Nombre" value={nombre} onChange={(e) => setNombre(e.target.value)} />
          <Campo
            etiqueta="Instrumento o cargo (acordeón, caja, asistente…)"
            value={rol}
            onChange={(e) => setRol(e.target.value)}
          />
          <Campo
            etiqueta="Cédula"
            inputMode="numeric"
            value={cedula}
            onChange={(e) => setCedula(e.target.value)}
          />
          <Campo
            etiqueta="Teléfono"
            type="tel"
            value={telefono}
            onChange={(e) => setTelefono(e.target.value)}
          />
          <Campo
            etiqueta="Tarifa por show (COP)"
            type="number"
            inputMode="numeric"
            min={0}
            value={tarifa}
            onChange={(e) => setTarifa(e.target.value)}
          />
          <p className="text-xs text-hueso-tenue">
            La tarifa se aplica a los shows que se creen de ahora en adelante.
          </p>
          <Boton
            className="w-full"
            disabled={!agrupacionId || !nombre.trim() || !rol.trim() || !(Number(tarifa) > 0)}
            onClick={() => {
              g.crearMusico({
                agrupacionId,
                nombre: nombre.trim(),
                rol: rol.trim(),
                cedula: cedula.trim(),
                telefono: telefono.trim(),
                tarifaShow: Number(tarifa),
              });
              setCedula('');
              setTelefono('');
              setNombre('');
              setRol('');
              setTarifa('');
              setNuevoMus(false);
            }}
          >
            Agregar integrante
          </Boton>
        </div>
      </Hoja>
    </div>
  );
}
