'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import Revelar from '../../componentes/ui/Revelar';
import VideoFachadaPress from '../../componentes/press/VideoFachadaPress';

// En vivo: el artista en tarima. Sin lista de beneficios ni tono de venta;
// los videos hablan y el texto solo dice lo necesario.

const VIDEOS = [
    { id: 'Ll5rSyCDM78', titulo: 'Jesús González con Poncho Zuleta' },
    { id: 'vgDABDveFn0', titulo: 'Jesús González con Jorge Celedón' },
    { id: 'oPoqVKg30Cg', titulo: 'Show en vivo' },
];

const ESCENARIOS = ['Conciertos', 'Ferias y fiestas', 'Galas y eventos privados', 'Bodas'];

const InicioShow: React.FC = () => (
    <section id="show" className="scroll-mt-24 border-b border-[color:var(--linea)]">
        <div className="mx-auto max-w-6xl px-6 py-24 md:py-28">
            <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
                <div>
                    <Revelar as="p" className="kicker mb-5">
                        En vivo
                    </Revelar>
                    <Revelar
                        as="h2"
                        retardo={0.05}
                        className="font-display text-[clamp(2rem,4.5vw,3.2rem)] leading-tight text-hueso"
                    >
                        Jesús González y su agrupación
                    </Revelar>
                </div>
                <Revelar
                    as="p"
                    retardo={0.1}
                    className="text-[1.02rem] leading-relaxed text-hueso-tenue"
                >
                    Jesús dirige su propia agrupación y la producción de cada presentación.
                    Ha compartido tarima con Poncho Zuleta y Jorge Celedón, y hoy lleva ese
                    oficio al frente de su propio concierto.
                </Revelar>
            </div>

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

            <Revelar className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-3 border-y border-[color:var(--linea)] py-6">
                {ESCENARIOS.map((e) => (
                    <span key={e} className="font-display text-lg text-hueso">
                        {e}
                    </span>
                ))}
            </Revelar>

            <div className="mt-8 grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
                <Revelar as="p" className="text-[0.98rem] leading-relaxed text-hueso-tenue">
                    Jesús también dirige otras agrupaciones. Cuando su agenda no le permite
                    estar en una fecha, su oficina puede presentar una de ellas, preparada
                    bajo su dirección.
                </Revelar>
                <Revelar className="flex flex-col gap-3 sm:flex-row lg:justify-end">
                    <Link
                        href="/contrataciones"
                        className="group inline-flex items-center justify-center gap-2 rounded-[var(--radius-sello)] bg-oro px-7 py-3.5 font-semibold text-tinta transition-colors duration-300 hover:bg-oro-claro"
                    >
                        Contrataciones
                        <ArrowUpRight size={18} />
                    </Link>
                    <Link
                        href="/videos"
                        className="inline-flex items-center justify-center gap-2 rounded-[var(--radius-sello)] border border-[color:var(--linea-fuerte)] px-7 py-3.5 font-semibold text-hueso transition-colors duration-300 hover:border-oro hover:text-oro"
                    >
                        Más presentaciones
                    </Link>
                </Revelar>
            </div>
        </div>
    </section>
);

export default InicioShow;
