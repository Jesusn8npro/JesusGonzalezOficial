/** @type {import('next').NextConfig} */
const nextConfig = {
  // Oculta el indicador "N" de desarrollo de Next.js en la esquina.
  devIndicators: false,
  // Sin cabecera «X-Powered-By: Next.js».
  poweredByHeader: false,
  eslint: {
    // El typecheck de `next build` es la puerta principal. ESLint se
    // mantiene disponible vía `npm run lint` pero no bloquea el build
    // (la config de Next requiere plugins extra del ecosistema ESLint).
    ignoreDuringBuilds: true,
  },
  images: {
    formats: ['image/webp'],
    minimumCacheTTL: 2678400,
    // Anchos típicos del layout: móvil colombiano dominante + breakpoints
    // del diseño (max-w-md/lg, grids de 2-4 columnas, hero a pantalla).
    deviceSizes: [360, 414, 640, 768, 1024, 1240, 1536, 1920],
    imageSizes: [132, 200, 300, 420, 560],
    // El optimizador aceptaba cualquier calidad (1-100) y cualquier query:
    // cada combinación era trabajo de sharp y un archivo nuevo en disco.
    // Solo la calidad que usa el sitio (la de por defecto) y solo las
    // imágenes de /public que se optimizan, sin query. Si algún día se
    // importan imágenes estáticas, añadir /_next/static/media/**.
    qualities: [75],
    localPatterns: [
      { pathname: '/Imagenes/**', search: '' },
      // Codificada: Next compara contra el pathname de la URL (%20).
      { pathname: '/Logo%20Jesus%20Gonzalez.png', search: '' },
    ],
    // Tope de la caché de imágenes (por defecto, el 50 % del disco libre).
    // Hoy todas las variantes posibles (10 imágenes × 13 anchos × 2
    // formatos) suman ~13 MB; al pasarse, se borran las más viejas.
    maximumDiskCacheSize: 50 * 1024 * 1024,
  },
  async headers() {
    // Sin Content-Security-Policy a propósito: Google Ads usa dominios
    // google.<país> imposibles de enumerar con certeza y las etiquetas que
    // se guardan desde /admin/etiquetas pueden cargar cualquier origen. Una
    // CSP incompleta rompería la medición sin avisar.
    return [
      {
        source: '/:path*',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
          // 1 año. Sin includeSubDomains/preload hasta confirmar que todos
          // los subdominios del dominio sirven HTTPS.
          { key: 'Strict-Transport-Security', value: 'max-age=31536000' },
        ],
      },
    ];
  },
  async redirects() {
    return [
      {
        source: '/jesus-gonzalez',
        destination: '/contrataciones',
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
