import { ULTIMO_BLOQUE } from './bloques';
import { type Apoyo, apoyoSiguiente, darApoyo, type Peldano } from './escalera';

/** Dónde va la sesión: bloque (RN-01), pregunta del bloque y peldaño de la escalera (RN-03). */
export interface Posicion {
  readonly bloque: number;
  readonly pregunta: number;
  readonly peldano: Peldano;
}

export type Paso =
  | { readonly tipo: 'siguiente' }
  | { readonly tipo: 'anterior' }
  | { readonly tipo: 'apoyo'; readonly apoyo: Apoyo }
  | { readonly tipo: 'saltar' }
  | { readonly tipo: 'repetir' };

/** Cuántas preguntas tiene cada bloque; un bloque sin preguntas es una sola pantalla. */
export type PreguntasPorBloque = (bloque: number) => number;

export const INICIO: Posicion = { bloque: 0, pregunta: 0, peldano: 1 };

function enPregunta(bloque: number, pregunta: number): Posicion {
  return { bloque, pregunta, peldano: 1 };
}

function pantallaSiguiente(posicion: Posicion, preguntas: PreguntasPorBloque): Posicion {
  if (posicion.pregunta + 1 < preguntas(posicion.bloque)) return enPregunta(posicion.bloque, posicion.pregunta + 1);
  if (posicion.bloque === ULTIMO_BLOQUE) return posicion;
  return enPregunta(posicion.bloque + 1, 0);
}

/** RF-02 c4: en la primera pantalla, retroceder no hace nada. Al volver a un bloque se llega a su última pregunta. */
function pantallaAnterior(posicion: Posicion, preguntas: PreguntasPorBloque): Posicion {
  if (posicion.pregunta > 0) return enPregunta(posicion.bloque, posicion.pregunta - 1);
  if (posicion.bloque === 0) return posicion;
  const anterior = posicion.bloque - 1;
  return enPregunta(anterior, Math.max(preguntas(anterior) - 1, 0));
}

/** Una sesión guardada puede apuntar a una pregunta que el contenido ya no tiene (otra versión): queda en la última. */
export function ajustar(posicion: Posicion, preguntas: PreguntasPorBloque): Posicion {
  const total = preguntas(posicion.bloque);
  if (total === 0) return posicion.pregunta === 0 && posicion.peldano === 1 ? posicion : enPregunta(posicion.bloque, 0);
  return posicion.pregunta < total ? posicion : enPregunta(posicion.bloque, total - 1);
}

export function tienePreguntas(posicion: Posicion, preguntas: PreguntasPorBloque): boolean {
  return preguntas(posicion.bloque) > 0;
}

/**
 * «Siguiente» es la acción principal: mientras la respuesta no está a la vista, sube un peldaño;
 * con la respuesta, pasa a la pantalla siguiente (DESIGN.md, «Una sola acción principal a la vez»).
 */
export function avanzar(guardada: Posicion, paso: Paso, preguntas: PreguntasPorBloque): Posicion {
  const posicion = ajustar(guardada, preguntas);
  const conEscalera = tienePreguntas(posicion, preguntas);
  switch (paso.tipo) {
    case 'siguiente': {
      const apoyo = conEscalera ? apoyoSiguiente(posicion.peldano) : undefined;
      return apoyo === undefined ? pantallaSiguiente(posicion, preguntas) : { ...posicion, peldano: darApoyo(posicion.peldano, apoyo) };
    }
    case 'anterior':
      return pantallaAnterior(posicion, preguntas);
    case 'apoyo':
      return conEscalera ? { ...posicion, peldano: darApoyo(posicion.peldano, paso.apoyo) } : posicion;
    case 'saltar':
      return conEscalera ? pantallaSiguiente(posicion, preguntas) : posicion;
    case 'repetir':
      return conEscalera ? { ...posicion, peldano: 1 } : posicion;
  }
}

export function esPrimeraPantalla(posicion: Posicion): boolean {
  return posicion.bloque === 0 && posicion.pregunta === 0;
}

export function esUltimaPantalla(posicion: Posicion, preguntas: PreguntasPorBloque): boolean {
  return posicion.bloque === ULTIMO_BLOQUE && posicion.pregunta + 1 >= preguntas(posicion.bloque);
}
