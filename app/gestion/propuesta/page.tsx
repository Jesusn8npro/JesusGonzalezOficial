import Link from 'next/link';
import {
  Bus,
  CalendarDays,
  FileText,
  Globe,
  LayoutDashboard,
  Newspaper,
  Server,
  HandCoins,
  Wallet,
  Clock,
  ListChecks,
  PieChart,
  Users,
  ShieldCheck,
  Smartphone,
  Sparkles,
  ArrowRight,
  Check,
} from 'lucide-react';
import FondoEscena from '../../../src/componentes/ui/FondoEscena';
import { OFERTA } from '../../../src/gestion/oferta';
import { pesos } from '../../../src/gestion/calculos';

const MODULOS = [
  {
    Icono: CalendarDays,
    titulo: 'Calendario de shows',
    texto:
      'Todas las fechas de todas tus agrupaciones en un solo calendario. Avisa si una agrupación queda con dos shows el mismo día.',
  },
  {
    Icono: Globe,
    titulo: 'Sitio web con tu catálogo de artistas',
    texto:
      'Una página pública que muestra qué es AFO, sus servicios y cada artista con fotos y videos. El cliente pide la cotización ahí y te llega a la app, a nombre de esa agrupación.',
  },
  {
    Icono: Bus,
    titulo: 'Logística de cada evento',
    texto:
      'Transporte, hora de salida, horas de viaje, hotel, vestuario, observaciones y viáticos por persona, con la lista de quienes viajan.',
  },
  {
    Icono: FileText,
    titulo: 'Cotizaciones con seguimiento',
    texto:
      'Cada propuesta queda como pendiente, en análisis, aprobada o rechazada. Al aprobarla se convierte sola en show confirmado.',
  },
  {
    Icono: HandCoins,
    titulo: 'Adelantos sin enredos',
    texto:
      'Registras el adelanto en diez segundos y el sistema lo descuenta solo en el siguiente pago de ese músico.',
  },
  {
    Icono: Wallet,
    titulo: 'Nómina por show',
    texto:
      'Cada show realizado suma a lo que se le debe a cada músico según su tarifa. Ves el neto a pagar y dejas registro del pago.',
  },
  {
    Icono: PieChart,
    titulo: 'Tu plata, clara',
    texto:
      'Cuánto entró, cuánto salió y cuánto te queda cada mes. Cuánto te deben los clientes y cuánto deja cada agrupación.',
  },
  {
    Icono: Sparkles,
    titulo: 'Asistente con inteligencia artificial',
    texto:
      'Te ayuda a manejar toda tu información: revisa tus shows, pagos y cuentas, y te dice qué cobrar, qué agrupación deja más, dónde se te va la plata y qué mejorar.',
  },
  {
    Icono: Users,
    titulo: 'Ficha de cada integrante',
    texto:
      'Nombre completo, número de cédula, teléfono, instrumento o cargo, tarifa y datos para pagarle, incluidos asistentes y conductores. Todo a la mano para contratos, viajes y pagos, y ves cuánto se le debe a cada uno.',
  },
  {
    Icono: Newspaper,
    titulo: 'Artículos y comunicados',
    texto:
      'Una sección en tu sitio para publicar noticias, lanzamientos y comunicados oficiales de AFO y de tus artistas, preparados para que Google los encuentre.',
  },
];

const ROLES = [
  {
    quien: 'Tú y tu equipo',
    que: 'Ustedes cargan y manejan toda la información, a su ritmo: shows, cotizaciones, pagos, nómina e integrantes. Tienes un tablero donde ves todo y decides quién de tu equipo entra y qué puede ver.',
  },
  {
    quien: `${OFERTA.presentadoPor}`,
    que: 'Yo me encargo de que la plataforma funcione: el código, el servidor y que todo corra en orden. No cargo shows ni saco nóminas; eso lo hace tu empresa. Tampoco entro a tu información, a menos que tú me lo pidas para revisar algo.',
  },
  {
    quien: 'Road manager (opcional)',
    que: 'Solo ve los shows y registra los gastos del viaje. No ve nóminas ni utilidades.',
  },
  {
    quien: 'Músicos (opcional, más adelante)',
    que: 'Cada uno ve sus fechas, lo que se le debe y sus pagos.',
  },
];

const ENTREGA = [
  'Sitio web público de AFO con el catálogo de artistas, fotos, videos y cotización por artista',
  'Dominio propio de AFO, incluido',
  'Plataforma de administración en el mismo dominio, con usuario y contraseña',
  'Todo listo para que cargues tu información a tu ritmo: artistas, integrantes con sus cédulas, tarifas y shows',
  'Sección de artículos y comunicados en tu sitio, preparada para aparecer en Google',
  'Asistente con inteligencia artificial que te ayuda a manejar tu información',
  'Servidor y base de datos independientes, incluidos y a tu nombre, con copia de seguridad diaria',
  'Notificaciones de lo importante: solicitudes nuevas, shows cercanos, saldos y pagos pendientes',
  'Videos explicativos que muestran cómo se usa cada parte',
  'Capacitación para ti y tu equipo',
];

const FUTURO = [
  'Agente de WhatsApp que responde cotizaciones y avisa a músicos y clientes',
  'Portal del músico: fechas y pagos desde su celular',
  'Cotización y comprobante de pago en PDF con tu logo',
  'Contratos con firma digital',
  'Reporte anual para el contador',
];

const VENTAJAS = [
  {
    tema: 'Cotizaciones',
    antes: 'Llegan por WhatsApp, se pierden en el chat y nadie sabe cuáles siguen sin respuesta.',
    ahora: 'Llegan desde tu sitio web, a nombre del artista, y ves cuáles están pendientes y cuánta plata hay en juego.',
  },
  {
    tema: 'Fechas',
    antes: 'La agenda está en un cuaderno o en la cabeza; a veces se ofrece una fecha ya ocupada.',
    ahora: 'Un calendario con todos tus artistas que avisa si hay dos shows el mismo día.',
  },
  {
    tema: 'Pago a músicos',
    antes: 'Se hace la cuenta a mano cada vez, y los adelantos se olvidan o se discuten.',
    ahora: 'La nómina se arma sola con cada show y los adelantos se descuentan automáticamente.',
  },
  {
    tema: 'Viajes',
    antes: 'Bus, hotel, vestuario y viáticos se coordinan por mensajes sueltos.',
    ahora: 'Cada show guarda su logística y quiénes viajan; ves qué viáticos faltan por entregar.',
  },
  {
    tema: 'Tu ganancia',
    antes: 'Sabes cuánto se cobró, pero no cuánto quedó de verdad después de pagar todo.',
    ahora: 'Ves la utilidad de cada show, de cada artista y la tuya como dueño, al día.',
  },
  {
    tema: 'Cobros',
    antes: 'Los saldos de los clientes se recuerdan de memoria.',
    ahora: 'La plataforma te avisa quién te debe y cuánto, show por show.',
  },
];

const PARA_INICIAR = [
  {
    Icono: Server,
    titulo: 'Un servidor en la nube',
    texto: 'Es donde vive la plataforma y la base de datos con tu información. Se contrata a nombre de AFO y es tuyo siempre.',
  },
  {
    Icono: Globe,
    titulo: 'Un dominio',
    texto: 'La dirección de AFO en internet. En ese mismo dominio está el sitio donde te contratan y, con usuario y contraseña, tu panel de control.',
  },
  {
    Icono: FileText,
    titulo: 'Tu información',
    texto: 'Artistas, integrantes, tarifas, fotos y videos. La vas subiendo tú mismo, a tu ritmo, desde el panel.',
  },
];

const PROPIEDAD = [
  {
    quien: 'Es tuyo',
    puntos: [
      'El dominio y el servidor, a nombre de AFO',
      'Toda tu información: artistas, shows, cuentas y contactos',
      'El acceso: solo tú entras a tus cuentas y decides a quién más se lo das',
    ],
  },
  {
    quien: 'Lo administra Jesús González',
    puntos: [
      'Solo la parte técnica: configuración del servidor, el dominio y las copias de seguridad',
      'El código de la aplicación, del que conserva los derechos de autor',
      'Los cambios y mejoras: solo él modifica el código, así nadie más puede alterar la plataforma ni tocar tus cuentas por dentro',
    ],
  },
];

const GANANCIAS = [
  {
    Icono: Clock,
    titulo: 'Tiempo',
    texto: 'La nómina, las liquidaciones y la agenda se arman solas. Lo que hoy te toma una tarde de cuentas queda en un par de toques.',
  },
  {
    Icono: Wallet,
    titulo: 'Plata',
    texto: 'Ningún adelanto se queda sin descontar y ningún saldo de cliente se queda sin cobrar. Lo que se te escapaba por olvido deja de escaparse.',
  },
  {
    Icono: ListChecks,
    titulo: 'Orden',
    texto: 'Shows, cotizaciones, viajes, integrantes y pagos en un solo lugar, no repartidos entre cuadernos y chats.',
  },
  {
    Icono: PieChart,
    titulo: 'Finanzas claras',
    texto: 'Ves cuánto entró, cuánto salió y cuánto te quedó de cada show y de cada artista, sin esperar a que alguien te haga la cuenta.',
  },
  {
    Icono: ShieldCheck,
    titulo: 'Control',
    texto: 'Sabes qué está pendiente, quién hizo cada cambio y qué viene esta semana. Decides con la información al frente.',
  },
];

function Seccion({
  titulo,
  bajada,
  children,
}: {
  titulo: string;
  bajada?: string;
  children: React.ReactNode;
}) {
  return (
    <section className="division-suave py-12">
      <h2 className="font-display text-2xl font-semibold sm:text-3xl">{titulo}</h2>
      {bajada && <p className="mt-2 max-w-2xl text-hueso-tenue">{bajada}</p>}
      <div className="mt-6">{children}</div>
    </section>
  );
}

export default function Propuesta() {
  const total = OFERTA.paquete.precio;
  return (
    <div className="mx-auto max-w-3xl px-4 pb-20">
      <header className="relative isolate py-14">
        <FondoEscena siempreOscuro />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/gestion/logo-afo.jpg"
          alt="AFO · Andrés Farid Ortiz Music S.A.S"
          width={945}
          height={597}
          className="mb-8 h-28 w-auto"
        />
        <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-hueso-tenue">
          Paso 3 de 3 · Ya viste el panel y el sitio web
        </p>
        <p className="text-sm uppercase tracking-widest text-oro-claro">
          Propuesta para {OFERTA.cliente}
        </p>
        <h1 className="mt-3 font-display text-4xl font-semibold leading-tight sm:text-5xl">
          Una plataforma para manejar AFO desde un solo lugar.
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-hueso-tenue">
          Andrés, te armé una muestra para que la pruebes antes de decidir. Es un sitio web
          para AFO y, detrás, un panel donde tú llevas los shows, las cotizaciones, los pagos a
          los músicos y las cuentas de tus artistas.
        </p>
        <div className="mt-7 flex flex-wrap gap-3">
          <Link
            href="/gestion"
            className="inline-flex min-h-12 items-center gap-2 rounded-lg bg-oro px-5 font-semibold text-tinta hover:bg-oro-claro"
          >
            Probar la muestra <ArrowRight size={18} />
          </Link>
          <a
            href="#inversion"
            className="inline-flex min-h-12 items-center rounded-lg border border-[color:var(--linea-fuerte)] px-5 font-semibold hover:bg-white/5"
          >
            Ver inversión
          </a>
        </div>
        <p className="mt-4 flex items-center gap-2 text-sm text-hueso-tenue">
          <Smartphone size={16} /> La muestra trae datos de ejemplo. Ábrela en el celular y pruébalo
          todo; la versión real trabaja con tu información.
        </p>
        <p className="mt-2 text-sm text-hueso-tenue">
          Muestra en línea: <span className="font-semibold text-oro-claro">{OFERTA.urlMuestra}</span>
        </p>
      </header>

      <Seccion
        titulo="Son dos partes, en un solo dominio"
        bajada="Una la ve el público. La otra es solo tuya. Las dos ya se pueden probar."
      >
        <div className="grid gap-4 sm:grid-cols-2">
          {[
            {
              n: '1',
              Icono: Globe,
              titulo: 'Tu sitio web principal',
              texto: 'Lo que ve cualquier persona: qué es AFO, tus artistas con fotos y videos, la agenda, las noticias y el botón para pedirte cotización.',
              href: '/gestion/sitio',
              boton: 'Ver el sitio web',
            },
            {
              n: '2',
              Icono: LayoutDashboard,
              titulo: 'Tu panel de administración',
              texto: 'Donde entras tú con contraseña a manejar shows, cotizaciones, pagos a músicos, viajes, cuentas y lo que se publica en el sitio.',
              href: '/gestion',
              boton: 'Entrar al panel',
            },
          ].map((p) => (
            <div
              key={p.n}
              className="g-tarjeta flex flex-col rounded-[var(--radius-tarjeta)] border border-oro/40 bg-tinta-2 p-6"
            >
              <div className="flex items-center justify-between">
                <span className="flex size-10 items-center justify-center rounded-full bg-oro font-display text-lg font-semibold text-tinta">
                  {p.n}
                </span>
                <p.Icono size={26} className="text-oro-claro" aria-hidden="true" />
              </div>
              <h3 className="mt-4 font-display text-xl font-semibold">{p.titulo}</h3>
              <p className="mt-2 flex-1 text-sm text-hueso-tenue">{p.texto}</p>
              <Link
                href={p.href}
                className="mt-5 inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-[color:var(--linea-fuerte)] px-4 text-sm font-semibold hover:bg-white/5"
              >
                {p.boton} <ArrowRight size={16} />
              </Link>
            </div>
          ))}
        </div>
        <p className="mt-4 text-sm text-hueso-tenue">
          Se conectan solas: la cotización que alguien pide en el sitio te llega al panel, y lo que
          publicas en el panel aparece en el sitio.
        </p>
      </Seccion>

      <Seccion
        titulo="Lo que resuelve"
        bajada="Hoy esa información vive en cuadernos, chats de WhatsApp y la memoria. Cuando se cruzan fechas, adelantos y pagos, alguien termina perdiendo plata."
      >
        <ul className="grid gap-3 sm:grid-cols-2">
          {[
            'Saber en segundos cuánto le debes a cada músico',
            'Que ningún adelanto se quede sin descontar',
            'Saber qué clientes te deben saldo',
            'No ofrecer una fecha que ya está ocupada',
            'Saber qué cotizaciones siguen sin respuesta',
            'Ver cuánto deja de verdad cada show',
          ].map((t) => (
            <li key={t} className="flex gap-2.5 text-hueso">
              <Check size={18} className="mt-0.5 shrink-0 text-oro-claro" /> {t}
            </li>
          ))}
        </ul>
      </Seccion>

      <Seccion titulo="Lo que vas a poder hacer">
        <div className="grid gap-3 sm:grid-cols-2">
          {MODULOS.map(({ Icono, titulo, texto }) => (
            <div
              key={titulo}
              className="rounded-[var(--radius-tarjeta)] border border-[color:var(--linea)] bg-tinta-2 p-5"
            >
              <Icono size={22} className="text-oro-claro" />
              <h3 className="mt-3 font-semibold">{titulo}</h3>
              <p className="mt-1 text-sm text-hueso-tenue">{texto}</p>
            </div>
          ))}
        </div>
      </Seccion>

      <Seccion
        titulo="Las ventajas, punto por punto"
        bajada="Cómo se maneja hoy cada cosa y cómo queda con la plataforma."
      >
        <div className="space-y-3">
          {VENTAJAS.map((v) => (
            <div
              key={v.tema}
              className="g-tarjeta rounded-[var(--radius-tarjeta)] border border-[color:var(--linea)] bg-tinta-2 p-5"
            >
              <h3 className="font-display text-lg font-semibold text-oro-claro">{v.tema}</h3>
              <div className="mt-3 grid gap-4 sm:grid-cols-2">
                <p className="text-sm text-hueso-tenue">
                  <span className="mb-1 block text-xs uppercase tracking-wide text-rose-300">Hoy</span>
                  {v.antes}
                </p>
                <p className="text-sm text-hueso">
                  <span className="mb-1 block text-xs uppercase tracking-wide text-emerald-400">
                    Con la plataforma
                  </span>
                  {v.ahora}
                </p>
              </div>
            </div>
          ))}
        </div>
      </Seccion>

      <Seccion
        titulo="Control de tu plata"
        bajada="Cada peso que entra o sale queda atado a un show, a un músico o a un gasto. Con eso el sistema arma las cuentas solo."
      >
        <div className="rounded-[var(--radius-tarjeta)] border border-[color:var(--linea)] bg-tinta-2 p-5 text-sm">
          <p className="mb-3 text-xs uppercase tracking-wide text-hueso-tenue">
            Ejemplo: liquidación de un show
          </p>
          {[
            ['Valor del show', '$11.000.000'],
            ['Nómina de 5 músicos', '− $2.750.000'],
            ['Hotel y transporte', '− $2.300.000'],
          ].map(([a, b]) => (
            <div key={a} className="flex justify-between py-1 text-hueso-tenue">
              <span>{a}</span>
              <span className="tabular-nums">{b}</span>
            </div>
          ))}
          <div className="mt-2 flex justify-between border-t border-[color:var(--linea)] pt-2 text-base font-semibold">
            <span>Te queda</span>
            <span className="tabular-nums text-emerald-400">$5.950.000</span>
          </div>
        </div>
        <p className="mt-3 text-sm text-hueso-tenue">
          Lo mismo por mes y por agrupación: lo que entró, lo que salió en nómina, adelantos y
          gastos, y lo que te queda libre.
        </p>
      </Seccion>

      <Seccion
        titulo="Quién maneja qué"
        bajada="Tu empresa maneja la información. Yo me encargo de que la plataforma funcione."
      >
        <div className="space-y-3">
          {ROLES.map((r) => (
            <div
              key={r.quien}
              className="rounded-[var(--radius-tarjeta)] border border-[color:var(--linea)] bg-tinta-2 p-5"
            >
              <h3 className="font-semibold">{r.quien}</h3>
              <p className="mt-1 text-sm text-hueso-tenue">{r.que}</p>
            </div>
          ))}
        </div>
        <p className="mt-4 flex gap-2.5 text-sm text-hueso-tenue">
          <ShieldCheck size={18} className="mt-0.5 shrink-0 text-oro-claro" />
          Cada cambio en pagos, adelantos y nóminas queda registrado con fecha y usuario. Todo
          queda a tu nombre: servidor propio y base de datos independiente, con copia de seguridad
          diaria. La información la cargas y la manejas tú.
        </p>
      </Seccion>

      <Seccion
        titulo="Qué necesitamos para iniciar"
        bajada="Tres cosas. El servidor y el dominio van incluidos en la inversión y quedan a tu nombre."
      >
        <div className="grid gap-3 sm:grid-cols-3">
          {PARA_INICIAR.map(({ Icono, titulo, texto }) => (
            <div
              key={titulo}
              className="g-tarjeta rounded-[var(--radius-tarjeta)] border border-[color:var(--linea)] bg-tinta-2 p-5"
            >
              <Icono size={22} className="text-oro-claro" />
              <h3 className="mt-3 font-semibold">{titulo}</h3>
              <p className="mt-1 text-sm text-hueso-tenue">{texto}</p>
            </div>
          ))}
        </div>

        <h3 className="mt-8 font-semibold">Un solo dominio para todo</h3>
        <p className="mt-2 text-sm text-hueso-tenue">
          En la misma dirección el público ve tus artistas y te pide cotización, y tú entras a tu
          panel para manejar shows, pagos y cuentas. No hay dos sistemas que cuadrar.
        </p>

        <h3 className="mt-8 font-semibold">De quién es cada cosa</h3>
        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          {PROPIEDAD.map((p) => (
            <div
              key={p.quien}
              className="rounded-[var(--radius-tarjeta)] border border-[color:var(--linea)] bg-tinta-2 p-5"
            >
              <h4 className="font-display text-lg font-semibold text-oro-claro">{p.quien}</h4>
              <ul className="mt-3 space-y-2 text-sm text-hueso-tenue">
                {p.puntos.map((x) => (
                  <li key={x} className="flex gap-2">
                    <Check size={16} className="mt-0.5 shrink-0 text-oro-claro" /> {x}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <p className="mt-4 text-sm text-hueso-tenue">
          En corto: la información es tuya y la maneja tu empresa. Yo respondo por el código y
          por que la plataforma funcione.
        </p>
      </Seccion>

      <Seccion
        titulo={`Qué recibes en ${OFERTA.paquete.dias} días`}
        bajada={`La plataforma funcionando en tu dominio, ${OFERTA.paquete.dias} días después de arrancar.`}
      >
        <ul className="space-y-3">
          {ENTREGA.map((e) => (
            <li key={e} className="flex gap-2.5">
              <Check size={18} className="mt-0.5 shrink-0 text-oro-claro" /> {e}
            </li>
          ))}
        </ul>
        <h3 className="mt-8 font-semibold">Más adelante, si quieres subir de nivel</h3>
        <ul className="mt-3 grid gap-2 text-sm text-hueso-tenue sm:grid-cols-2">
          {FUTURO.map((m) => (
            <li key={m} className="flex gap-2">
              <span className="text-oro-claro">+</span> {m}
            </li>
          ))}
        </ul>
        <p className="mt-3 text-sm text-hueso-tenue">
          Estas mejoras no van en el paquete inicial; se cotizan cuando las quieras.
        </p>
      </Seccion>

      <Seccion
        titulo="Lo que ganas con esta inversión"
        bajada="Más que una página y un programa: es dejar de perder tiempo y plata en lo que hoy se hace a mano."
      >
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {GANANCIAS.map(({ Icono, titulo, texto }) => (
            <div
              key={titulo}
              className="g-tarjeta rounded-[var(--radius-tarjeta)] border border-[color:var(--linea)] bg-tinta-2 p-5"
            >
              <Icono size={22} className="text-oro-claro" />
              <h3 className="mt-3 font-display text-lg font-semibold">{titulo}</h3>
              <p className="mt-1 text-sm text-hueso-tenue">{texto}</p>
            </div>
          ))}
        </div>
      </Seccion>

      <section id="inversion" className="division-suave scroll-mt-6 py-12">
        <h2 className="font-display text-2xl font-semibold sm:text-3xl">Inversión</h2>
        <p className="mt-2 max-w-2xl text-hueso-tenue">
          Primero lo que recibes; el valor va al final de cada bloque.
        </p>

        <div className="mt-6 rounded-[var(--radius-grande)] border border-oro/50 bg-tinta-2 p-6">
          <p className="text-sm font-semibold uppercase tracking-wide text-oro-claro">
            La plataforma completa
          </p>
          <ul className="mt-4 grid gap-x-6 gap-y-2.5 text-sm text-hueso sm:grid-cols-2">
            {OFERTA.cubre.map((x) => (
              <li key={x} className="flex gap-2">
                <Check size={16} className="mt-0.5 shrink-0 text-oro-claro" /> {x}
              </li>
            ))}
          </ul>
          <div className="mt-5 border-t border-[color:var(--linea)] pt-4 text-sm text-hueso-tenue">
            <p>
              Pago único de <span className="font-semibold text-hueso">{pesos(total)}</span>, en
              dos partes:
            </p>
            <ul className="mt-1.5 space-y-1">
              {OFERTA.pagos.map((p) => (
                <li key={p.momento}>
                  {pesos((total * p.porcentaje) / 100)} {p.momento}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-4 rounded-[var(--radius-grande)] border border-[color:var(--linea-fuerte)] bg-tinta-2 p-6">
          <p className="text-sm font-semibold uppercase tracking-wide text-oro-claro">
            Mensualidad · mantenimiento y mejora continua
          </p>
          <ul className="mt-4 grid gap-x-6 gap-y-2.5 text-sm text-hueso sm:grid-cols-2">
            {OFERTA.soporte.incluye.map((x) => (
              <li key={x} className="flex gap-2">
                <Check size={16} className="mt-0.5 shrink-0 text-oro-claro" /> {x}
              </li>
            ))}
          </ul>
          <p className="mt-5 border-t border-[color:var(--linea)] pt-4 text-sm text-hueso-tenue">
            <span className="font-semibold text-hueso">{pesos(OFERTA.soporte.precioMes)}</span> al
            mes, pagados mes a mes. Una plataforma viva siempre necesita mejoras, contenido nuevo
            y más páginas; eso es lo que cubre esta mensualidad.
          </p>
        </div>

        <div className="mt-4 rounded-[var(--radius-tarjeta)] border border-[color:var(--linea)] p-5 text-sm text-hueso-tenue">
          <p className="font-semibold text-hueso">Trabajos adicionales</p>
          <p className="mt-1.5">{OFERTA.adicionales}</p>
        </div>

        <p className="mt-4 text-sm text-hueso-tenue">
          El dominio y el servidor los contrato yo con el pago único, a nombre de AFO: para
          arrancar no tienes que pagarle nada aparte a ningún proveedor. {OFERTA.despues}
        </p>
      </section>

      <footer className="division-suave pt-10 text-center">
        <p className="font-display text-2xl font-semibold">¿Lo vemos funcionando?</p>
        <div className="mt-5 flex flex-wrap justify-center gap-3">
          <Link
            href="/gestion"
            className="inline-flex min-h-12 items-center gap-2 rounded-lg bg-oro px-5 font-semibold text-tinta hover:bg-oro-claro"
          >
            Abrir la muestra <ArrowRight size={18} />
          </Link>
          {OFERTA.whatsapp && (
            <a
              href={`https://wa.me/${OFERTA.whatsapp}`}
              className="inline-flex min-h-12 items-center rounded-lg border border-[color:var(--linea-fuerte)] px-5 font-semibold hover:bg-white/5"
            >
              Escribir por WhatsApp
            </a>
          )}
        </div>
        <p className="mt-6 text-sm text-hueso-tenue">Presentado por {OFERTA.presentadoPor}</p>
      </footer>
    </div>
  );
}
