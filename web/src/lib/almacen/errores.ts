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

/* Solo el nombre, nunca el mensaje ni el objeto: pueden describir datos del registro. Esto no se conecta a la red (RNF-04). */
function nombreDelError(error: unknown): string {
  return error instanceof Error ? error.name : 'desconocido';
}

export async function enElAlmacen<T, E>(
  operacion: () => Promise<Resultado<T, E>>,
): Promise<Resultado<T, E | ErrorDeAlmacen>> {
  try {
    return await operacion();
  } catch (error: unknown) {
    const clase = clasificarError(error);
    if (clase === 'inesperado') console.error('Raíces: error inesperado en el almacén', nombreDelError(error));
    return fallo(clase);
  }
}
