// Precios y condiciones que se muestran en /gestion/propuesta.
// Si el precio del paquete está en 0, la propuesta no muestra la cifra.

export const OFERTA = {
  cliente: 'AFO · Andrés Farid Ortiz Music S.A.S',
  presentadoPor: 'Jesús González',
  whatsapp: '', // número con indicativo, sin +: '573001234567'. Vacío = sin botón.

  // Dónde está la muestra en línea (se imprime en el PDF).
  urlMuestra: 'jesusgonzalez.com.co/gestion',

  // Paquete inicial: sitio web público + plataforma de administración.
  paquete: { precio: 3_000_000, dias: 5 },

  // Qué cubre el pago único y qué se paga después. El «primer año» es una
  // propuesta: cámbialo si acuerdas otra cosa con el cliente.
  cubre: [
    'Sitio web de AFO con el catálogo de artistas, fotos y videos',
    'Agenda pública que se arma sola con tus shows confirmados',
    'Sección de noticias y comunicados, preparada para Google',
    'Formulario de cotización por artista, que llega directo a tu panel',
    'Panel de administración con usuario y contraseña, en celular y computador',
    'Calendario de shows con aviso de fechas cruzadas',
    'Cotizaciones con seguimiento, descripción del evento y pendientes',
    'Liquidación de cada show: cuánto entra, cuánto sale y cuánto te queda',
    'Nómina por show con los adelantos descontados automáticamente',
    'Logística de cada viaje: transporte, hotel, vestuario y viáticos',
    'Ficha de cada integrante con cédula, teléfono, cargo y tarifa',
    'Finanzas por mes y utilidad por artista',
    'Notificaciones de lo importante y asistente que revisa tu información',
    'Dominio de AFO durante el primer año',
    'Servidor y base de datos durante el primer año, a tu nombre',
    'Videos explicativos y capacitación para ti y tu equipo',
  ],

  // Mensualidad: mantenimiento y mejora continua de la plataforma.
  soporte: {
    precioMes: 190_000,
    incluye: [
      'Mejoras de seguridad',
      'Mejoras de velocidad',
      'Revisiones periódicas para que todo funcione bien',
      'Mejoras pequeñas de diseño',
      'Subida de contenido nuevo al sitio',
      'Páginas nuevas cuando el sitio las necesite',
      'Copia de seguridad diaria de tu información',
      'Corrección de fallas',
    ],
  },
  // Lo que se puede hacer, pero se cobra aparte.
  adicionales:
    'Si más adelante quieres una funcionalidad más compleja, o conectar la plataforma con otras redes o servicios, también se puede hacer. Eso es un trabajo adicional y se cotiza aparte.',
  despues:
    'Desde el segundo año, la renovación del dominio y del servidor la paga AFO directamente al proveedor.',

  pagos: [
    { porcentaje: 50, momento: 'para arrancar' },
    { porcentaje: 50, momento: 'a la entrega, con la plataforma funcionando' },
  ],
};
