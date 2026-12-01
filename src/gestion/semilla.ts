import type { Datos, Participacion } from './tipos';

// Datos de ejemplo de la demo. Todo es ficticio: nombres, clientes y cifras.
// Las fechas se calculan respecto a hoy para que la demo siempre se vea viva.

export function fechaRelativa(dias: number): string {
  const d = new Date();
  d.setDate(d.getDate() + dias);
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const dia = String(d.getDate()).padStart(2, '0');
  return `${d.getFullYear()}-${m}-${dia}`;
}

export function crearSemilla(): Datos {
  const agrupaciones = [
    { id: 'a1', nombre: 'Los Hijos del Valle', color: '#c9a84c' },
    { id: 'a2', nombre: 'Brisa Sabanera', color: '#4fa3a5' },
    { id: 'a3', nombre: 'Parranda Real', color: '#c96a4c' },
  ];

  const musicos = [
    { id: 'm1', agrupacionId: 'a1', nombre: 'Camilo Daza', rol: 'Cantante', tarifaShow: 900000 },
    { id: 'm2', agrupacionId: 'a1', nombre: 'Rafa Mendoza', rol: 'Acordeón', tarifaShow: 800000 },
    { id: 'm3', agrupacionId: 'a1', nombre: 'Kike Suárez', rol: 'Caja', tarifaShow: 350000 },
    { id: 'm4', agrupacionId: 'a1', nombre: 'Beto Oñate', rol: 'Guacharaca', tarifaShow: 300000 },
    { id: 'm5', agrupacionId: 'a1', nombre: 'Lucho Peralta', rol: 'Bajo', tarifaShow: 400000 },
    { id: 'm6', agrupacionId: 'a2', nombre: 'Dairo Cuello', rol: 'Cantante', tarifaShow: 700000 },
    { id: 'm7', agrupacionId: 'a2', nombre: 'Nando Arzuaga', rol: 'Acordeón', tarifaShow: 650000 },
    { id: 'm8', agrupacionId: 'a2', nombre: 'Tito Maestre', rol: 'Caja', tarifaShow: 300000 },
    { id: 'm9', agrupacionId: 'a2', nombre: 'Yeiner Ochoa', rol: 'Guacharaca', tarifaShow: 250000 },
    { id: 'm10', agrupacionId: 'a3', nombre: 'Jota Villazón', rol: 'Cantante', tarifaShow: 600000 },
    { id: 'm11', agrupacionId: 'a3', nombre: 'Mono Zabaleta', rol: 'Acordeón', tarifaShow: 550000 },
    { id: 'm12', agrupacionId: 'a3', nombre: 'Checo Brito', rol: 'Caja', tarifaShow: 280000 },
  ];

  const shows = [
    { id: 's1', agrupacionId: 'a1', cotizacionId: null, fecha: fechaRelativa(-24), ciudad: 'Valledupar', lugar: 'Club Campestre', contratante: 'Familia Araújo', valor: 9000000, estado: 'realizado' as const },
    { id: 's2', agrupacionId: 'a2', cotizacionId: null, fecha: fechaRelativa(-17), ciudad: 'Riohacha', lugar: 'Hotel Taroa', contratante: 'Alcaldía (fiestas)', valor: 6500000, estado: 'realizado' as const },
    { id: 's3', agrupacionId: 'a1', cotizacionId: null, fecha: fechaRelativa(-9), ciudad: 'Barranquilla', lugar: 'Salón Jumbo', contratante: 'Eventos del Caribe SAS', valor: 11000000, estado: 'realizado' as const },
    { id: 's4', agrupacionId: 'a3', cotizacionId: null, fecha: fechaRelativa(-4), ciudad: 'Santa Marta', lugar: 'Finca El Rodadero', contratante: 'Boda Pérez–Daza', valor: 5000000, estado: 'realizado' as const },
    { id: 's5', agrupacionId: 'a1', cotizacionId: 'c4', fecha: fechaRelativa(3), ciudad: 'Bogotá', lugar: 'Salón Rojo', contratante: 'Grupo Andino', valor: 14000000, estado: 'confirmado' as const },
    { id: 's6', agrupacionId: 'a2', cotizacionId: null, fecha: fechaRelativa(6), ciudad: 'Maicao', lugar: 'Caseta La Frontera', contratante: 'Promotora Guajira', valor: 6000000, estado: 'confirmado' as const },
    { id: 's7', agrupacionId: 'a3', cotizacionId: null, fecha: fechaRelativa(12), ciudad: 'Cartagena', lugar: 'Casa colonial', contratante: 'Boda Lemaitre', valor: 5500000, estado: 'confirmado' as const },
    { id: 's8', agrupacionId: 'a1', cotizacionId: null, fecha: fechaRelativa(19), ciudad: 'Medellín', lugar: 'La Macarena', contratante: 'Feria privada', valor: 13000000, estado: 'confirmado' as const },
  ];

  // Cada show genera una participación por músico de su agrupación.
  const participaciones: Participacion[] = shows.flatMap((s) =>
    musicos
      .filter((m) => m.agrupacionId === s.agrupacionId)
      .map((m) => ({
        id: `p-${s.id}-${m.id}`,
        showId: s.id,
        musicoId: m.id,
        valor: m.tarifaShow,
        // El primer show ya se pagó en la nómina n-<músico>.
        nominaId: s.id === 's1' ? `n-${m.id}` : null,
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
    cotizaciones: [
      { id: 'c1', agrupacionId: 'a1', cliente: 'Festival del Río', ciudad: 'Montería', fechaEvento: fechaRelativa(33), valor: 15000000, estado: 'pendiente', notas: 'Piden tarima y sonido incluidos.', creada: fechaRelativa(-2) },
      { id: 'c2', agrupacionId: 'a2', cliente: 'Empresa Cerrejón (fin de año)', ciudad: 'Albania', fechaEvento: fechaRelativa(26), valor: 7000000, estado: 'analizando', notas: 'El cliente está comparando con otra agrupación.', creada: fechaRelativa(-5) },
      { id: 'c3', agrupacionId: 'a3', cliente: 'Cumpleaños Sra. Marta', ciudad: 'Valledupar', fechaEvento: fechaRelativa(15), valor: 4500000, estado: 'pendiente', notas: '', creada: fechaRelativa(-1) },
      { id: 'c4', agrupacionId: 'a1', cliente: 'Grupo Andino', ciudad: 'Bogotá', fechaEvento: fechaRelativa(3), valor: 14000000, estado: 'aprobada', notas: 'Aprobada, ya es show.', creada: fechaRelativa(-20) },
      { id: 'c5', agrupacionId: 'a2', cliente: 'Discoteca Kapital', ciudad: 'Sincelejo', fechaEvento: fechaRelativa(8), valor: 8000000, estado: 'rechazada', notas: 'Se salía del presupuesto del cliente.', creada: fechaRelativa(-12) },
    ],
    cobros: [
      { id: 'k1', showId: 's1', fecha: fechaRelativa(-40), monto: 4500000, nota: 'Anticipo 50 %' },
      { id: 'k2', showId: 's1', fecha: fechaRelativa(-24), monto: 4500000, nota: 'Saldo' },
      { id: 'k3', showId: 's2', fecha: fechaRelativa(-30), monto: 3250000, nota: 'Anticipo 50 %' },
      { id: 'k4', showId: 's3', fecha: fechaRelativa(-20), monto: 5500000, nota: 'Anticipo 50 %' },
      { id: 'k5', showId: 's3', fecha: fechaRelativa(-9), monto: 5500000, nota: 'Saldo' },
      { id: 'k6', showId: 's4', fecha: fechaRelativa(-15), monto: 2500000, nota: 'Anticipo 50 %' },
      { id: 'k7', showId: 's5', fecha: fechaRelativa(-10), monto: 7000000, nota: 'Anticipo 50 %' },
      { id: 'k8', showId: 's6', fecha: fechaRelativa(-3), monto: 2000000, nota: 'Anticipo' },
    ],
    gastos: [
      { id: 'g1', showId: 's1', fecha: fechaRelativa(-24), categoria: 'transporte', monto: 600000, descripcion: 'Buseta ida y vuelta' },
      { id: 'g2', showId: 's2', fecha: fechaRelativa(-17), categoria: 'transporte', monto: 900000, descripcion: 'Transporte a Riohacha' },
      { id: 'g3', showId: 's2', fecha: fechaRelativa(-17), categoria: 'viaticos', monto: 320000, descripcion: 'Comidas del grupo' },
      { id: 'g4', showId: 's3', fecha: fechaRelativa(-9), categoria: 'hotel', monto: 1100000, descripcion: '3 habitaciones, 1 noche' },
      { id: 'g5', showId: 's3', fecha: fechaRelativa(-9), categoria: 'transporte', monto: 1200000, descripcion: 'Van + peajes' },
      { id: 'g6', showId: 's4', fecha: fechaRelativa(-4), categoria: 'sonido', monto: 800000, descripcion: 'Alquiler de sonido' },
      { id: 'g7', showId: null, fecha: fechaRelativa(-12), categoria: 'oficina', monto: 450000, descripcion: 'Publicidad en redes' },
    ],
    adelantos: [
      { id: 'd1', musicoId: 'm2', fecha: fechaRelativa(-6), monto: 300000, nota: 'Arreglo del acordeón', nominaId: null },
      { id: 'd2', musicoId: 'm3', fecha: fechaRelativa(-3), monto: 150000, nota: 'Adelanto personal', nominaId: null },
      { id: 'd3', musicoId: 'm6', fecha: fechaRelativa(-8), monto: 200000, nota: 'Adelanto personal', nominaId: null },
    ],
  };
}
