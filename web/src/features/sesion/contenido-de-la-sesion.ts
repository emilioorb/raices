import { type Pregunta, type Tema, TEMAS } from '@/contenido';

import { BLOQUES } from './bloques';
import type { Dominio } from './dominios';
import type { PreguntasPorBloque } from './recorrido';

export const BLOQUE_DE_LA_ACTIVIDAD = BLOQUES.findIndex((bloque) => bloque.id === 'actividad-central');

/**
 * El tema de la Actividad central. Mientras el dominio tenga un solo tema se usa sin pedir elección (RF-04 c4);
 * la elección entre dos temas llega con RF-04.
 */
export function temaDeLaSesion(dominio: Dominio, temas: readonly Tema[] = TEMAS): Tema | undefined {
  return temas.find((tema) => tema.dominio === dominio);
}

export function preguntasDe(dominio: Dominio, temas: readonly Tema[] = TEMAS): PreguntasPorBloque {
  const cuantas = temaDeLaSesion(dominio, temas)?.preguntas.length ?? 0;
  return (bloque) => (bloque === BLOQUE_DE_LA_ACTIVIDAD ? cuantas : 0);
}

export function preguntaEn(tema: Tema | undefined, indice: number): Pregunta | undefined {
  if (tema === undefined) return undefined;
  return tema.preguntas[Math.min(indice, tema.preguntas.length - 1)];
}
