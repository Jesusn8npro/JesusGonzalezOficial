import React from 'react';
import Particulas from './Particulas';

/**
 * Fondo de escenario para una sección: haces de luz y polvo dorado.
 * La sección que lo usa debe ser `relative` y aislar sus capas
 * (las de .pagina-conectada ya lo hacen).
 */
const FondoEscena: React.FC<{ inverso?: boolean; densidad?: number; siempreOscuro?: boolean }> = ({
  inverso = false,
  densidad = 0.55,
  siempreOscuro = false,
}) => (
  <div
    aria-hidden="true"
    className={`pointer-events-none absolute inset-0 -z-10 overflow-hidden ${siempreOscuro ? 'fondo-escena--oscuro' : 'fondo-escena'}`}
  >
    <div className={`haz-escenario ${inverso ? 'haz-escenario--inverso' : ''}`} />
    <Particulas densidad={densidad} siempreOscuro={siempreOscuro} />
  </div>
);

export default FondoEscena;
