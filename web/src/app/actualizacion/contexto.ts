import { createContext, use } from 'react';

export interface Actualizacion {
  readonly hayVersionNueva: boolean;
  readonly buscar: () => void;
  readonly actualizar: () => void;
}

const SIN_SERVICE_WORKER: Actualizacion = {
  hayVersionNueva: false,
  buscar: () => undefined,
  actualizar: () => undefined,
};

export const ContextoDeActualizacion = createContext<Actualizacion>(SIN_SERVICE_WORKER);

export function useActualizacion(): Actualizacion {
  return use(ContextoDeActualizacion);
}
