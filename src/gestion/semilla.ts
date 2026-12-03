import type { Cotizacion, Datos, Logistica, Musico, Participacion, Show } from './tipos';

// Datos de ejemplo de la muestra. Las agrupaciones llevan nombres de
// artistas de AFO; integrantes, cédulas, clientes y cifras son inventados.
// Las fechas se calculan respecto a hoy para que la muestra siempre se vea viva.

export function fechaRelativa(dias: number): string {
  const d = new Date();
  d.setDate(d.getDate() + dias);
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const dia = String(d.getDate()).padStart(2, '0');
  return `${d.getFullYear()}-${m}-${dia}`;
}

export const LOGISTICA_VACIA: Logistica = {
  transporte: '',
  horaSalida: '',
  horasViaje: 0,
  hotel: '',
  vestuario: '',
  observaciones: '',
};

type Fila = [id: string, agrupacionId: string, nombre: string, rol: string, tarifa: number];

const INTEGRANTES: Fila[] = [
  ['m1', 'a1', 'Rafa Mendoza', 'Acordeón', 900000],
  ['m2', 'a1', 'Kike Suárez', 'Caja', 400000],
  ['m3', 'a1', 'Beto Oñate', 'Guacharaca', 350000],
  ['m4', 'a1', 'Lucho Peralta', 'Bajo', 450000],
  ['m5', 'a1', 'Dairo Cuello', 'Guitarra', 450000],
  ['m6', 'a1', 'Yeiner Ochoa', 'Coros', 350000],
  ['m7', 'a1', 'Toño Barros', 'Asistente', 200000],
  ['m8', 'a2', 'Nando Arzuaga', 'Acordeón', 750000],
  ['m9', 'a2', 'Tito Maestre', 'Caja', 350000],
  ['m10', 'a2', 'Checo Brito', 'Guacharaca', 300000],
  ['m11', 'a2', 'Mono Zabaleta', 'Bajo', 400000],
  ['m12', 'a2', 'Jairo Pumarejo', 'Asistente', 180000],
  ['m13', 'a3', 'Camilo Daza', 'Acordeón', 600000],
  ['m14', 'a3', 'Jota Villazón', 'Caja', 300000],
  ['m15', 'a3', 'Wicho Molina', 'Guacharaca', 280000],
  ['m16', 'a3', 'Pipe Araújo', 'Bajo', 350000],
  ['m17', 'a4', 'Beto Villa', 'Acordeón', 1000000],
  ['m18', 'a4', 'Chiche Maestre', 'Caja', 450000],
  ['m19', 'a4', 'Nacho Daza', 'Guacharaca', 400000],
  ['m20', 'a4', 'Rolo Castilla', 'Bajo', 500000],
  ['m21', 'a4', 'Juancho Mieles', 'Guitarra', 500000],
  ['m22', 'a4', 'Pacho Guerra', 'Asistente', 220000],
];

type FilaShow = [
  id: string,
  agrupacionId: string,
  dias: number,
  ciudad: string,
  lugar: string,
  contratante: string,
  valor: number,
  viatico: number,
  logistica: Logistica,
];

const SHOWS: FilaShow[] = [
  ['s1', 'a1', -24, 'Valledupar', 'Club Campestre', 'Familia Araújo', 18000000, 0,
    { ...LOGISTICA_VACIA, transporte: 'Van propia', horaSalida: '18:00', horasViaje: 1, vestuario: 'Traje negro', observaciones: 'Show de 2 horas. Sonido del cliente.' }],
  ['s2', 'a2', -17, 'Riohacha', 'Hotel Taroa', 'Alcaldía (fiestas)', 9000000, 60000,
    { ...LOGISTICA_VACIA, transporte: 'Bus de 20 puestos', horaSalida: '13:00', horasViaje: 3, vestuario: 'Camisa blanca y jean', observaciones: 'Tarima al aire libre.' }],
  ['s3', 'a1', -9, 'Barranquilla', 'Salón Jumbo', 'Eventos del Caribe SAS', 22000000, 80000,
    { ...LOGISTICA_VACIA, transporte: 'Bus de 20 puestos', horaSalida: '10:00', horasViaje: 5, hotel: 'Hotel Barranquilla Plaza, 4 habitaciones', vestuario: 'Traje azul', observaciones: 'Prueba de sonido a las 17:00.' }],
  ['s4', 'a3', -4, 'Santa Marta', 'Finca El Rodadero', 'Boda Pérez–Daza', 6000000, 50000,
    { ...LOGISTICA_VACIA, transporte: 'Van alquilada', horaSalida: '14:00', horasViaje: 4, vestuario: 'Guayabera blanca', observaciones: 'Entrada sorpresa en el vals.' }],
  ['s5', 'a1', 3, 'Bogotá', 'Salón Rojo', 'Grupo Andino', 28000000, 120000,
    { ...LOGISTICA_VACIA, transporte: 'Avión + van en Bogotá', horaSalida: '06:00', horasViaje: 4, hotel: 'Hotel Tequendama, 4 habitaciones dobles', vestuario: 'Traje negro con corbata dorada', observaciones: 'Prueba de sonido a las 16:00. Llevar el acordeón de repuesto.' }],
  ['s6', 'a2', 6, 'Maicao', 'Caseta La Frontera', 'Promotora Guajira', 8500000, 60000,
    { ...LOGISTICA_VACIA, transporte: 'Bus de 20 puestos', horaSalida: '12:00', horasViaje: 4, vestuario: 'Camisa roja', observaciones: 'Dos tandas de 1 hora.' }],
  ['s7', 'a3', 12, 'Cartagena', 'Casa colonial', 'Boda Lemaitre', 6500000, 70000, LOGISTICA_VACIA],
  ['s8', 'a1', 19, 'Medellín', 'La Macarena', 'Feria privada', 26000000, 120000, LOGISTICA_VACIA],
  ['s9', 'a4', 9, 'Valledupar', 'Parque de la Leyenda', 'Fundación del Festival', 35000000, 100000,
    { ...LOGISTICA_VACIA, transporte: 'Van propia', horaSalida: '17:00', horasViaje: 1, vestuario: 'Camisa a cuadros', observaciones: 'Cierre de la noche. Prueba de sonido a las 15:00.' }],
];

// Detalle de las cotizaciones de ejemplo: evento, contacto y tareas.
const DETALLE: Record<string, { tipoEvento: string; contacto: string; descripcion: string }> = {
  c1: { tipoEvento: 'Concierto o feria', contacto: 'Luis Herrera · 300 000 0201', descripcion: 'Festival al aire libre para unas 4.000 personas. Farid Ortiz cierra la noche con 90 minutos de show. El organizador pide tarima, sonido y luces incluidos en la propuesta.' },
  c2: { tipoEvento: 'Evento corporativo', contacto: 'Recursos Humanos · 300 000 0202', descripcion: 'Fiesta de fin de año para 600 empleados en el club de la empresa. Show de 60 minutos después de la cena. El sonido lo pone el cliente.' },
  c3: { tipoEvento: 'Fiesta privada', contacto: 'Marta Daza · 300 000 0203', descripcion: 'Cumpleaños número 60 en casa de la familia, unas 80 personas. Quieren una hora de música y una entrada sorpresa.' },
  c4: { tipoEvento: 'Evento corporativo', contacto: 'Eventos Grupo Andino · 300 000 0204', descripcion: 'Gala de fin de año en el Salón Rojo. Show de 75 minutos. Incluye pasajes y hotel a cargo del cliente.' },
  c5: { tipoEvento: 'Concierto o feria', contacto: 'Gerencia · 300 000 0205', descripcion: 'Noche vallenata en discoteca, dos tandas de 45 minutos.' },
};

const TAREAS = [
  'Confirmar disponibilidad del artista',
  'Definir el valor',
  'Enviar la cotización al cliente',
  'Confirmar lugar y horario',
  'Acordar el anticipo',
];

// Cuántas tareas van hechas en cada cotización de ejemplo.
const HECHAS: Record<string, number> = { c1: 2, c2: 3, c3: 1, c4: 5, c5: 3 };

function pendientesDe(cotizacionId: string) {
  return TAREAS.map((texto, i) => ({
    id: `${cotizacionId}-t${i}`,
    texto,
    hecho: i < (HECHAS[cotizacionId] ?? 0),
  }));
}

export function crearSemilla(): Datos {
  const agrupaciones = [
    {
      id: 'a1',
      nombre: 'Farid Ortiz',
      color: '#d4af37',
      // Foto enlazada desde el sitio de la Alcaldía de Cartagena (provisional).
      foto: 'https://www.cartagena.gov.co/sites/default/files/styles/imagen_full_noticias/public/2025-07/IMG_4356.jpeg.webp?itok=pYFzhsiH',
    },
    { id: 'a2', nombre: 'Cande Zuleta', color: '#4fa3a5' },
    {
      id: 'a3',
      nombre: 'Kaleth Mau',
      color: '#c96a4c',
      // Miniatura enlazada desde Google Imágenes (provisional, baja resolución).
      foto: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS2c6NGk2-qq6YBMUe41X0XzOGGCKcOvz8NnCMtEUg3dElG3f1TykC7D4A&s=10',
    },
    {
      id: 'a4',
      nombre: 'Poncho Zuleta',
      color: '#8f7fd1',
      foto: 'https://jlmentertainmentgroup.com/wp-content/uploads/2016/04/Avatar-artist-PONCHO-ZULETA-1.jpg',
      fotoRespaldo: '/Imagenes/Jesus Gonzalez y Poncho Zuleta.jpg',
    },
  ];

  const musicos: Musico[] = INTEGRANTES.map(([id, agrupacionId, nombre, rol, tarifaShow], i) => ({
    id,
    agrupacionId,
    nombre,
    rol,
    tarifaShow,
    // Cédulas y teléfonos de relleno, claramente ficticios.
    cedula: `1.000.000.${String(i + 101)}`,
    telefono: `300 000 0${String(i + 101)}`,
  }));

  const shows: Show[] = SHOWS.map(([id, agrupacionId, dias, ciudad, lugar, contratante, valor, , logistica]) => ({
    id,
    agrupacionId,
    cotizacionId: id === 's5' ? 'c4' : null,
    fecha: fechaRelativa(dias),
    ciudad,
    lugar,
    contratante,
    valor,
    estado: dias < 0 ? 'realizado' : 'confirmado',
    logistica,
  }));

  // Cada show genera una participación por integrante de su agrupación.
  // Los viáticos de los shows ya hechos se dan por entregados, salvo el último.
  const participaciones: Participacion[] = SHOWS.flatMap(([showId, agrupacionId, dias, , , , , viatico]) =>
    musicos
      .filter((m) => m.agrupacionId === agrupacionId)
      .map((m) => ({
        id: `p-${showId}-${m.id}`,
        showId,
        musicoId: m.id,
        valor: m.tarifaShow,
        // El primer show ya se pagó en la nómina n-<músico>.
        nominaId: showId === 's1' ? `n-${m.id}` : null,
        viatico,
        viaticoPagado: dias < 0 && showId !== 's4',
      })),
  );

  const nominas = musicos
    .filter((m) => m.agrupacionId === 'a1')
    .map((m) => ({
      id: `n-${m.id}`,
      musicoId: m.id,
      fecha: fechaRelativa(-22),
      bruto: m.tarifaShow,
      descuentoAdelantos: 0,
      neto: m.tarifaShow,
    }));

  return {
    agrupaciones,
    musicos,
    shows,
    participaciones,
    nominas,
    cotizaciones: (
      [
      { id: 'c1', agrupacionId: 'a1', cliente: 'Festival del Río', ciudad: 'Montería', fechaEvento: fechaRelativa(33), valor: 30000000, estado: 'pendiente', notas: 'Piden tarima y sonido incluidos.', creada: fechaRelativa(-2) },
      { id: 'c2', agrupacionId: 'a2', cliente: 'Empresa minera (fin de año)', ciudad: 'Albania', fechaEvento: fechaRelativa(26), valor: 9500000, estado: 'analizando', notas: 'El cliente está comparando con otra agrupación.', creada: fechaRelativa(-5) },
      { id: 'c3', agrupacionId: 'a3', cliente: 'Cumpleaños Sra. Marta', ciudad: 'Valledupar', fechaEvento: fechaRelativa(15), valor: 5500000, estado: 'pendiente', notas: '', creada: fechaRelativa(-1) },
      { id: 'c4', agrupacionId: 'a1', cliente: 'Grupo Andino', ciudad: 'Bogotá', fechaEvento: fechaRelativa(3), valor: 28000000, estado: 'aprobada', notas: 'Aprobada, ya es show.', creada: fechaRelativa(-20) },
      { id: 'c5', agrupacionId: 'a2', cliente: 'Discoteca Kapital', ciudad: 'Sincelejo', fechaEvento: fechaRelativa(8), valor: 10000000, estado: 'rechazada', notas: 'Se salía del presupuesto del cliente.', creada: fechaRelativa(-12) },
      ] as Omit<Cotizacion, 'pendientes'>[]
    ).map((c) => ({ ...c, ...DETALLE[c.id], pendientes: pendientesDe(c.id) })),
    cobros: [
      { id: 'k1', showId: 's1', fecha: fechaRelativa(-40), monto: 9000000, nota: 'Anticipo 50 %' },
      { id: 'k2', showId: 's1', fecha: fechaRelativa(-24), monto: 9000000, nota: 'Saldo' },
      { id: 'k3', showId: 's2', fecha: fechaRelativa(-30), monto: 4500000, nota: 'Anticipo 50 %' },
      { id: 'k4', showId: 's3', fecha: fechaRelativa(-20), monto: 11000000, nota: 'Anticipo 50 %' },
      { id: 'k5', showId: 's3', fecha: fechaRelativa(-9), monto: 11000000, nota: 'Saldo' },
      { id: 'k6', showId: 's4', fecha: fechaRelativa(-15), monto: 3000000, nota: 'Anticipo 50 %' },
      { id: 'k7', showId: 's5', fecha: fechaRelativa(-10), monto: 14000000, nota: 'Anticipo 50 %' },
      { id: 'k8', showId: 's6', fecha: fechaRelativa(-3), monto: 3000000, nota: 'Anticipo' },
      { id: 'k9', showId: 's9', fecha: fechaRelativa(-5), monto: 17500000, nota: 'Anticipo 50 %' },
    ],
    gastos: [
      { id: 'g1', showId: 's1', fecha: fechaRelativa(-24), categoria: 'transporte', monto: 400000, descripcion: 'Gasolina y peajes' },
      { id: 'g2', showId: 's2', fecha: fechaRelativa(-17), categoria: 'transporte', monto: 1100000, descripcion: 'Bus a Riohacha' },
      { id: 'g3', showId: 's2', fecha: fechaRelativa(-17), categoria: 'viaticos', monto: 300000, descripcion: 'Viáticos de 5 integrantes' },
      { id: 'g4', showId: 's3', fecha: fechaRelativa(-9), categoria: 'hotel', monto: 1400000, descripcion: '4 habitaciones, 1 noche' },
      { id: 'g5', showId: 's3', fecha: fechaRelativa(-9), categoria: 'transporte', monto: 1800000, descripcion: 'Bus + peajes' },
      { id: 'g6', showId: 's3', fecha: fechaRelativa(-9), categoria: 'viaticos', monto: 560000, descripcion: 'Viáticos de 7 integrantes' },
      { id: 'g7', showId: 's4', fecha: fechaRelativa(-4), categoria: 'transporte', monto: 900000, descripcion: 'Van alquilada' },
      { id: 'g8', showId: null, fecha: fechaRelativa(-12), categoria: 'oficina', monto: 450000, descripcion: 'Publicidad en redes' },
    ],
    comunicados: [
      { id: 'n1', agrupacionId: 'a1', fecha: fechaRelativa(-2), titulo: 'Farid Ortiz confirma gira de fin de año', texto: 'El Rey de los Pueblos cierra el año con presentaciones en Bogotá y Medellín. Las fechas ya están en la agenda y quedan pocos cupos para contrataciones en diciembre.' },
      { id: 'n2', agrupacionId: 'a4', fecha: fechaRelativa(-6), titulo: 'Poncho Zuleta estará en el Parque de la Leyenda', texto: 'El maestro Poncho Zuleta se presenta en Valledupar con su agrupación completa en una noche dedicada a los clásicos del vallenato.' },
      { id: 'n3', agrupacionId: null, fecha: fechaRelativa(-11), titulo: 'AFO abre agenda para ferias y fiestas del próximo año', texto: 'Alcaldías, promotores y organizadores ya pueden cotizar a los artistas de AFO para la temporada de ferias y fiestas patronales. La cotización se pide desde este sitio.' },
    ],
    adelantos: [
      { id: 'd1', musicoId: 'm1', fecha: fechaRelativa(-6), monto: 300000, nota: 'Arreglo del acordeón', nominaId: null },
      { id: 'd2', musicoId: 'm2', fecha: fechaRelativa(-3), monto: 150000, nota: 'Adelanto personal', nominaId: null },
      { id: 'd3', musicoId: 'm8', fecha: fechaRelativa(-8), monto: 200000, nota: 'Adelanto personal', nominaId: null },
    ],
  };
}
