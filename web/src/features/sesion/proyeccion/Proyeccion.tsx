import { type RefObject, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';

import { pedirPantallaCompleta, salirDePantallaCompleta, useEnPantallaCompleta } from '@/lib/pantalla-completa';

import type { Bloque } from '../bloques';

import './proyeccion.css';

interface Props {
  readonly bloque: Bloque;
  readonly sinPantallaCompleta: boolean;
  readonly onSinPantallaCompleta: () => void;
  readonly onCerrar: () => void;
}

/* Mientras se proyecta, la página de quien conduce queda inerte: nada se alcanza con Tab debajo de la capa. */
function useRestoInerte(capa: RefObject<HTMLDivElement | null>): void {
  useEffect(() => {
    const resto = Array.from(document.body.children).filter(
      (hijo): hijo is HTMLElement => hijo instanceof HTMLElement && hijo !== capa.current && !hijo.inert,
    );
    for (const hijo of resto) hijo.inert = true;
    return () => {
      for (const hijo of resto) hijo.inert = false;
      void salirDePantallaCompleta();
    };
  }, [capa]);
}

/** El lienzo de 1920 × 1080 que ve el grupo (DESIGN.md, «Proyección»). Nada de quien conduce entra aquí. */
export function Proyeccion({ bloque, sinPantallaCompleta, onSinPantallaCompleta, onCerrar }: Props) {
  const enPantallaCompleta = useEnPantallaCompleta();
  const capa = useRef<HTMLDivElement>(null);
  const volver = useRef<HTMLButtonElement>(null);
  const estuvoEnPantallaCompleta = useRef(false);

  useRestoInerte(capa);

  /* El foco vive en la capa, no en un botón: así Espacio y Enter del clicker avanzan y no pulsan nada. */
  useEffect(() => {
    capa.current?.focus();
  }, []);

  useEffect(() => {
    if (enPantallaCompleta) {
      estuvoEnPantallaCompleta.current = true;
      capa.current?.focus();
    } else if (estuvoEnPantallaCompleta.current) {
      estuvoEnPantallaCompleta.current = false;
      volver.current?.focus();
    }
  }, [enPantallaCompleta]);

  async function volverAPantallaCompleta() {
    if (!(await pedirPantallaCompleta())) onSinPantallaCompleta();
  }

  async function cerrar() {
    await salirDePantallaCompleta();
    onCerrar();
  }

  return createPortal(
    <div ref={capa} className="proyeccion" role="region" aria-label="Proyección" tabIndex={-1}>
      <div className="proyeccion__lienzo">
        <div className="proyeccion__segura">
          <div className="proyeccion__tilde" aria-hidden="true" />
          <p key={bloque.id} className="proyeccion__titulo">
            {bloque.nombre}
          </p>
        </div>
      </div>
      {!enPantallaCompleta && (
        <div className="proyeccion__barra" role="group" aria-label="Controles de la proyección">
          {sinPantallaCompleta ? (
            <p role="status">Este navegador no dejó ampliar la pantalla. Pulse F11 para ampliar.</p>
          ) : (
            <button
              ref={volver}
              type="button"
              className="boton boton--primario"
              onClick={() => void volverAPantallaCompleta()}
            >
              Volver a pantalla completa
            </button>
          )}
          <button type="button" className="boton boton--contorno" onClick={() => void cerrar()}>
            Cerrar proyección
          </button>
        </div>
      )}
    </div>,
    document.body,
  );
}
