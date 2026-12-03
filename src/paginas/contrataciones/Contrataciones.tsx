'use client';

import React from 'react';
import Particulas from '../../componentes/ui/Particulas';
import Hero from '../../componentes/contrataciones/Hero';
import Credibilidad from '../../componentes/contrataciones/Credibilidad';
import Servicios from '../../componentes/contrataciones/Servicios';
import ProcesoContratacion from '../../componentes/contrataciones/ProcesoContratacion';
import GaleriaVideos from '../../componentes/contrataciones/GaleriaVideos';
import Testimonios from '../../componentes/contrataciones/Testimonios';
import CTAOptimizado from '../../componentes/contrataciones/CTAOptimizado';

const Contrataciones: React.FC = () => (
    <div className="pagina-conectada relative bg-tinta text-hueso">
        <Particulas fijo densidad={0.4} />
        <Hero />
        <Credibilidad />
        <Servicios />
        <ProcesoContratacion />
        <GaleriaVideos />
        <Testimonios />
        <CTAOptimizado />
    </div>
);

export default Contrataciones;
