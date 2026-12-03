'use client';

import React, { useState } from 'react';

/**
 * Videos de TikTok en fachada: se ve una tarjeta y el reproductor de TikTok
 * solo se carga al tocarla (nada de terceros en la carga inicial).
 */
const VideosTikTok: React.FC<{ enlaces: string[] }> = ({ enlaces }) => {
  const [activos, setActivos] = useState<string[]>([]);
  const videos = enlaces
    .map((url) => ({ url, id: url.match(/\/video\/(\d+)/)?.[1] }))
    .filter((v): v is { url: string; id: string } => Boolean(v.id));
  if (!videos.length) return null;

  return (
    <div className="reels-pista">
      {videos.map((v, i) => (
        <article key={v.id} className="reel">
          {activos.includes(v.id) ? (
            <iframe
              src={`https://www.tiktok.com/embed/v2/${v.id}`}
              title={`Video ${i + 1} del Acordeón 360 en TikTok`}
              allow="autoplay; encrypted-media; fullscreen"
              loading="lazy"
              className="reel-tiktok"
            />
          ) : (
            <button
              type="button"
              className="reel-boton reel-boton--vacio"
              aria-label={`Reproducir el video ${i + 1} de TikTok`}
              onClick={() => setActivos((a) => [...a, v.id])}
            >
              <span className="reel-play" aria-hidden="true">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M8 5.5v13l11-6.5z" />
                </svg>
              </span>
              <span className="reel-texto">Ver en TikTok</span>
            </button>
          )}
        </article>
      ))}
    </div>
  );
};

export default VideosTikTok;
