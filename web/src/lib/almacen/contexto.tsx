import { createContext, type ReactNode, use } from 'react';

import type { BaseRaices } from './base';

export type ObtenerBase = () => Promise<BaseRaices>;

const ContextoDeBase = createContext<ObtenerBase | null>(null);

export function ProveedorDeBase({ obtener, children }: { obtener: ObtenerBase; children: ReactNode }) {
  return <ContextoDeBase value={obtener}>{children}</ContextoDeBase>;
}

export function useObtenerBase(): ObtenerBase {
  const obtener = use(ContextoDeBase);
  if (obtener === null) throw new Error('useObtenerBase necesita un ProveedorDeBase más arriba');
  return obtener;
}
