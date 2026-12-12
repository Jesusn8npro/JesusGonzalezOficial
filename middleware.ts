import { NextResponse, type NextRequest } from 'next/server';
import { createServerClient } from '@supabase/ssr';

// /gestion (la muestra para AFO) está CERRADA: responde 404 a todo el mundo.
// Solo se abre para quien llegue con la clave que el dueño del sitio define
// en la variable de entorno GESTION_CLAVE (nunca en el código):
//   /gestion?clave=<valor>  → guarda una cookie y deja pasar.
// Sin esa variable, la sección queda inaccesible, PDF incluido.
const COOKIE_GESTION = 'gestion_acceso';

function protegerGestion(req: NextRequest) {
  const clave = process.env.GESTION_CLAVE?.trim();
  const noExiste = () => new NextResponse('No encontrado', { status: 404 });
  if (!clave) return noExiste();

  if (req.cookies.get(COOKIE_GESTION)?.value === clave) return NextResponse.next();

  if (req.nextUrl.searchParams.get('clave') === clave) {
    const limpia = req.nextUrl.clone();
    limpia.searchParams.delete('clave');
    const res = NextResponse.redirect(limpia);
    res.cookies.set(COOKIE_GESTION, clave, {
      httpOnly: true,
      sameSite: 'lax',
      secure: req.nextUrl.protocol === 'https:',
      path: '/gestion',
      maxAge: 60 * 60 * 24 * 30,
    });
    return res;
  }
  return noExiste();
}

// Protege /admin/*: exige sesión. /admin/login queda libre.
// Si Supabase no está configurado, no bloquea (el layout muestra el aviso).
export async function middleware(req: NextRequest) {
  const path = req.nextUrl.pathname;
  if (path === '/gestion' || path.startsWith('/gestion/')) return protegerGestion(req);

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) return NextResponse.next();

  let res = NextResponse.next({ request: req });

  const supabase = createServerClient(url, key, {
    cookies: {
      getAll() {
        return req.cookies.getAll();
      },
      setAll(items) {
        items.forEach(({ name, value }) => req.cookies.set(name, value));
        res = NextResponse.next({ request: req });
        items.forEach(({ name, value, options }) =>
          res.cookies.set(name, value, options),
        );
      },
    },
  });

  const {
    data: { user },
  } = await supabase.auth.getUser();

  const enLogin = path === '/admin/login';

  if (!user && !enLogin) {
    const to = req.nextUrl.clone();
    to.pathname = '/admin/login';
    return NextResponse.redirect(to);
  }
  if (user && enLogin) {
    const to = req.nextUrl.clone();
    to.pathname = '/admin';
    return NextResponse.redirect(to);
  }

  return res;
}

export const config = {
  // Solo corre en /admin y /gestion → cero overhead en el sitio público.
  matcher: ['/admin/:path*', '/gestion', '/gestion/:path*'],
};
