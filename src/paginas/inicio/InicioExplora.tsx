'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import Revelar from '../../componentes/ui/Revelar';

// Bienvenida para quien sigue al artista: qué hay en el sitio, sin vender.

const SECCIONES = [
    { href: '/videos', titulo: 'Videos', texto: 'Presentaciones y momentos en tarima.' },
    { href: '/agenda', titulo: 'Agenda', texto: 'Dónde va a estar tocando.' },
    { href: '/acordeon-360', titulo: 'Acordeón 360', texto: 'El acordeón en 3D que creó para enseñar.' },
    { href: '/blog', titulo: 'Blog', texto: 'Historias y apuntes sobre el vallenato.' },
];

const InicioExplora: React.FC = () => (
    <section className="border-b border-[color:var(--linea)]">
        <div className="mx-auto max-w-6xl px-6 py-20 md:py-24">
            <div className="grid gap-10 lg:grid-cols-[1fr_1.2fr] lg:items-center">
                <div>
                    <Revelar as="p" className="kicker mb-5">
                        Sitio oficial
                    </Revelar>
                    <Revelar
                        as="h2"
                        retardo={0.05}
                        className="font-display text-[clamp(1.9rem,4vw,2.9rem)] leading-tight text-hueso"
                    >
                        Un acordeón que ha recorrido buena parte del mundo
                    </Revelar>
                    <Revelar
                        as="p"
                        retardo={0.1}
                        className="mt-5 text-[1.02rem] leading-relaxed text-hueso-tenue"
                    >
                        Esta es la casa de Jesús González en internet. Aquí están su música,
                        sus presentaciones, su agenda y los proyectos que ha construido
                        alrededor del acordeón.
                    </Revelar>
                </div>
                <ul className="grid gap-px overflow-hidden rounded-[var(--radius-tarjeta)] border border-[color:var(--linea)] bg-[color:var(--linea)] sm:grid-cols-2">
                    {SECCIONES.map((s, i) => (
                        <Revelar as="li" key={s.href} retardo={i * 0.05} className="h-full">
                            <Link
                                href={s.href}
                                className="group flex h-full flex-col bg-tinta p-6 transition-colors duration-300 hover:bg-tinta-2"
                            >
                                <span className="flex items-center justify-between font-display text-xl text-hueso transition-colors group-hover:text-oro">
                                    {s.titulo}
                                    <ArrowUpRight size={18} className="text-hueso-tenue group-hover:text-oro" />
                                </span>
                                <span className="mt-2 text-[0.95rem] text-hueso-tenue">{s.texto}</span>
                            </Link>
                        </Revelar>
                    ))}
                </ul>
            </div>
        </div>
    </section>
);

export default InicioExplora;
