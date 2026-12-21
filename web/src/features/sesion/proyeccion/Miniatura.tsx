import type { ReactNode } from 'react';

import './proyeccion.css';

/** Lo que ve el grupo, en pequeño, para quien conduce (DESIGN.md, «Composición de quien conduce»). */
export function Miniatura({ pantalla }: { pantalla: ReactNode }) {
  return (
    <figure className="miniatura">
      <div className="miniatura__marco" aria-hidden="true">
        <div className="miniatura__lienzo">{pantalla}</div>
      </div>
      <figcaption className="texto-secundario">Lo que ve el grupo</figcaption>
    </figure>
  );
}
