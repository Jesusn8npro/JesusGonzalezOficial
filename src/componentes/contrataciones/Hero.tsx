'use client';

import React from 'react';
import Image from 'next/image';
import { mensajesWhatsApp } from '../../utilidades/whatsapp';
import BotonWhatsapp from '../ui/BotonWhatsapp';
import Revelar from '../ui/Revelar';
import TarjetaTilt from '../ui/TarjetaTilt';
import { Contador, ParallaxSuave } from './Movimiento';

const Hero: React.FC = () => {
    return (
        <section className="grano relative isolate overflow-hidden bg-tinta px-5 pb-20 pt-16 md:px-10 md:pb-28 md:pt-24">
            {/* Resplandor cálido de fondo */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-40 top-0 h-[620px] w-[620px] rounded-full opacity-60 blur-[120px]"
                style={{ background: 'radial-gradient(circle, rgba(207,171,87,0.22), transparent 65%)' }}
            />

            <div className="relative mx-auto grid max-w-[1240px] items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
                <div className="order-2 lg:order-1">
                    <Revelar as="p" className="kicker mb-6">
                        Contrataciones
                    </Revelar>

                    <Revelar as="h1" retardo={0.05}>
                        <span className="block font-display text-[2.6rem] leading-[1.02] text-hueso sm:text-6xl lg:text-[4.4rem]">
                            Jesús González
                            <span className="block text-oro"> en tu escenario.</span>
                        </span>
                    </Revelar>

                    <Revelar as="p" retardo={0.12} className="mt-7 max-w-xl text-lg leading-relaxed text-hueso-tenue">
                        Conciertos, ferias, galas y eventos privados en toda Colombia. Jesús se presenta
                        con su agrupación y dirige él mismo la producción de cada show.
                    </Revelar>

                    <Revelar retardo={0.2} className="mt-8 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
                        <BotonWhatsapp
                            mensaje={mensajesWhatsApp.hero}
                            evento="Hero_Button_Click"
                            variante="whatsapp"
                            tamano="lg"
                        >
                            Escribir a contrataciones
                        </BotonWhatsapp>
                        <span className="text-sm text-hueso-tenue">
                            Responde la oficina del artista.
                        </span>
                    </Revelar>

                    <Revelar
                        retardo={0.28}
                        className="mt-12 grid max-w-lg grid-cols-3 gap-px overflow-hidden rounded-[var(--radius-tarjeta)] border border-[color:var(--linea)] bg-[color:var(--linea)]"
                    >
                        {[
                            { valor: 15, prefijo: '+', sufijo: '', label: 'Años en tarima' },
                            { valor: 200, prefijo: '+', sufijo: '', label: 'Shows realizados' },
                            { valor: 100, prefijo: '', sufijo: '%', label: 'Dirección propia' },
                        ].map((m) => (
                            <div key={m.label} className="bg-tinta-2 px-4 py-5 text-center">
                                <Contador
                                    valor={m.valor}
                                    prefijo={m.prefijo}
                                    sufijo={m.sufijo}
                                    className="block font-display text-2xl text-oro"
                                />
                                <div className="mt-1 text-[0.72rem] uppercase tracking-[0.14em] text-hueso-tenue">
                                    {m.label}
                                </div>
                            </div>
                        ))}
                    </Revelar>
                </div>

                <div className="order-1 lg:order-2">
                    <Revelar variante="zoom" className="mx-auto max-w-md lg:max-w-none">
                      <ParallaxSuave intensidad={22}>
                        <TarjetaTilt
                            className="relative overflow-hidden rounded-[var(--radius-grande)] border border-[color:var(--linea-fuerte)]"
                            intensidad={5}
                        >
                            <Image
                                src="/Imagenes/Foto de perfil para JESUS GONZALEZ.jpg"
                                alt="Jesús González, acordeonista vallenato profesional"
                                width={620}
                                height={620}
                                sizes="(min-width: 1024px) 46vw, (min-width: 640px) 28rem, 100vw"
                                className="block h-full w-full object-cover"
                            />
                            <div
                                aria-hidden="true"
                                className="pointer-events-none absolute inset-0"
                                style={{
                                    background:
                                        'linear-gradient(180deg, transparent 45%, rgba(6,6,8,0.82) 100%)',
                                }}
                            />
                            <div className="absolute bottom-0 left-0 right-0 p-6">
                                <p className="font-display text-xl text-hueso">Jesús González</p>
                                <p className="mt-1 text-sm text-oro-claro">
                                    Maestro del acordeón vallenato
                                </p>
                            </div>
                        </TarjetaTilt>
                      </ParallaxSuave>
                    </Revelar>
                </div>
            </div>
        </section>
    );
};

export default Hero;
