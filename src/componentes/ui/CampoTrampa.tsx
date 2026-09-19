'use client';

import React, { useEffect, useRef } from 'react';
import { CAMPO_TRAMPA, type SenalesAntiBot } from '../../utilidades/leads';

/**
 * Campo trampa (honeypot) de los formularios de leads: fuera de la
 * pantalla, sin foco, sin autocompletar y oculto a lectores de pantalla.
 * No cambia el aspecto del formulario. Una persona nunca lo llena; un bot
 * que rellena todo, sí.
 */
const CampoTrampa: React.FC = () => (
  <div
    aria-hidden="true"
    style={{
      position: 'absolute',
      left: '-10000px',
      width: 1,
      height: 1,
      overflow: 'hidden',
    }}
  >
    <label>
      Sitio web
      <input
        type="text"
        name={CAMPO_TRAMPA}
        tabIndex={-1}
        autoComplete="off"
        defaultValue=""
      />
    </label>
  </div>
);

/**
 * Anota cuándo se montó el formulario y devuelve una función que, al
 * enviar, junta las señales anti-bot para enviarLead().
 */
export function useAntiBot(): (form: HTMLFormElement) => SenalesAntiBot {
  const montadoEn = useRef(0);
  useEffect(() => {
    montadoEn.current = Date.now();
  }, []);
  return (form) => ({
    trampa: String(new FormData(form).get(CAMPO_TRAMPA) ?? ''),
    montadoEn: montadoEn.current,
  });
}

export default CampoTrampa;
