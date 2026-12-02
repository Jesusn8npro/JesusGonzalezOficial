'use client';

import { useState } from 'react';
import {
  Bell,
  CalendarDays,
  FileText,
  Globe,
  LayoutDashboard,
  Wallet,
  type LucideIcon,
} from 'lucide-react';
import { Boton, Hoja } from './ui';

// Recorrido breve por la app. Se abre solo la primera vez y después
// desde el botón «?» de la cabecera.

const PASOS: { Icono: LucideIcon; titulo: string; texto: string; donde: string }[] = [
  {
    Icono: LayoutDashboard,
    titulo: 'Tu negocio de un vistazo',
    texto:
      'El Panel te dice cuánto entró, cuánto salió, cuánto te deben los clientes, cuánto les debes a los músicos y cuál es tu ganancia como dueño.',
    donde: 'Pestaña Panel',
  },
  {
    Icono: CalendarDays,
    titulo: 'Cada show con todo adentro',
    texto:
      'El calendario reúne las fechas de todos tus artistas. Al abrir un show ves la liquidación, los cobros, quiénes viajan, el transporte, el hotel, el vestuario y los viáticos.',
    donde: 'Pestaña Shows',
  },
  {
    Icono: Globe,
    titulo: 'Las cotizaciones te llegan solas',
    texto:
      'El cliente elige un artista en tu sitio web y pide la cotización. A ti te aparece aquí, a nombre de ese artista: le pones el valor y, si se aprueba, se convierte en show.',
    donde: 'Pestaña Cotizar',
  },
  {
    Icono: Wallet,
    titulo: 'Nómina y adelantos sin enredos',
    texto:
      'Cada show realizado suma a lo que se le debe a cada integrante. Los adelantos se descuentan solos y el pago queda registrado.',
    donde: 'Pestañas Nómina y Equipo',
  },
  {
    Icono: FileText,
    titulo: 'Tu plata, clara',
    texto:
      'Finanzas muestra entradas y salidas por mes, cuánto deja cada artista y todos los movimientos, uno por uno.',
    donde: 'Pestaña Finanzas',
  },
  {
    Icono: Bell,
    titulo: 'Avisos y recomendaciones',
    texto:
      'La campana te avisa de solicitudes nuevas, shows cercanos y pagos pendientes. El asistente te recomienda qué cobrar y dónde se te está yendo la plata.',
    donde: 'Campana, arriba a la derecha',
  },
];

export default function Guia({ abierta, alCerrar }: { abierta: boolean; alCerrar: () => void }) {
  const [paso, setPaso] = useState(0);
  const cerrar = () => {
    setPaso(0);
    alCerrar();
  };
  const p = PASOS[paso];
  const ultimo = paso === PASOS.length - 1;

  return (
    <Hoja titulo="Así funciona" abierta={abierta} alCerrar={cerrar}>
      <div key={paso} className="g-tarjeta">
        <span className="flex size-14 items-center justify-center rounded-2xl bg-oro/15">
          <p.Icono size={28} className="text-oro-claro" aria-hidden="true" />
        </span>
        <p className="mt-4 text-xs uppercase tracking-wide text-hueso-tenue">
          Paso {paso + 1} de {PASOS.length}
        </p>
        <h3 className="mt-1 font-display text-2xl font-semibold">{p.titulo}</h3>
        <p className="mt-2 min-h-24 text-hueso-tenue">{p.texto}</p>
        <p className="mt-2 text-sm font-medium text-oro-claro">{p.donde}</p>
      </div>

      <div className="mt-5 flex gap-1.5" aria-hidden="true">
        {PASOS.map((_, i) => (
          <span
            key={i}
            className={`h-1.5 flex-1 rounded-full ${i <= paso ? 'bg-oro' : 'bg-white/15'}`}
          />
        ))}
      </div>

      <div className="mt-5 flex gap-2">
        {paso > 0 ? (
          <Boton variante="secundario" onClick={() => setPaso(paso - 1)}>
            Atrás
          </Boton>
        ) : (
          <Boton variante="secundario" onClick={cerrar}>
            Saltar
          </Boton>
        )}
        <Boton className="flex-1" onClick={() => (ultimo ? cerrar() : setPaso(paso + 1))}>
          {ultimo ? 'Empezar a probar' : 'Siguiente'}
        </Boton>
      </div>
    </Hoja>
  );
}
