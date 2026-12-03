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
    'La construcción del sitio web y del panel',
    'El dominio de AFO durante el primer año',
    'El servidor y la base de datos durante el primer año',
    'La puesta en marcha, los videos explicativos y la capacitación',
  ],
  despues: [
    'Desde el segundo año, la renovación del dominio y del servidor la paga AFO directamente al proveedor.',
    'Soporte mensual, opcional: yo mantengo la plataforma al día, hago las copias de seguridad y corrijo lo que falle. El valor lo acordamos aparte.',
  ],

  pagos: [
    { porcentaje: 50, momento: 'para arrancar' },
    { porcentaje: 50, momento: 'a la entrega, con la plataforma funcionando' },
  ],
};
