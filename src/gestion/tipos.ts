// Modelo de datos de la app de gestión de agrupaciones.
// Cada tipo corresponde a una tabla de supabase/gestion/0001_esquema.sql.

export type EstadoCotizacion = 'pendiente' | 'analizando' | 'aprobada' | 'rechazada';
export type EstadoShow = 'confirmado' | 'realizado' | 'cancelado';
export type CategoriaGasto =
  | 'transporte'
  | 'hotel'
  | 'viaticos'
  | 'sonido'
  | 'oficina'
  | 'otro';

export interface Agrupacion {
  id: string;
  nombre: string;
  color: string;
  /** Foto del artista para el sitio público (ruta dentro de /public). */
  foto?: string;
  /** Foto que se usa si la principal (enlace externo) no carga. */
  fotoRespaldo?: string;
}

export interface Musico {
  id: string;
  agrupacionId: string;
  nombre: string;
  /** Instrumento o cargo: acordeón, caja, asistente, conductor… */
  rol: string;
  cedula: string;
  telefono: string;
  tarifaShow: number;
}

/** Tarea por resolver antes de cerrar una cotización. */
export interface Pendiente {
  id: string;
  texto: string;
  hecho: boolean;
}

export interface Cotizacion {
  id: string;
  agrupacionId: string;
  cliente: string;
  ciudad: string;
  fechaEvento: string;
  valor: number;
  estado: EstadoCotizacion;
  notas: string;
  creada: string;
  /** Detalle para tener el control de la negociación. */
  tipoEvento?: string;
  contacto?: string;
  descripcion?: string;
  pendientes: Pendiente[];
}

/** Todo lo del viaje y el montaje de un show. */
export interface Logistica {
  transporte: string;
  horaSalida: string;
  horasViaje: number;
  hotel: string;
  vestuario: string;
  observaciones: string;
}

export interface Show {
  id: string;
  agrupacionId: string;
  cotizacionId: string | null;
  fecha: string;
  ciudad: string;
  lugar: string;
  contratante: string;
  valor: number;
  estado: EstadoShow;
  logistica: Logistica;
}

/** Plata que entra: anticipos y saldos que paga el contratante. */
export interface Cobro {
  id: string;
  showId: string;
  fecha: string;
  monto: number;
  nota: string;
}

/** Plata que sale. Si showId es null es un gasto general de la empresa. */
export interface Gasto {
  id: string;
  showId: string | null;
  fecha: string;
  categoria: CategoriaGasto;
  monto: number;
  descripcion: string;
}

/** Lo que gana un músico por un show. nominaId null = aún no se le ha pagado. */
export interface Participacion {
  id: string;
  showId: string;
  musicoId: string;
  valor: number;
  nominaId: string | null;
  /** Viático de este integrante para este show y si ya se le entregó. */
  viatico: number;
  viaticoPagado: boolean;
}

/** Plata entregada por adelantado. nominaId null = aún no se ha descontado. */
export interface Adelanto {
  id: string;
  musicoId: string;
  fecha: string;
  monto: number;
  nota: string;
  nominaId: string | null;
}

/** Un pago de nómina a un músico: bruto de shows menos adelantos. */
export interface Nomina {
  id: string;
  musicoId: string;
  fecha: string;
  bruto: number;
  descuentoAdelantos: number;
  neto: number;
}

/** Artículo o comunicado que se publica en el sitio web. */
export interface Comunicado {
  id: string;
  titulo: string;
  texto: string;
  fecha: string;
  /** Artista del que habla; null si es de la empresa. */
  agrupacionId: string | null;
}

export interface Datos {
  agrupaciones: Agrupacion[];
  musicos: Musico[];
  cotizaciones: Cotizacion[];
  shows: Show[];
  cobros: Cobro[];
  gastos: Gasto[];
  participaciones: Participacion[];
  adelantos: Adelanto[];
  nominas: Nomina[];
  comunicados: Comunicado[];
}
