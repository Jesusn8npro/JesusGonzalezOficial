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
}

export interface Musico {
  id: string;
  agrupacionId: string;
  nombre: string;
  rol: string;
  tarifaShow: number;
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
}
