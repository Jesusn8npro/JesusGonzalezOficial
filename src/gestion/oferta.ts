// Precios y condiciones que se muestran en /gestion/propuesta.
// EDITA AQUÍ antes de presentarle la propuesta al cliente: son valores
// sugeridos, no una cotización cerrada.

export const OFERTA = {
  cliente: 'AFO · Andrés Farid Ortiz Music S.A.S',
  presentadoPor: 'Jesús González',
  whatsapp: '', // número con indicativo, sin +: '573001234567'. Vacío = sin botón.

  // Plazos como texto: ajústalos a lo que le vayas a prometer.
  fase1: { precio: 10_000_000, plazo: 'entrega en pocos días' },
  fase2: { precio: 5_000_000, plazo: 'cuando tú quieras' },

  planes: [
    {
      nombre: 'Soporte técnico',
      precioMes: 500_000,
      incluye: [
        'Servidor, dominio y base de datos',
        'Copia de seguridad diaria',
        'Corrección de errores',
        'Hasta 3 horas de ajustes al mes',
      ],
    },
    {
      nombre: 'Administración completa',
      precioMes: 1_500_000,
      destacado: true,
      incluye: [
        'Todo lo del soporte técnico',
        'Yo cargo shows, cobros y gastos por ti',
        'Nómina lista para aprobar cada corte',
        'Cotizaciones enviadas y con seguimiento',
        'Informe mensual de ingresos, gastos y utilidad',
      ],
    },
  ],

  pagos: [
    { porcentaje: 50, momento: 'para arrancar' },
    { porcentaje: 30, momento: 'con la app funcionando con tus datos' },
    { porcentaje: 20, momento: 'a la entrega y capacitación' },
  ],
};
