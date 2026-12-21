import { describe, expect, it } from 'vitest';

import { BLOQUES, moverBloque } from './bloques';
import { DOMINIOS, dominioQueToca } from './dominios';

describe('rotación de dominios (RN-02)', () => {
  it('RF-01, criterio 3: sin sesiones, el dominio es Baúl', () => {
    expect(dominioQueToca(undefined)).toBe('baul');
  });

  it('RF-01, criterio 2: después de Baúl toca Palabras', () => {
    expect(dominioQueToca('baul')).toBe('palabras');
  });

  it('sigue el orden de RN-02 y vuelve a Baúl después de Sonidos', () => {
    expect(DOMINIOS).toEqual(['baul', 'palabras', 'numeros', 'categorias', 'creatividad', 'caras-y-lugares', 'sonidos']);
    expect(dominioQueToca('creatividad')).toBe('caras-y-lugares');
    expect(dominioQueToca('sonidos')).toBe('baul');
  });
});

describe('bloques (RN-01)', () => {
  it('RF-01, criterio 1: cuatro bloques en orden, con 45 minutos en total', () => {
    expect(BLOQUES.map((bloque) => bloque.nombre)).toEqual(['Bienvenida', 'Calentamiento', 'Actividad central', 'Cierre']);
    expect(BLOQUES.map((bloque) => bloque.minutos)).toEqual([10, 5, 25, 5]);
  });

  it('no se mueve antes del primero ni después del último', () => {
    expect(moverBloque(0, -1)).toBe(0);
    expect(moverBloque(3, 1)).toBe(3);
    expect(moverBloque(1, 1)).toBe(2);
  });
});
