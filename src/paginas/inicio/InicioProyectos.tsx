'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowUpRight, Box, GraduationCap, Music2, Store, Instagram, Youtube } from 'lucide-react';
import Revelar from '../../componentes/ui/Revelar';
import FondoEscena from '../../componentes/ui/FondoEscena';
import { config } from '../../utilidades/configuracion';

// Los proyectos de la marca: todo lo que alguien busca del acordeón
// vallenato, en un solo lugar.

const PROYECTOS = [
    {
        etiqueta: 'En vivo',
        titulo: 'Shows y contrataciones',
        descripcion:
            'Jesús González en concierto o una de sus agrupaciones, para bodas, galas, eventos corporativos, ferias y fiestas patronales en cualquier ciudad de Colombia.',
        accion: 'Ver el show',
        href: '/contrataciones',
        externo: false,
        Icono: Music2,
    },
    {
        etiqueta: 'Tecnología',
        titulo: 'Acordeón 360',
        descripcion:
            'El simulador de acordeón vallenato en 3D: se toca desde el navegador o el celular, con 12 afinaciones y lecciones que te corrigen botón a botón.',
        accion: 'Tocar el Acordeón 360',
        href: 'https://academiavallenataonline.com/acordeon-360-app',
        externo: true,
        Icono: Box,
    },
    {
        etiqueta: 'Formación',
        titulo: 'Academia Vallenata Online',
        descripcion:
            'La academia que Jesús dirige desde 2021: cursos, tutoriales y clases para aprender acordeón vallenato paso a paso, desde donde estés.',
        accion: 'Conocer la academia',
        href: 'https://academiavallenataonline.com',
        externo: true,
        Icono: GraduationCap,
    },
    {
        etiqueta: 'Instrumentos',
        titulo: 'Tienda de acordeones',
        descripcion:
            'Acordeones profesionales seleccionados a mano, con la asesoría de alguien que vive del instrumento todos los días.',
        accion: 'Ver acordeones',
        href: 'https://ventadeacordeones.com',
        externo: true,
        Icono: Store,
    },
];

const REDES = [
    { nombre: 'TikTok', usuario: '@jesusgonzalezoficial7', href: config.socialMedia.tiktok, Icono: Music2 },
    { nombre: 'Instagram', usuario: '@jesusgonzalezoficial', href: config.socialMedia.instagram, Icono: Instagram },
    { nombre: 'YouTube', usuario: 'Jesús González TV', href: config.socialMedia.youtube, Icono: Youtube },
    { nombre: 'YouTube', usuario: 'Academia Vallenata Online', href: config.socialMedia.youtubeAcademia, Icono: Youtube },
];

const claseTarjeta =
    'group tarjeta-destello flex h-full flex-col bg-tinta p-8 transition-[background-color,box-shadow] duration-300 hover:bg-tinta-2 hover:shadow-[var(--shadow-oro)]';

const InicioProyectos: React.FC = () => (
    <section id="proyectos" className="scroll-mt-24 border-b border-[color:var(--linea)]">
        <FondoEscena />
        <div className="mx-auto max-w-6xl px-6 py-24 md:py-28">
            <div className="max-w-2xl">
                <Revelar as="p" className="kicker mb-5">
                    La marca
                </Revelar>
                <Revelar
                    as="h2"
                    retardo={0.05}
                    className="font-display text-[clamp(2rem,4.5vw,3.2rem)] leading-tight text-hueso"
                >
                    Más que un artista: una casa completa del acordeón
                </Revelar>
                <Revelar
                    as="p"
                    retardo={0.1}
                    className="mt-5 text-[1.02rem] leading-relaxed text-hueso-tenue"
                >
                    Shows en vivo, una academia en línea, tecnología propia y una tienda de
                    instrumentos. Cuatro proyectos construidos y dirigidos por Jesús
                    González, para que lo que busques del acordeón lo encuentres aquí.
                </Revelar>
            </div>

            <div className="mt-14 grid gap-px overflow-hidden rounded-[var(--radius-tarjeta)] border border-[color:var(--linea)] bg-[color:var(--linea)] sm:grid-cols-2">
                {PROYECTOS.map((p, i) => {
                    const contenido = (
                        <>
                            <div className="flex items-center justify-between">
                                <p.Icono
                                    size={28}
                                    strokeWidth={1.6}
                                    className="text-oro transition-transform duration-500 group-hover:-translate-y-1"
                                    aria-hidden="true"
                                />
                                <span className="text-xs uppercase tracking-[0.16em] text-hueso-tenue">
                                    {p.etiqueta}
                                </span>
                            </div>
                            <h3 className="mt-7 font-display text-2xl text-hueso">{p.titulo}</h3>
                            <p className="mt-4 flex-1 text-[0.98rem] leading-relaxed text-hueso-tenue">
                                {p.descripcion}
                            </p>
                            <span className="mt-8 inline-flex items-center gap-2 text-sm font-semibold tracking-wide text-oro">
                                {p.accion}
                                <ArrowUpRight
                                    size={16}
                                    className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                                />
                            </span>
                        </>
                    );
                    return (
                        <Revelar key={p.titulo} retardo={i * 0.06} className="h-full">
                            {p.externo ? (
                                <a href={p.href} target="_blank" rel="noopener" className={claseTarjeta}>
                                    {contenido}
                                </a>
                            ) : (
                                <Link href={p.href} className={claseTarjeta}>
                                    {contenido}
                                </Link>
                            )}
                        </Revelar>
                    );
                })}
            </div>

            {/* Redes: el día a día del artista */}
            <Revelar className="mt-14">
                <h3 className="font-display text-xl text-hueso">Míralo tocar todos los días</h3>
                <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                    {REDES.map((r) => (
                        <li key={r.usuario}>
                            <a
                                href={r.href}
                                target="_blank"
                                rel="noopener"
                                className="group flex min-h-16 items-center gap-3 rounded-[var(--radius-tarjeta)] border border-[color:var(--linea)] px-4 py-3 transition-colors duration-300 hover:border-oro"
                            >
                                <r.Icono size={22} strokeWidth={1.7} className="shrink-0 text-oro" aria-hidden="true" />
                                <span className="min-w-0">
                                    <span className="block text-xs uppercase tracking-[0.14em] text-hueso-tenue">
                                        {r.nombre}
                                    </span>
                                    <span className="block truncate text-[0.95rem] font-semibold text-hueso">
                                        {r.usuario}
                                    </span>
                                </span>
                                <ArrowUpRight
                                    size={16}
                                    className="ml-auto shrink-0 text-hueso-tenue transition-colors group-hover:text-oro"
                                    aria-hidden="true"
                                />
                            </a>
                        </li>
                    ))}
                </ul>
            </Revelar>
        </div>
    </section>
);

export default InicioProyectos;
