'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  ArrowRight,
  Bus,
  CalendarCheck,
  CheckCircle2,
  Handshake,
  MapPin,
  Music2,
  PlayCircle,
  Users,
} from 'lucide-react';
import FondoEscena from '../../../src/componentes/ui/FondoEscena';
import { useGestion } from '../../../src/gestion/almacen';
import { fechaCorta, hoyIso } from '../../../src/gestion/calculos';
import type { Agrupacion } from '../../../src/gestion/tipos';
import { Boton, Campo, Hoja, Selector } from '../../../src/gestion/ui';

// Muestra del sitio web público de AFO: qué es, servicios, artistas y
// solicitud de cotización. Lo que un cliente envía aquí aparece en Cotizaciones de la
// app como «pendiente», a nombre de la agrupación que pidió.

const TIPOS = ['Boda', 'Evento corporativo', 'Fiestas patronales', 'Concierto o feria', 'Fiesta privada'];

const SERVICIOS = [
  {
    Icono: Handshake,
    titulo: 'Management de artistas',
    texto: 'Dirección de carrera, agenda y representación de cada artista ante promotores, medios y marcas.',
  },
  {
    Icono: CalendarCheck,
    titulo: 'Contratación de shows',
    texto: 'Cotización, contrato y coordinación directa con el manager para fiestas patronales, ferias, conciertos y eventos privados.',
  },
  {
    Icono: Bus,
    titulo: 'Logística de presentaciones',
    texto: 'Transporte, hospedaje y montaje del artista y su agrupación, para que llegue a tiempo y suene como debe.',
  },
];

const PASOS = [
  { n: '1', t: 'Elige el artista', d: 'Revisa el catálogo y escoge quién quieres en tu evento.' },
  { n: '2', t: 'Cuéntanos del evento', d: 'Ciudad, fecha y tipo de evento. Toma un minuto.' },
  { n: '3', t: 'Recibe la cotización', d: 'El manager te responde con el valor y las condiciones.' },
];

export default function SitioPublico() {
  const { datos } = useGestion();
  const [elegida, setElegida] = useState<Agrupacion | null>(null);
  const hoy = hoyIso();
  const nombre = (id: string) => datos.agrupaciones.find((a) => a.id === id)?.nombre ?? '';
  // Agenda pública: solo fecha, artista y ciudad de los shows confirmados.
  const agenda = datos.shows
    .filter((s) => s.estado === 'confirmado' && s.fecha >= hoy)
    .sort((a, b) => a.fecha.localeCompare(b.fecha));

  return (
    <div>
      <p className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 border-b border-[color:var(--linea)] px-4 py-2 text-center text-xs text-hueso-tenue">
        <span>Paso 2 de 3 · Así se vería tu sitio web</span>
        <Link href="/gestion" className="font-semibold text-oro-claro">
          <ArrowLeft size={12} className="inline" /> Volver al panel
        </Link>
        <Link href="/gestion/propuesta" className="font-semibold text-oro-claro">
          Paso 3: ver la propuesta <ArrowRight size={12} className="inline" />
        </Link>
      </p>

      <nav
        aria-label="Secciones del sitio"
        className="sticky top-0 z-40 border-b border-[color:var(--linea)] bg-tinta/95 backdrop-blur"
      >
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-4 py-2">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/gestion/logo-afo.jpg" alt="AFO Music" width={945} height={597} className="h-11 w-auto" />
          <ul className="flex items-center text-sm sm:gap-1">
            {[
              ['#artistas', 'Artistas'],
              ['#agenda', 'Agenda'],
              ['#noticias', 'Noticias'],
              ['#contratar', 'Contratar'],
            ].map(([href, texto]) => (
              <li key={href}>
                <a href={href} className="flex min-h-11 items-center rounded-lg px-1.5 text-hueso-tenue hover:text-oro-claro sm:px-2.5">
                  {texto}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      <div className="mx-auto max-w-5xl px-4 pb-16">
        <header className="relative isolate py-14 text-center">
          <FondoEscena siempreOscuro />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/gestion/logo-afo.jpg"
            alt="AFO · Andrés Farid Ortiz Music S.A.S"
            width={945}
            height={597}
            className="mx-auto h-40 w-auto"
          />
          <h1 className="mx-auto mt-6 max-w-2xl font-display text-4xl font-semibold leading-tight sm:text-5xl">
            Los artistas que hacen grande tu evento
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-lg text-hueso-tenue">
            AFO es la empresa de management y contratación de Andrés Farid Ortiz. Representamos
            artistas vallenatos y los llevamos a tu tarima con todo resuelto.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <a
              href="#artistas"
              className="inline-flex min-h-12 items-center rounded-lg bg-oro px-6 font-semibold text-tinta hover:bg-oro-claro"
            >
              Ver artistas
            </a>
            <a
              href="#contratar"
              className="inline-flex min-h-12 items-center rounded-lg border border-[color:var(--linea-fuerte)] px-6 font-semibold hover:bg-white/5"
            >
              Cómo contratar
            </a>
          </div>
        </header>

        <section id="servicios" className="division-suave scroll-mt-20 py-12">
          <h2 className="font-display text-3xl font-semibold">Servicios</h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            {SERVICIOS.map(({ Icono, titulo, texto }) => (
              <div
                key={titulo}
                className="g-tarjeta rounded-[var(--radius-tarjeta)] border border-[color:var(--linea)] bg-tinta-2 p-5"
              >
                <Icono size={26} strokeWidth={1.6} className="text-oro-claro" aria-hidden="true" />
                <h3 className="mt-4 font-semibold">{titulo}</h3>
                <p className="mt-2 text-sm text-hueso-tenue">{texto}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="artistas" className="division-suave scroll-mt-20 py-12">
          <h2 className="font-display text-3xl font-semibold">Nuestros artistas</h2>
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {datos.agrupaciones.map((a) => {
              const integrantes = datos.musicos.filter((m) => m.agrupacionId === a.id).length;
              return (
                <article
                  key={a.id}
                  className="g-tarjeta flex flex-col overflow-hidden rounded-[var(--radius-tarjeta)] border border-[color:var(--linea)] bg-tinta-2"
                >
                  {/* Aquí va la foto oficial del artista */}
                  <FotoArtista agrupacion={a} />
                  <div className="flex flex-1 flex-col p-5">
                    <h3 className="font-display text-2xl font-semibold">{a.nombre}</h3>
                    <ul className="mt-3 space-y-1.5 text-sm text-hueso-tenue">
                      <li className="flex items-center gap-2">
                        <Users size={16} className="text-oro-claro" /> {integrantes} integrantes en tarima
                      </li>
                      <li className="flex items-center gap-2">
                        <PlayCircle size={16} className="text-oro-claro" /> Fotos, videos y reseña del
                        artista
                      </li>
                      {agenda.some((s) => s.agrupacionId === a.id) && (
                        <li className="flex items-center gap-2">
                          <MapPin size={16} className="text-oro-claro" /> Próxima fecha:{' '}
                          {(() => {
                            const s = agenda.find((x) => x.agrupacionId === a.id)!;
                            return `${s.ciudad}, ${fechaCorta(s.fecha)}`;
                          })()}
                        </li>
                      )}
                    </ul>
                    <Boton className="mt-5 w-full" onClick={() => setElegida(a)}>
                      Cotizar a {a.nombre}
                    </Boton>
                  </div>
                </article>
              );
            })}
          </div>
          <p className="mt-6 text-sm text-hueso-tenue">
            En el sitio real cada artista tiene su página con fotos, videos, reseña y agenda.
          </p>
        </section>

        <section id="agenda" className="division-suave scroll-mt-20 py-12">
          <h2 className="font-display text-3xl font-semibold">Próximas presentaciones</h2>
          {agenda.length === 0 ? (
            <p className="mt-4 text-hueso-tenue">Pronto anunciaremos nuevas fechas.</p>
          ) : (
            <ul className="mt-6 divide-y divide-[color:var(--linea)] rounded-[var(--radius-tarjeta)] border border-[color:var(--linea)] bg-tinta-2">
              {agenda.map((s) => (
                <li key={s.id} className="flex items-center justify-between gap-4 px-5 py-4">
                  <span className="min-w-0">
                    <span className="block truncate font-display text-lg">{nombre(s.agrupacionId)}</span>
                    <span className="flex items-center gap-1.5 text-sm text-hueso-tenue">
                      <MapPin size={14} /> {s.ciudad}
                    </span>
                  </span>
                  <span className="shrink-0 text-right text-sm font-semibold uppercase tracking-wide text-oro-claro">
                    {fechaCorta(s.fecha)}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section id="noticias" className="division-suave scroll-mt-20 py-12">
          <h2 className="font-display text-3xl font-semibold">Noticias y comunicados</h2>
          {datos.comunicados.length === 0 ? (
            <p className="mt-4 text-hueso-tenue">Aún no hay publicaciones.</p>
          ) : (
            <div className="mt-6 grid gap-4 md:grid-cols-3">
              {datos.comunicados.slice(0, 6).map((c) => (
                <article
                  key={c.id}
                  className="g-tarjeta flex flex-col rounded-[var(--radius-tarjeta)] border border-[color:var(--linea)] bg-tinta-2 p-5"
                >
                  <p className="text-xs uppercase tracking-wide text-oro-claro">
                    {c.agrupacionId ? nombre(c.agrupacionId) : 'AFO'} · {fechaCorta(c.fecha)}
                  </p>
                  <h3 className="mt-2 font-display text-xl font-semibold leading-snug">{c.titulo}</h3>
                  <p className="mt-2 text-sm text-hueso-tenue">{c.texto}</p>
                </article>
              ))}
            </div>
          )}
        </section>

        <section id="contratar" className="division-suave scroll-mt-20 py-12">
          <h2 className="font-display text-3xl font-semibold">Cómo contratar</h2>
          <ol className="mt-6 grid gap-4 sm:grid-cols-3">
            {PASOS.map((p) => (
              <li
                key={p.n}
                className="g-tarjeta rounded-[var(--radius-tarjeta)] border border-[color:var(--linea)] bg-tinta-2 p-5"
              >
                <span className="flex size-9 items-center justify-center rounded-full bg-oro font-semibold text-tinta">
                  {p.n}
                </span>
                <h3 className="mt-4 font-semibold">{p.t}</h3>
                <p className="mt-1 text-sm text-hueso-tenue">{p.d}</p>
              </li>
            ))}
          </ol>
        </section>

        <div className="division-suave py-10 text-center">
          <p className="text-sm text-hueso-tenue">Ya viste el panel y el sitio web.</p>
          <Link
            href="/gestion/propuesta"
            className="mt-3 inline-flex min-h-12 items-center gap-2 rounded-lg bg-oro px-6 font-semibold text-tinta hover:bg-oro-claro"
          >
            Paso 3: ver la propuesta <ArrowRight size={18} />
          </Link>
        </div>

        <footer className="division-suave pt-8 text-center text-sm text-hueso-tenue">
          <p className="font-display text-lg text-hueso">AFO · Andrés Farid Ortiz Music S.A.S</p>
          <p className="mt-1">Aquí van el teléfono de contrataciones, el correo y las redes de AFO.</p>
        </footer>
      </div>

      <Solicitud agrupacion={elegida} alCerrar={() => setElegida(null)} />
    </div>
  );
}

/** Foto del artista: la principal, luego la de respaldo y, si ninguna carga, su color. */
function FotoArtista({ agrupacion: a }: { agrupacion: Agrupacion }) {
  const fuentes = [a.foto, a.fotoRespaldo].filter(Boolean) as string[];
  const [intento, setIntento] = useState(0);
  if (intento < fuentes.length) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        key={fuentes[intento]}
        src={fuentes[intento]}
        alt={a.nombre}
        loading="lazy"
        referrerPolicy="no-referrer"
        onError={() => setIntento(intento + 1)}
        className="aspect-[4/3] w-full object-cover object-top"
      />
    );
  }
  return (
    <div
      className="flex aspect-[4/3] items-center justify-center"
      style={{ background: `linear-gradient(140deg, ${a.color}55, #000 75%)` }}
    >
      <Music2 size={56} strokeWidth={1.2} style={{ color: a.color }} aria-hidden="true" />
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
                tipoEvento: tipo,
                contacto: `${nombre.trim()} · ${telefono.trim()}`,
                descripcion: mensaje.trim(),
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
