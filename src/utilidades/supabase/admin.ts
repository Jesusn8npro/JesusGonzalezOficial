// Guardia del panel admin (solo servidor). Falla cerrado: si ADMIN_EMAIL
// está vacía, nadie es admin.

import { ADMIN_EMAIL, supabaseConfigurado } from './config';
import { crearClienteServidor } from './servidor';

/** ¿Es el correo del admin? Sin ADMIN_EMAIL configurada: nunca. */
export function esCorreoAdmin(email: string | null | undefined): boolean {
  const admin = ADMIN_EMAIL.trim().toLowerCase();
  return admin !== '' && (email ?? '').trim().toLowerCase() === admin;
}

export type Denegado = { ok: false; error: string };

/**
 * Va al inicio de CADA server action de /admin: el middleware y el layout
 * no las protegen, se pueden invocar con un POST directo. Devuelve null si
 * quien llama es el admin; si no, el resultado de error que hay que devolver.
 */
export async function exigirAdmin(): Promise<Denegado | null> {
  const denegado: Denegado = {
    ok: false,
    error: 'No autorizado: entra con la cuenta del admin.',
  };
  if (!supabaseConfigurado) return denegado;
  try {
    const supabase = await crearClienteServidor();
    const {
      data: { user },
    } = await supabase.auth.getUser();
    return user && esCorreoAdmin(user.email) ? null : denegado;
  } catch {
    return denegado;
  }
}
