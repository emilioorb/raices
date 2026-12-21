/* RN-01: cuatro bloques, en este orden y con esta duración. */
export type IdDeBloque = 'bienvenida' | 'calentamiento' | 'actividad-central' | 'cierre';

export interface Bloque {
  readonly id: IdDeBloque;
  readonly nombre: string;
  readonly minutos: number;
}

const BIENVENIDA: Bloque = { id: 'bienvenida', nombre: 'Bienvenida', minutos: 10 };

export const BLOQUES: readonly Bloque[] = [
  BIENVENIDA,
  { id: 'calentamiento', nombre: 'Calentamiento', minutos: 5 },
  { id: 'actividad-central', nombre: 'Actividad central', minutos: 25 },
  { id: 'cierre', nombre: 'Cierre', minutos: 5 },
];

export const ULTIMO_BLOQUE = BLOQUES.length - 1;

export function bloqueEn(indice: number): Bloque {
  return BLOQUES[Math.min(Math.max(indice, 0), ULTIMO_BLOQUE)] ?? BIENVENIDA;
}

export function moverBloque(indice: number, paso: -1 | 1): number {
  return Math.min(Math.max(indice + paso, 0), ULTIMO_BLOQUE);
}
