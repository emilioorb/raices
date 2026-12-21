import { fallo, type Resultado } from '@/lib/resultado';

export type ErrorDeAlmacen = 'base-cerrada' | 'almacenamiento-lleno' | 'inesperado';

const CERRADA = new Set(['InvalidStateError', 'VersionError', 'AbortError', 'UnknownError', 'TransactionInactiveError']);

export function clasificarError(error: unknown): ErrorDeAlmacen {
  if (error instanceof DOMException) {
    if (error.name === 'QuotaExceededError') return 'almacenamiento-lleno';
    if (CERRADA.has(error.name)) return 'base-cerrada';
  }
  return 'inesperado';
}

export async function enElAlmacen<T, E>(
  operacion: () => Promise<Resultado<T, E>>,
): Promise<Resultado<T, E | ErrorDeAlmacen>> {
  try {
    return await operacion();
  } catch (error: unknown) {
    const clase = clasificarError(error);
    if (clase === 'inesperado') console.error(error);
    return fallo(clase);
  }
}
