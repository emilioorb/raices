/* RN-03: 1 pregunta abierta, 2 pista, 3 dos opciones, 4 respuesta. Se puede ir directo a la respuesta, no volver atrás. */
export type Peldano = 1 | 2 | 3 | 4;

export type Apoyo = 'pista' | 'opciones' | 'respuesta';

const PELDANO_DEL_APOYO: Record<Apoyo, Peldano> = { pista: 2, opciones: 3, respuesta: 4 };

/** RF-03 c2, c3 y c5: qué apoyos se ofrecen en cada peldaño, en su orden. */
export function apoyosDisponibles(peldano: Peldano): readonly Apoyo[] {
  switch (peldano) {
    case 1:
      return ['pista', 'respuesta'];
    case 2:
      return ['opciones', 'respuesta'];
    case 3:
      return ['respuesta'];
    case 4:
      return [];
  }
}

export function darApoyo(peldano: Peldano, apoyo: Apoyo): Peldano {
  return apoyosDisponibles(peldano).includes(apoyo) ? PELDANO_DEL_APOYO[apoyo] : peldano;
}

/** El siguiente peldaño de la escalera, que es la acción principal mientras no se vea la respuesta. */
export function apoyoSiguiente(peldano: Peldano): Apoyo | undefined {
  return apoyosDisponibles(peldano)[0];
}

export function esPeldano(valor: unknown): valor is Peldano {
  return valor === 1 || valor === 2 || valor === 3 || valor === 4;
}
