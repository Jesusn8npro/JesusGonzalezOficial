'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ExternalLink, Plus, Trash2 } from 'lucide-react';
import { useGestion } from '../../../src/gestion/almacen';
import { fechaCorta, hoyIso } from '../../../src/gestion/calculos';
import { Boton, Campo, Cifra, Explica, Hoja, Selector, Tarjeta, Titulo, Vacio } from '../../../src/gestion/ui';

// Lo que ve el público: desde aquí el dueño maneja su sitio web.

export default function PaginaWeb() {
  const g = useGestion();
  const { datos } = g;
  const [nuevo, setNuevo] = useState(false);
  const [titulo, setTitulo] = useState('');
  const [texto, setTexto] = useState('');
  const [agrupacionId, setAgrupacionId] = useState('');
  const hoy = hoyIso();

  const nombre = (id: string | null) =>
    id ? (datos.agrupaciones.find((a) => a.id === id)?.nombre ?? 'AFO') : 'AFO';
  const enAgenda = datos.shows
    .filter((s) => s.estado === 'confirmado' && s.fecha >= hoy)
    .sort((a, b) => a.fecha.localeCompare(b.fecha));
  const solicitudes = datos.cotizaciones.filter((c) => c.notas.startsWith('Desde el sitio web'));

  return (
    <div className="space-y-6">
      <Titulo
        accion={
          <Link
            href="/gestion/sitio"
            className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-[color:var(--linea-fuerte)] px-4 text-sm font-semibold hover:bg-white/5"
          >
            Ver el sitio <ExternalLink size={16} />
          </Link>
        }
      >
        Tu sitio web
      </Titulo>
      <Explica>
        Aquí manejas lo que ve el público: noticias, agenda y catálogo. Lo que cambies aparece de
        inmediato en tu sitio web.
      </Explica>

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <Cifra etiqueta="Artistas en el catálogo" valor={String(datos.agrupaciones.length)} />
        <Cifra etiqueta="Fechas en la agenda" valor={String(enAgenda.length)} />
        <Cifra etiqueta="Artículos publicados" valor={String(datos.comunicados.length)} />
        <Cifra etiqueta="Solicitudes recibidas" valor={String(solicitudes.length)} tono="bien" />
      </div>

      <section>
        <Titulo
          accion={
            <Boton onClick={() => setNuevo(true)}>
              <Plus size={16} /> Publicar
            </Boton>
          }
        >
          Artículos y comunicados
        </Titulo>
        {datos.comunicados.length === 0 ? (
          <Vacio>Aún no has publicado nada.</Vacio>
        ) : (
          <div className="space-y-2.5">
            {datos.comunicados.map((c) => (
              <Tarjeta key={c.id} className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-xs uppercase tracking-wide text-oro-claro">
                    {nombre(c.agrupacionId)} · {fechaCorta(c.fecha)}
                  </p>
                  <p className="mt-0.5 font-medium">{c.titulo}</p>
                  <p className="mt-1 line-clamp-2 text-sm text-hueso-tenue">{c.texto}</p>
                </div>
                <button
                  type="button"
                  aria-label={`Quitar «${c.titulo}» del sitio`}
                  onClick={() => g.quitarComunicado(c.id)}
                  className="flex size-11 shrink-0 items-center justify-center rounded-full text-hueso-tenue hover:bg-rose-400/10 hover:text-rose-300"
                >
                  <Trash2 size={18} />
                </button>
              </Tarjeta>
            ))}
          </div>
        )}
      </section>

      <section>
        <Titulo>Agenda pública</Titulo>
        <p className="mb-3 text-sm text-hueso-tenue">
          Se arma sola con tus shows confirmados. El público solo ve fecha, artista y ciudad; nunca
          el valor ni el contratante.
        </p>
        {enAgenda.length === 0 ? (
          <Vacio>No hay shows confirmados por venir.</Vacio>
        ) : (
          <Tarjeta className="divide-y divide-[color:var(--linea)] py-1">
            {enAgenda.map((s) => (
              <div key={s.id} className="flex justify-between gap-3 py-2.5 text-sm">
                <span className="min-w-0 truncate">
                  {nombre(s.agrupacionId)} <span className="text-hueso-tenue">· {s.ciudad}</span>
                </span>
                <span className="shrink-0 text-oro-claro">{fechaCorta(s.fecha)}</span>
              </div>
            ))}
          </Tarjeta>
        )}
      </section>

      <section>
        <Titulo>Catálogo de artistas</Titulo>
        <Tarjeta className="divide-y divide-[color:var(--linea)] py-1">
          {datos.agrupaciones.map((a) => (
            <div key={a.id} className="flex items-center justify-between gap-3 py-2.5 text-sm">
              <span className="flex min-w-0 items-center gap-2">
                <span className="size-2.5 shrink-0 rounded-full" style={{ background: a.color }} />
                <span className="truncate">{a.nombre}</span>
              </span>
              <span className="shrink-0 text-hueso-tenue">{a.foto ? 'Con foto' : 'Sin foto'}</span>
            </div>
          ))}
        </Tarjeta>
        <p className="mt-2 text-xs text-hueso-tenue">
          En la versión real, desde aquí subes la foto, los videos y la reseña de cada artista.
        </p>
      </section>

      <Hoja titulo="Publicar en el sitio" abierta={nuevo} alCerrar={() => setNuevo(false)}>
        <div className="space-y-3">
          <Selector
            etiqueta="¿De quién es la noticia?"
            value={agrupacionId}
            onChange={(e) => setAgrupacionId(e.target.value)}
          >
            <option value="">AFO (la empresa)</option>
            {datos.agrupaciones.map((a) => (
              <option key={a.id} value={a.id}>
                {a.nombre}
              </option>
            ))}
          </Selector>
          <Campo etiqueta="Título" value={titulo} onChange={(e) => setTitulo(e.target.value)} />
          <label className="block text-sm text-hueso-tenue">
            Texto
            <textarea
              rows={5}
              value={texto}
              onChange={(e) => setTexto(e.target.value)}
              className="mt-1 w-full rounded-lg border border-[color:var(--linea-fuerte)] bg-tinta px-3 py-2 text-base text-hueso outline-none focus:border-oro"
            />
          </label>
          <Boton
            className="w-full"
            disabled={!titulo.trim() || !texto.trim()}
            onClick={() => {
              g.publicarComunicado({
                titulo: titulo.trim(),
                texto: texto.trim(),
                agrupacionId: agrupacionId || null,
              });
              setTitulo('');
              setTexto('');
              setAgrupacionId('');
              setNuevo(false);
            }}
          >
            Publicar ahora
          </Boton>
        </div>
      </Hoja>
    </div>
  );
}
