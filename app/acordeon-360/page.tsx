import type { Metadata } from 'next';
import { ArrowUpRight, Gamepad2, Mic, Music2, Smartphone, Sparkles, Target } from 'lucide-react';
import VideosTikTok from '../../src/componentes/social/VideosTikTok';
import { VIDEOS_TIKTOK_360 } from '../../src/contenido/tiktok360';
import { config } from '../../src/utilidades/configuracion';

const URL_360 = 'https://academiavallenataonline.com/acordeon-360-app';
const URL_GRATIS = 'https://academiavallenataonline.com/simulador-app';

export const metadata: Metadata = {
  title: 'Acordeón 360 | El acordeón vallenato en 3D de Jesús González',
  description:
    'Acordeón 360 es el acordeón vallenato en 3D creado por Jesús González: se toca desde el navegador o el celular y enseña botón a botón.',
  alternates: { canonical: '/acordeon-360' },
  openGraph: {
    title: 'Acordeón 360 | Jesús González',
    description: 'El acordeón vallenato en 3D creado por Jesús González.',
    url: '/acordeon-360',
    images: ['/Imagenes/Jesus Gonzalez en concierto.jpg'],
  },
};

const FUNCIONES = [
  {
    Icono: Music2,
    titulo: 'Un acordeón de verdad, en pantalla',
    texto: 'Pitos, bajos y fuelle en 3D, con sonido de acordeón real. Cada botón da una nota al halar y otra al empujar, como el instrumento.',
  },
  {
    Icono: Target,
    titulo: 'Lecciones que corrigen',
    texto: 'La lección ilumina el botón que sigue y solo avanza cuando lo tocas bien.',
  },
  {
    Icono: Smartphone,
    titulo: 'En el computador y en el celular',
    texto: 'Se abre desde el navegador, sin instalar nada, y tiene una versión táctil para el teléfono.',
  },
  {
    Icono: Mic,
    titulo: 'Estudio para grabarse',
    texto: 'Graba tus tomas con pista o con metrónomo y escúchate para corregir por partes.',
  },
  {
    Icono: Sparkles,
    titulo: 'Sacar canciones de oído',
    texto: 'Subes una canción y la plataforma separa los instrumentos, detecta el tono y muestra cómo se toca.',
  },
  {
    Icono: Gamepad2,
    titulo: 'Aprender jugando',
    texto: 'Un juego donde cada nota que atrapas es una nota real de la canción.',
  },
];

const claseBoton =
  'group inline-flex items-center justify-center gap-2 rounded-[var(--radius-sello)] px-7 py-3.5 font-semibold transition-colors duration-300';

export default function PaginaAcordeon360() {
  return (
    <div className="bg-tinta text-hueso">
      <section className="relative isolate overflow-hidden">
        <div aria-hidden="true" className="fondo-escena absolute inset-0 -z-10">
          <div className="haz-escenario" />
        </div>
        <div className="mx-auto max-w-4xl px-6 py-24 text-center md:py-32">
          <p className="kicker mb-6">Un proyecto de Jesús González</p>
          <h1 className="font-display text-[clamp(2.8rem,7vw,5rem)] leading-[1] text-hueso">
            Acordeón 360
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-[1.1rem] leading-relaxed text-hueso-tenue">
            El acordeón vallenato en 3D que Jesús creó para enseñar. Se toca desde el navegador o
            el celular, y es el instrumento con el que da sus clases en la Academia Vallenata
            Online.
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a
              href={URL_GRATIS}
              target="_blank"
              rel="noopener"
              className={`${claseBoton} bg-oro text-tinta hover:bg-oro-claro`}
            >
              Tocarlo ahora <ArrowUpRight size={18} />
            </a>
            <a
              href={URL_360}
              target="_blank"
              rel="noopener"
              className={`${claseBoton} border border-[color:var(--linea-fuerte)] text-hueso hover:border-oro hover:text-oro`}
            >
              Conocer el Acordeón 360
            </a>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-20">
        <h2 className="max-w-2xl font-display text-[clamp(1.8rem,4vw,2.8rem)] leading-tight text-hueso">
          Lo que se puede hacer con él
        </h2>
        <div className="mt-10 grid gap-px overflow-hidden rounded-[var(--radius-tarjeta)] border border-[color:var(--linea)] bg-[color:var(--linea)] sm:grid-cols-2 lg:grid-cols-3">
          {FUNCIONES.map(({ Icono, titulo, texto }) => (
            <div key={titulo} className="bg-tinta p-7">
              <Icono size={24} strokeWidth={1.7} className="text-oro" aria-hidden="true" />
              <h3 className="mt-5 font-display text-xl text-hueso">{titulo}</h3>
              <p className="mt-3 text-[0.95rem] leading-relaxed text-hueso-tenue">{texto}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-24">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="font-display text-[clamp(1.8rem,4vw,2.8rem)] leading-tight text-hueso">
            El Acordeón 360 en video
          </h2>
          <a
            href={config.socialMedia.tiktok}
            target="_blank"
            rel="noopener"
            className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[color:var(--linea-fuerte)] px-5 text-sm font-semibold text-hueso transition-colors hover:border-oro hover:text-oro"
          >
            Ver en TikTok <ArrowUpRight size={16} />
          </a>
        </div>
        {VIDEOS_TIKTOK_360.length > 0 ? (
          <div className="mt-8">
            <VideosTikTok enlaces={VIDEOS_TIKTOK_360} />
          </div>
        ) : (
          <p className="mt-6 max-w-2xl text-hueso-tenue">
            Jesús publica en TikTok cómo suena y cómo se usa el Acordeón 360.
          </p>
        )}
      </section>
    </div>
  );
}
