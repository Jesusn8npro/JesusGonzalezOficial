'use client';

import React from 'react';
import { ArrowUpRight, Instagram, Music2, Youtube } from 'lucide-react';
import Revelar from '../../componentes/ui/Revelar';
import ReelsInstagram from '../../componentes/social/ReelsInstagram';
import { config } from '../../utilidades/configuracion';

// Redes y proyectos. Los proyectos van al final y sin tono de venta: son
// parte de la trayectoria del artista, no un catálogo.

const REDES = [
    { nombre: 'Instagram', usuario: '@jesusgonzalezoficial', href: config.socialMedia.instagram, Icono: Instagram },
    { nombre: 'TikTok', usuario: '@jesusgonzalezoficial7', href: config.socialMedia.tiktok, Icono: Music2 },
    { nombre: 'YouTube', usuario: 'Jesús González TV', href: config.socialMedia.youtube, Icono: Youtube },
];

const PROYECTOS = [
    {
        titulo: 'Academia Vallenata Online',
        texto: 'La academia de acordeón que Jesús dirige desde 2021.',
        href: 'https://academiavallenataonline.com',
    },
    {
        titulo: 'Acordeón 360',
        texto: 'El simulador de acordeón vallenato en 3D que creó para sus alumnos.',
        href: '/acordeon-360',
    },
    {
        titulo: 'Venta de Acordeones',
        texto: 'Los instrumentos que él mismo selecciona y prueba.',
        href: 'https://ventadeacordeones.com',
    },
];

const InicioProyectos: React.FC = () => (
    <section id="proyectos" className="scroll-mt-24 border-b border-[color:var(--linea)]">
        <div className="mx-auto max-w-6xl px-6 py-24 md:py-28">
            <Revelar as="p" className="kicker mb-5">
                Redes
            </Revelar>
            <Revelar
                as="h2"
                retardo={0.05}
                className="max-w-2xl font-display text-[clamp(2rem,4.5vw,3.2rem)] leading-tight text-hueso"
            >
                El día a día del acordeón
            </Revelar>

            <ReelsInstagram />

            <ul className="mt-10 grid gap-3 sm:grid-cols-3">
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

            <div className="mt-20 border-t border-[color:var(--linea)] pt-10">
                <Revelar as="p" className="kicker mb-6">
                    También de Jesús González
                </Revelar>
                <ul className="grid gap-8 md:grid-cols-3">
                    {PROYECTOS.map((p, i) => (
                        <Revelar as="li" key={p.titulo} retardo={i * 0.06}>
                            <a
                                href={p.href}
                                {...(p.href.startsWith('http') ? { target: '_blank', rel: 'noopener' } : {})}
                                className="group block"
                            >
                                <span className="flex items-center gap-2 font-display text-xl text-hueso transition-colors group-hover:text-oro">
                                    {p.titulo}
                                    <ArrowUpRight size={16} className="text-hueso-tenue group-hover:text-oro" />
                                </span>
                                <span className="mt-2 block text-[0.95rem] leading-relaxed text-hueso-tenue">
                                    {p.texto}
                                </span>
                            </a>
                        </Revelar>
                    ))}
                </ul>
            </div>
        </div>
    </section>
);

export default InicioProyectos;
