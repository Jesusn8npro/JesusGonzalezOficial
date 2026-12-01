'use client';

import { useEffect } from 'react';
import Script from 'next/script';
import { usePathname } from 'next/navigation';
import InicializadorEtiquetas from './InicializadorEtiquetas';

// true en cuanto este documento cargó la medición (se vio una página pública).
let medicionCargada = false;

/**
 * Medición (GA4, Google Ads, Clarity y etiquetas guardadas) SOLO en el sitio
 * público: en /admin no se carga nada, así Clarity no graba los nombres,
 * teléfonos y mensajes de los leads, ni corre ningún tercero junto a la
 * sesión del admin.
 *
 * gtag.js y Clarity van con lazyOnload (tras el load, en tiempo libre) para
 * no competir con la carga. gtag() y gtag_report_conversion son diminutas y
 * van afterInteractive: lo que se registre antes de que llegue gtag.js queda
 * en cola en dataLayer, así no se pierden conversiones.
 */
export default function ScriptsMedicion() {
  const ruta = usePathname();
  // /gestion es una app privada aparte: tampoco se mide.
  const enAdmin =
    ruta === '/admin' ||
    ruta.startsWith('/admin/') ||
    ruta === '/gestion' ||
    ruta.startsWith('/gestion/');

  useEffect(() => {
    if (!enAdmin) medicionCargada = true;
    // Entrar a /admin sin recargar (p. ej. con «atrás») con la medición ya
    // cargada en esta página: se recarga para que /admin quede limpio.
    else if (medicionCargada) window.location.reload();
  }, [enAdmin]);

  if (enAdmin) return null;

  return (
    <>
      {/* Google tag (gtag.js) */}
      <Script
        src="https://www.googletagmanager.com/gtag/js?id=G-HX4CNELDGR"
        strategy="lazyOnload"
      />
      <Script id="gtag-init" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag() { dataLayer.push(arguments); }
          gtag('js', new Date());

          gtag('config', 'G-HX4CNELDGR');
        `}
      </Script>
      <Script id="gtag-conversion" strategy="afterInteractive">
        {`
          function gtag_report_conversion(url) {
            var callback = function () {
              if (typeof (url) != 'undefined') {
                window.location = url;
              }
            };
            gtag('event', 'conversion', {
              'send_to': 'AW-17235584981/BRKXCPmspcobENXPyJpA',
              'value': 30000.0,
              'currency': 'COP',
              'event_callback': callback
            });
            return false;
          }
        `}
      </Script>
      {/* Microsoft Clarity */}
      <Script id="ms-clarity" strategy="lazyOnload">
        {`
          (function (c, l, a, r, i, t, y) {
            c[a] = c[a] || function () { (c[a].q = c[a].q || []).push(arguments) };
            t = l.createElement(r); t.async = 1; t.src = "https://www.clarity.ms/tag/" + i;
            y = l.getElementsByTagName(r)[0]; y.parentNode.insertBefore(t, y);
          })(window, document, "clarity", "script", "upoa7lbpdr");
        `}
      </Script>
      <InicializadorEtiquetas />
    </>
  );
}
