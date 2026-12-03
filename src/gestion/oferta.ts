// Precios y condiciones que se muestran en /gestion/propuesta.
// Los precios van en 0 a propósito: mientras estén en 0 la propuesta no
// muestra cifras. Pon aquí los valores cuando los definas.

export const OFERTA = {
  cliente: 'AFO · Andrés Farid Ortiz Music S.A.S',
  presentadoPor: 'Jesús González',
  whatsapp: '', // número con indicativo, sin +: '573001234567'. Vacío = sin botón.

  // Dónde está la muestra en línea (se imprime en el PDF).
  urlMuestra: 'jesusgonzalez.com.co/gestion',

  // Paquete inicial: sitio web público + plataforma de administración.
  paquete: { precio: 3_000_000, dias: 5 },

  planes: [
    {
      nombre: 'Soporte técnico',
      precioMes: 0,
      incluye: [
        'Administración de tu servidor y tu base de datos',
        'Copia de seguridad diaria',
        'Corrección de errores',
        'Hasta 3 horas de ajustes al mes',
      ],
    },
    {
      nombre: 'Acompañamiento con tu información (solo si me das acceso)',
      destacado: false,
      precioMes: 0,
      incluye: [
        'Todo lo del soporte técnico',
        'Con el acceso que tú me des, cargo shows, cobros y gastos por ti',
        'Nómina lista para aprobar cada corte',
        'Cotizaciones enviadas y con seguimiento',
        'Informe mensual de ingresos, gastos y utilidad',
      ],
    },
  ],

  pagos: [
    { porcentaje: 50, momento: 'para arrancar' },
    { porcentaje: 50, momento: 'a la entrega, con la plataforma funcionando' },
  ],
};
