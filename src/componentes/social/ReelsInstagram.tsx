'use client';

import React, { useState } from 'react';
import { Eye, Instagram } from 'lucide-react';
import { datos } from '../../contenido/reels';

// Reels de Instagram, igual que en VentaDeAcordeones: miniatura local y el
// reproductor de Instagram solo se carga al hacer clic. Los datos los genera
// scripts/actualizar-reels.mjs; sin datos, no se muestra nada.

const fmt = (n: number | null) =>
  n == null ? '' : n >= 1000 ? `${(n / 1000).toFixed(n >= 10000 ? 0 : 1)}K` : String(n);

const ReelsInstagram: React.FC<{ limite?: number }> = ({ limite = 8 }) => {
  const [activo, setActivo] = useState<string | null>(null);
  const reels = datos.reels.filter((r) => r.miniatura).slice(0, limite);
  if (!reels.length) return null;

  return (
    <div className="mt-10">
      <div className="mb-5 flex items-center justify-between gap-4">
        <p className="flex items-center gap-2 text-sm text-hueso-tenue">
          <Instagram size={16} className="text-oro" aria-hidden="true" /> @{datos.perfil}
        </p>
        <a
          href={`https://www.instagram.com/${datos.perfil}/`}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-full border border-[color:var(--linea-fuerte)] px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-hueso transition-colors hover:border-oro hover:text-oro"
        >
          Seguir
        </a>
      </div>
      <div className="reels-pista">
        {reels.map((r) => (
          <article key={r.codigo} className="reel">
            {activo === r.codigo ? (
              <iframe
                src={`https://www.instagram.com/reel/${r.codigo}/embed/`}
                title={r.titulo || 'Reel de Instagram'}
                allow="autoplay; encrypted-media"
                loading="lazy"
                scrolling="no"
              />
            ) : (
              <button
                type="button"
                className="reel-boton"
                aria-label={`Reproducir: ${r.titulo || 'reel'}`}
                onClick={(e) => {
                  // El video dentro del embed de Instagram mide 229 px de ancho.
                  const tarjeta = e.currentTarget.parentElement as HTMLElement | null;
                  tarjeta?.style.setProperty('--esc', String(tarjeta.getBoundingClientRect().width / 229));
                  setActivo(r.codigo);
                }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={r.miniatura!} alt={r.titulo || 'Reel de Jesús González'} loading="lazy" width={540} height={960} />
                <span className="reel-play" aria-hidden="true">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M8 5.5v13l11-6.5z" />
                  </svg>
                </span>
                {r.vistas ? (
                  <span className="reel-vistas">
                    <Eye size={12} /> {fmt(r.vistas)}
                  </span>
                ) : null}
                {r.titulo ? <span className="reel-texto">{r.titulo}</span> : null}
              </button>
            )}
          </article>
        ))}
      </div>
    </div>
  );
};

export default ReelsInstagram;
