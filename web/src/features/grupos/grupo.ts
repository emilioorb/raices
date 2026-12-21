import { exito, fallo, type Resultado } from '@/lib/resultado';

export const LARGO_MAXIMO_DEL_NOMBRE = 40;

export interface Grupo {
  readonly id: string;
  readonly nombre: string;
  readonly creadoEn: string;
  readonly sesiones: number;
}

export type ErrorDeNombre = 'vacio' | 'muy-largo' | 'repetido';

/* Sin caracteres de formato invisibles (U+200B, U+202E…): dos nombres que se ven iguales serían distintos. */
export function normalizarNombre(nombre: string): string {
  return nombre.normalize('NFC').replace(/\p{Cf}/gu, '').trim().replace(/\s+/g, ' ');
}

function mismoNombre(a: string, b: string): boolean {
  return a.localeCompare(b, 'es-CR', { sensitivity: 'accent' }) === 0;
}

export function validarNombre(nombre: string, otrosNombres: readonly string[]): Resultado<string, ErrorDeNombre> {
  const limpio = normalizarNombre(nombre);
  if (limpio === '') return fallo('vacio');
  if (limpio.length > LARGO_MAXIMO_DEL_NOMBRE) return fallo('muy-largo');
  if (otrosNombres.some((otro) => mismoNombre(otro, limpio))) return fallo('repetido');
  return exito(limpio);
}
