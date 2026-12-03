'use client';

import React, { useEffect, useRef } from 'react';

/**
 * Polvo dorado en suspensión, como el que se ve en el haz de un reflector.
 * Canvas 2D liviano: se pausa fuera de pantalla y con la pestaña oculta, y
 * con «reducir movimiento» pinta un solo cuadro quieto.
 */
const Particulas: React.FC<{
  className?: string;
  densidad?: number;
  /** Fuerza los colores de fondo oscuro aunque el sitio esté en claro. */
  siempreOscuro?: boolean;
  /** Se queda fijo en la pantalla: el polvo acompaña todo el recorrido de la página. */
  fijo?: boolean;
}> = ({ className = '', densidad = 1, siempreOscuro = false, fijo = false }) => {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const lienzo = ref.current;
    const ctx = lienzo?.getContext('2d');
    if (!lienzo || !ctx) return;

    const quieto = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let ancho = 0;
    let alto = 0;
    let cuadro = 0;
    let visible = true;

    type Mota = { x: number; y: number; r: number; vx: number; vy: number; fase: number; brillo: number };
    let motas: Mota[] = [];

    const crear = (): Mota => {
      // Pocas motas grandes y desenfocadas (cerca) y muchas finas (lejos).
      const cerca = Math.random() < 0.12;
      return {
        x: Math.random() * ancho,
        y: Math.random() * alto,
        r: cerca ? 2.4 + Math.random() * 3 : 0.6 + Math.random() * 1.2,
        vx: (Math.random() - 0.5) * 0.12,
        vy: -(0.05 + Math.random() * (cerca ? 0.22 : 0.14)),
        fase: Math.random() * Math.PI * 2,
        brillo: cerca ? 0.14 + Math.random() * 0.14 : 0.4 + Math.random() * 0.55,
      };
    };

    const medir = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      ancho = lienzo.clientWidth;
      alto = lienzo.clientHeight;
      lienzo.width = Math.round(ancho * dpr);
      lienzo.height = Math.round(alto * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const cuantas = Math.round(Math.min(150, (ancho * alto) / 8500) * densidad);
      motas = Array.from({ length: cuantas }, crear);
    };

    const pintar = (t: number) => {
      ctx.clearRect(0, 0, ancho, alto);
      // Sobre fondo claro el polvo es oro viejo y más marcado, para que se lea.
      const claro = !siempreOscuro && document.documentElement.dataset.tema === 'claro';
      for (const m of motas) {
        if (!quieto) {
          m.x += m.vx + Math.sin(t / 2600 + m.fase) * 0.06;
          m.y += m.vy;
          if (m.y < -8) {
            m.y = alto + 8;
            m.x = Math.random() * ancho;
          }
          if (m.x < -8) m.x = ancho + 8;
          if (m.x > ancho + 8) m.x = -8;
        }
        const titila = 0.65 + 0.35 * Math.sin(t / 900 + m.fase);
        ctx.globalAlpha = Math.min(m.brillo * titila * (claro ? 1.5 : 1), 1);
        ctx.fillStyle = claro ? (m.r > 2 ? '#b8962f' : '#8f6f17') : m.r > 2 ? '#f3dfa6' : '#ecd08a';
        ctx.beginPath();
        ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    };

    const ciclo = (t: number) => {
      pintar(t);
      cuadro = requestAnimationFrame(ciclo);
    };
    const arrancar = () => {
      cancelAnimationFrame(cuadro);
      if (quieto) pintar(0);
      else if (visible && !document.hidden) cuadro = requestAnimationFrame(ciclo);
    };

    medir();
    arrancar();

    const alRedimensionar = new ResizeObserver(() => {
      medir();
      arrancar();
    });
    alRedimensionar.observe(lienzo);
    const alVer = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      arrancar();
    });
    alVer.observe(lienzo);
    document.addEventListener('visibilitychange', arrancar);

    return () => {
      cancelAnimationFrame(cuadro);
      alRedimensionar.disconnect();
      alVer.disconnect();
      document.removeEventListener('visibilitychange', arrancar);
    };
  }, [densidad, siempreOscuro]);

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      className={`particulas pointer-events-none h-full w-full ${fijo ? 'particulas-fijas fixed inset-0 z-30' : 'absolute inset-0'} ${className}`}
    />
  );
};

export default Particulas;
