'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, CheckCircle2, Music2, PlayCircle, Users } from 'lucide-react';
import { useGestion } from '../../../src/gestion/almacen';
import { hoyIso } from '../../../src/gestion/calculos';
import type { Agrupacion } from '../../../src/gestion/tipos';
import { Boton, Campo, Hoja, Selector } from '../../../src/gestion/ui';

// Muestra del sitio público de AFO: catálogo de artistas y solicitud de
// cotización. Lo que un cliente envía aquí aparece en Cotizaciones de la
// app como «pendiente», a nombre de la agrupación que pidió.

const TIPOS = ['Boda', 'Evento corporativo', 'Fiestas patronales', 'Concierto o feria', 'Fiesta privada'];

export default function CatalogoArtistas() {
  const { datos } = useGestion();
  const [elegida, setElegida] = useState<Agrupacion | null>(null);

  return (
    <div className="mx-auto max-w-5xl px-4 pb-20">
      <p className="border-b border-[color:var(--linea)] py-2.5 text-center text-xs text-hueso-tenue">
        Muestra del sitio público.{' '}
        <Link href="/gestion" className="font-semibold text-oro-claro">
          <ArrowLeft size={12} className="inline" /> Volver a la app
        </Link>
      </p>

      <header className="py-12 text-center">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/gestion/logo-afo.jpg"
          alt="AFO · Andrés Farid Ortiz Music S.A.S"
          width={945}
          height={597}
          className="mx-auto h-36 w-auto"
        />
        <h1 className="mx-auto mt-6 max-w-2xl font-display text-4xl font-semibold leading-tight sm:text-5xl">
          Los artistas que hacen grande tu evento
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-lg text-hueso-tenue">
          Management y contratación de artistas vallenatos. Elige el artista, cuéntanos de tu
          evento y recibe la cotización directamente del manager.
        </p>
      </header>

      <section aria-label="Catálogo de artistas" className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {datos.agrupaciones.map((a) => {
          const integrantes = datos.musicos.filter((m) => m.agrupacionId === a.id).length;
          return (
            <article
              key={a.id}
              className="flex flex-col overflow-hidden rounded-[var(--radius-tarjeta)] border border-[color:var(--linea)] bg-tinta-2"
            >
              {/* Aquí va la foto oficial del artista */}
              <div
                className="flex aspect-[4/3] items-center justify-center"
                style={{ background: `linear-gradient(140deg, ${a.color}55, #000 75%)` }}
              >
                <Music2 size={56} strokeWidth={1.2} style={{ color: a.color }} aria-hidden="true" />
              </div>
              <div className="flex flex-1 flex-col p-5">
                <h2 className="font-display text-2xl font-semibold">{a.nombre}</h2>
                <ul className="mt-3 space-y-1.5 text-sm text-hueso-tenue">
                  <li className="flex items-center gap-2">
                    <Users size={16} className="text-oro-claro" /> {integrantes} integrantes en tarima
                  </li>
                  <li className="flex items-center gap-2">
                    <PlayCircle size={16} className="text-oro-claro" /> Fotos, videos y reseña del
                    artista
                  </li>
                </ul>
                <Boton className="mt-5 w-full" onClick={() => setElegida(a)}>
                  Cotizar a {a.nombre}
                </Boton>
              </div>
            </article>
          );
        })}
      </section>

      <p className="mt-8 text-center text-sm text-hueso-tenue">
        En el sitio real cada artista tiene su página con fotos, videos, reseña y agenda.
      </p>

      <Solicitud agrupacion={elegida} alCerrar={() => setElegida(null)} />
    </div>
  );
}

function Solicitud({ agrupacion, alCerrar }: { agrupacion: Agrupacion | null; alCerrar: () => void }) {
  const { crearCotizacion } = useGestion();
  const [nombre, setNombre] = useState('');
  const [telefono, setTelefono] = useState('');
  const [ciudad, setCiudad] = useState('');
  const [fecha, setFecha] = useState(hoyIso());
  const [tipo, setTipo] = useState(TIPOS[0]);
  const [mensaje, setMensaje] = useState('');
  const [enviada, setEnviada] = useState(false);
  if (!agrupacion) return null;

  const cerrar = () => {
    setEnviada(false);
    alCerrar();
  };
  const valido = nombre.trim() && telefono.trim() && ciudad.trim() && fecha;

  return (
    <Hoja titulo={`Cotizar a ${agrupacion.nombre}`} abierta alCerrar={cerrar}>
      {enviada ? (
        <div className="space-y-4 text-center">
          <CheckCircle2 size={44} className="mx-auto text-emerald-400" />
          <p className="text-lg font-semibold">Solicitud enviada</p>
          <p className="text-sm text-hueso-tenue">
            El manager recibe tu solicitud para {agrupacion.nombre} y te responde con la
            cotización.
          </p>
          <Link
            href="/gestion/cotizaciones"
            className="inline-flex min-h-11 items-center rounded-lg border border-[color:var(--linea-fuerte)] px-4 text-sm font-semibold"
          >
            Ver cómo le llega al manager
          </Link>
        </div>
      ) : (
        <div className="space-y-3">
          <Campo etiqueta="Tu nombre o empresa" value={nombre} onChange={(e) => setNombre(e.target.value)} />
          <Campo
            etiqueta="Teléfono o WhatsApp"
            type="tel"
            value={telefono}
            onChange={(e) => setTelefono(e.target.value)}
          />
          <Selector etiqueta="Tipo de evento" value={tipo} onChange={(e) => setTipo(e.target.value)}>
            {TIPOS.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </Selector>
          <Campo etiqueta="Ciudad" value={ciudad} onChange={(e) => setCiudad(e.target.value)} />
          <Campo
            etiqueta="Fecha del evento"
            type="date"
            min={hoyIso()}
            value={fecha}
            onChange={(e) => setFecha(e.target.value)}
          />
          <Campo
            etiqueta="Cuéntanos más (opcional)"
            value={mensaje}
            onChange={(e) => setMensaje(e.target.value)}
          />
          <Boton
            className="w-full"
            disabled={!valido}
            onClick={() => {
              crearCotizacion({
                agrupacionId: agrupacion.id,
                cliente: nombre.trim(),
                ciudad: ciudad.trim(),
                fechaEvento: fecha,
                valor: 0,
                notas: [`Desde el sitio web · ${tipo}`, `Tel. ${telefono.trim()}`, mensaje.trim()]
                  .filter(Boolean)
                  .join(' · '),
              });
              setNombre('');
              setTelefono('');
              setCiudad('');
              setMensaje('');
              setEnviada(true);
            }}
          >
            Pedir cotización
          </Boton>
        </div>
      )}
    </Hoja>
  );
}
