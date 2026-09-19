// Captura de leads — punto único de envío.
// Postea al webhook (n8n) y, si Supabase está configurado, además
// guarda el lead en la base de datos (alimenta el panel /admin).

import { supabaseConfigurado } from './supabase/config';

const WEBHOOK_LEADS =
  process.env.NEXT_PUBLIC_WEBHOOK_LEADS ||
  'https://velostrategix-n8n.lnrubg.easypanel.host/webhook/whatsapp';

export interface Lead {
  nombreCompleto?: string;
  numeroWhatsapp?: string;
  tipoEvento?: string;
  fechaEvento?: string;
  ciudadEvento?: string;
  mensaje?: string;
  origen?: string; // p.ej. 'cotizador_rapido' | 'formulario_contacto'
}

/** Campo trampa (honeypot): invisible para personas, los bots lo llenan. */
export const CAMPO_TRAMPA = 'sitio_web';
/** Menos que esto entre que aparece el formulario y el envío = bot. */
const MIN_MS_LLENADO = 3000;

/** Señales anti-bot que recoge cada formulario (ver ui/CampoTrampa). */
export interface SenalesAntiBot {
  /** Lo que haya en el campo trampa. */
  trampa: string;
  /** Date.now() de cuando se montó el formulario (0 = desconocido). */
  montadoEn: number;
}

function pareceBot({ trampa, montadoEn }: SenalesAntiBot): boolean {
  return trampa.trim() !== '' || Date.now() - montadoEn < MIN_MS_LLENADO;
}

/** Recorta a los largos máximos de leads (migración 0002) sin partir emojis. */
function corta(v: string | undefined, max: number): string | null {
  return v ? Array.from(v).slice(0, max).join('') : null;
}

/**
 * Envía el lead (best-effort, no bloquea la UX). Nunca lanza:
 * si falla el webhook, el flujo de WhatsApp debe continuar igual.
 * Si parece un bot, no envía nada (en silencio: el formulario sigue igual).
 */
export async function enviarLead(
  lead: Lead,
  antiBot?: SenalesAntiBot,
): Promise<void> {
  if (antiBot && pareceBot(antiBot)) return;

  // 1) Webhook n8n (best-effort)
  try {
    await fetch(WEBHOOK_LEADS, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        ...lead,
        fechaRegistro: new Date().toISOString(),
      }),
      keepalive: true,
    });
  } catch {
    /* sin red / webhook caído: continuamos con WhatsApp igualmente */
  }

  // 2) Supabase (best-effort, solo navegador, si está configurado)
  if (supabaseConfigurado && typeof window !== 'undefined') {
    try {
      const { crearClienteNavegador } = await import('./supabase/cliente');
      await crearClienteNavegador()
        .from('leads')
        .insert({
          nombre: corta(lead.nombreCompleto, 120),
          whatsapp: corta(lead.numeroWhatsapp, 20),
          tipo_evento: corta(lead.tipoEvento, 60),
          ciudad: corta(lead.ciudadEvento, 120),
          fecha_evento: lead.fechaEvento ? lead.fechaEvento : null,
          mensaje: corta(lead.mensaje, 4000),
          origen: corta(lead.origen, 60),
        });
    } catch {
      /* RLS/red: el lead ya salió por webhook, no bloqueamos al usuario */
    }
  }
}
