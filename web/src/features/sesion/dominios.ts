/* RN-02: un dominio por sesión, en este orden, y vuelta a Baúl. */
export type Dominio = 'baul' | 'palabras' | 'numeros' | 'categorias' | 'creatividad' | 'caras-y-lugares' | 'sonidos';

export const DOMINIOS: readonly Dominio[] = [
  'baul',
  'palabras',
  'numeros',
  'categorias',
  'creatividad',
  'caras-y-lugares',
  'sonidos',
];

export const NOMBRE_DEL_DOMINIO: Record<Dominio, string> = {
  baul: 'Baúl',
  palabras: 'Palabras',
  numeros: 'Números',
  categorias: 'Categorías',
  creatividad: 'Creatividad',
  'caras-y-lugares': 'Caras y lugares',
  sonidos: 'Sonidos',
};

export function esDominio(valor: unknown): valor is Dominio {
  return DOMINIOS.some((dominio) => dominio === valor);
}

export function dominioQueToca(ultimo: Dominio | undefined): Dominio {
  if (ultimo === undefined) return 'baul';
  const siguiente = DOMINIOS[(DOMINIOS.indexOf(ultimo) + 1) % DOMINIOS.length];
  return siguiente ?? 'baul';
}
