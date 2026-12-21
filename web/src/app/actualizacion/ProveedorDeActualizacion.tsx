import { type ReactNode, useMemo, useRef } from 'react';
import { useRegisterSW } from 'virtual:pwa-register/react';

import { type Actualizacion, ContextoDeActualizacion } from './contexto';

/* ADR-0005: la versión nueva se busca y se ofrece solo en Inicio; nunca se activa sola. */
export function ProveedorDeActualizacion({ children }: { children: ReactNode }) {
  const registro = useRef<ServiceWorkerRegistration | undefined>(undefined);
  const {
    needRefresh: [hayVersionNueva],
    updateServiceWorker,
  } = useRegisterSW({
    onRegisteredSW(_url, registrado) {
      registro.current = registrado;
    },
    onNeedReload() {
      window.location.reload();
    },
  });

  const actualizacion = useMemo<Actualizacion>(
    () => ({
      hayVersionNueva,
      buscar: () => {
        void registro.current?.update().catch(() => undefined);
      },
      actualizar: () => {
        void updateServiceWorker();
      },
    }),
    [hayVersionNueva, updateServiceWorker],
  );

  return <ContextoDeActualizacion value={actualizacion}>{children}</ContextoDeActualizacion>;
}
