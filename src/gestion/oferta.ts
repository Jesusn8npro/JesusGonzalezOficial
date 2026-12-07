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
    'Tu sitio web con el catálogo de artistas, la agenda y las noticias',
    'Tu panel para manejar shows, cotizaciones, pagos a músicos y cuentas',
    'El dominio de AFO durante el primer año',
    'El servidor y la base de datos durante el primer año, a tu nombre',
    'Las cotizaciones del sitio te llegan directo al panel',
    'Avisos de lo importante y asistente que revisa tu información',
    'Videos explicativos y capacitación para ti y tu equipo',
  ],

  // Soporte mensual, opcional.
  soporte: {
    precioMes: 350_000,
    incluye: [
      'La plataforma siempre al día y funcionando',
      'Copia de seguridad diaria de tu información',
      'Si algo falla, lo corrijo sin costo adicional',
      'Ajustes pequeños cuando los necesites',
      'Me escribes por WhatsApp y te respondo yo',
    ],
  },
  despues:
    'Desde el segundo año, la renovación del dominio y del servidor la paga AFO directamente al proveedor.',

  pagos: [
    { porcentaje: 50, momento: 'para arrancar' },
    { porcentaje: 50, momento: 'a la entrega, con la plataforma funcionando' },
  ],
};
