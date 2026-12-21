import { useEffect, useRef } from 'react';

export type AccionDeTecla = 'siguiente' | 'anterior';

const SIGUIENTE = new Set(['ArrowRight', 'PageDown', ' ', 'Enter']);
const ANTERIOR = new Set(['ArrowLeft', 'PageUp']);
const CONTROLES = new Set(['INPUT', 'TEXTAREA', 'SELECT', 'BUTTON', 'A']);

interface Tecla {
  readonly key: string;
  readonly altKey: boolean;
  readonly ctrlKey: boolean;
  readonly metaKey: boolean;
  readonly target: EventTarget | null;
}

function esControl(objetivo: EventTarget | null): boolean {
  return objetivo instanceof HTMLElement && (CONTROLES.has(objetivo.tagName) || objetivo.isContentEditable);
}

/**
 * DESIGN.md, «Teclado, control remoto y clicker»: los únicos atajos. Espacio y Enter no avanzan
 * si el foco está en un control. B y «.» (algunos clickers) se ignoran.
 */
export function accionDeTecla(tecla: Tecla): AccionDeTecla | null {
  if (tecla.altKey || tecla.ctrlKey || tecla.metaKey) return null;
  if ((tecla.key === ' ' || tecla.key === 'Enter') && esControl(tecla.target)) return null;
  if (SIGUIENTE.has(tecla.key)) return 'siguiente';
  if (ANTERIOR.has(tecla.key)) return 'anterior';
  return null;
}

export function useTeclasDeProyeccion(activo: boolean, alPulsar: (accion: AccionDeTecla) => void): void {
  const ultimoAlPulsar = useRef(alPulsar);

  useEffect(() => {
    ultimoAlPulsar.current = alPulsar;
  });

  useEffect(() => {
    if (!activo) return undefined;
    function alTeclear(evento: KeyboardEvent) {
      if (evento.repeat) return;
      const accion = accionDeTecla(evento);
      if (accion === null) return;
      evento.preventDefault();
      ultimoAlPulsar.current(accion);
    }
    window.addEventListener('keydown', alTeclear);
    return () => {
      window.removeEventListener('keydown', alTeclear);
    };
  }, [activo]);
}
