'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowUpRight, Mic2, Music2, SlidersHorizontal, Users } from 'lucide-react';
import Revelar from '../../componentes/ui/Revelar';
import FondoEscena from '../../componentes/ui/FondoEscena';
import VideoFachadaPress from '../../componentes/press/VideoFachadaPress';

// El show completo: la pieza central de la marca. Se presenta como una
// producción de concierto, no como un servicio de agrupación por horas.

const PILARES = [
    {
        Icono: Users,
        titulo: 'Formato de concierto',
        texto: 'Banda completa de tarima, con la instrumentación y el montaje que el escenario pida.',
    },
    {
        Icono: Mic2,
        titulo: 'Dirección artística',
        texto: 'Jesús dirige cada show: el repertorio, los momentos y la energía se diseñan para tu público.',
    },
    {
        Icono: SlidersHorizontal,
        titulo: 'Producción cuidada',
        texto: 'Montaje, prueba de sonido y logística resueltos por el equipo. Tú solo disfrutas.',
    },
    {
        Icono: Music2,
        titulo: 'Repertorio a la medida',
        texto: 'Clásicos del vallenato, nueva ola y lo que tu celebración pida, ensayado y con arreglos propios.',
    },
];

// Las tres formas de tener el show: lo que la persona debe entender de entrada.
const FORMAS = [
    {
        n: '01',
        titulo: 'Jesús González en concierto',
        texto: 'Jesús en tarima con su banda y su producción completa. Para conciertos, ferias, fiestas patronales y galas.',
    },
    {
        n: '02',
        titulo: 'Las agrupaciones de Jesús González',
        texto: 'Jesús tiene varias agrupaciones a su cargo. Si él no puede hacer tu fecha, o no se llega a un acuerdo, envía una de sus agrupaciones suplentes, dirigida y ensayada con su mismo estándar.',
    },
    {
        n: '03',
        titulo: 'Un show a la medida',
        texto: 'Boda, evento corporativo, parranda o serenata: se arma el formato exacto para tu evento y tu presupuesto.',
    },
];

const VIDEOS = [
    { id: 'Ll5rSyCDM78', titulo: 'Jesús González con Poncho Zuleta' },
    { id: 'vgDABDveFn0', titulo: 'Jesús González con Jorge Celedón' },
    { id: 'oPoqVKg30Cg', titulo: 'Show en vivo' },
];

const InicioShow: React.FC = () => (
    <section id="show" className="scroll-mt-24 border-b border-[color:var(--linea)]">
        <FondoEscena />
        <div className="mx-auto max-w-6xl px-6 py-24 md:py-28">
            <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
                <div>
                    <Revelar as="p" className="kicker mb-5">
                        El show
                    </Revelar>
                    <Revelar
                        as="h2"
                        retardo={0.05}
                        className="font-display text-[clamp(2rem,4.5vw,3.2rem)] leading-tight text-hueso"
                    >
                        Un concierto de alto nivel, de principio a fin
                    </Revelar>
                </div>
                <Revelar
                    as="p"
                    retardo={0.1}
                    className="text-[1.02rem] leading-relaxed text-hueso-tenue"
                >
                    Jesús González lleva a tu evento una producción de concierto: banda,
                    sonido, luces y dirección artística resueltos por un solo equipo. El
                    mismo nivel con el que ha acompañado a las figuras del vallenato, en
                    una gala privada o frente a miles de personas.
                </Revelar>
            </div>

            {/* Video principal + dos de apoyo */}
            <div className="mt-12 grid gap-5 lg:grid-cols-[1.6fr_1fr]">
                <Revelar>
                    <VideoFachadaPress videoId={VIDEOS[0].id} titulo={VIDEOS[0].titulo} />
                </Revelar>
                <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-1">
                    {VIDEOS.slice(1).map((v, i) => (
                        <Revelar key={v.id} retardo={0.08 * (i + 1)}>
                            <VideoFachadaPress videoId={v.id} titulo={v.titulo} />
                        </Revelar>
                    ))}
                </div>
            </div>

            {/* Cualquier tipo de show, por una sola puerta */}
            <div className="mt-16">
                <Revelar as="h3" className="max-w-2xl font-display text-[clamp(1.6rem,3vw,2.2rem)] leading-tight text-hueso">
                    El show que necesitas, lo consigues aquí
                </Revelar>
                <Revelar as="p" retardo={0.05} className="mt-3 max-w-2xl text-[1.02rem] leading-relaxed text-hueso-tenue">
                    Un solo mensaje con la fecha, la ciudad y el tipo de evento. Jesús va
                    personalmente y, cuando no puede, mueve una de las agrupaciones que
                    tiene a su cargo: tu evento no se queda sin música.
                </Revelar>
                <div className="mt-8 grid gap-5 md:grid-cols-3">
                    {FORMAS.map((f, i) => (
                        <Revelar
                            key={f.n}
                            retardo={i * 0.08}
                            className="tarjeta-destello h-full rounded-[var(--radius-tarjeta)] border border-[color:var(--linea-fuerte)] bg-tinta p-7 transition-[border-color,box-shadow] duration-500 hover:border-oro hover:shadow-[var(--shadow-oro)]"
                        >
                            <span className="font-display text-4xl text-oro">{f.n}</span>
                            <h4 className="mt-4 font-display text-xl text-hueso">{f.titulo}</h4>
                            <p className="mt-3 text-[0.95rem] leading-relaxed text-hueso-tenue">{f.texto}</p>
                        </Revelar>
                    ))}
                </div>
            </div>

            <div className="mt-12 grid gap-px overflow-hidden rounded-[var(--radius-tarjeta)] border border-[color:var(--linea)] bg-[color:var(--linea)] sm:grid-cols-2 lg:grid-cols-4">
                {PILARES.map((p, i) => (
                    <Revelar key={p.titulo} retardo={i * 0.06} className="h-full bg-tinta p-7">
                        <p.Icono size={24} strokeWidth={1.7} className="text-oro" aria-hidden="true" />
                        <h3 className="mt-5 font-display text-xl text-hueso">{p.titulo}</h3>
                        <p className="mt-3 text-[0.95rem] leading-relaxed text-hueso-tenue">
                            {p.texto}
                        </p>
                    </Revelar>
                ))}
            </div>

            <Revelar className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
                <Link
                    href="/contrataciones"
                    className="group inline-flex items-center justify-center gap-2 rounded-[var(--radius-sello)] bg-oro px-8 py-4 text-[1.05rem] font-semibold text-tinta transition-colors duration-300 hover:bg-oro-claro"
                >
                    Llevar el show a mi evento
                    <ArrowUpRight
                        size={18}
                        className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                </Link>
                <Link
                    href="/videos"
                    className="group inline-flex items-center justify-center gap-2 rounded-[var(--radius-sello)] border border-[color:var(--linea-fuerte)] px-8 py-4 text-[1.05rem] font-semibold text-hueso transition-colors duration-300 hover:border-oro hover:text-oro"
                >
                    Ver todas las presentaciones
                    <ArrowUpRight
                        size={18}
                        className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                </Link>
            </Revelar>
        </div>
    </section>
);

export default InicioShow;
