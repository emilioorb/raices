import type { IDBPDatabase } from 'idb';

import type { EsquemaRaices } from './esquema';

type Base = IDBPDatabase<EsquemaRaices>;

/* Una función por versión, acumulativas y sincrónicas (ADR-0003). Ninguna borra un almacén ni lo vacía (RF-12, criterio 3). */

function migrarA1(base: Base) {
  base.createObjectStore('grupos', { keyPath: 'id' });
  const sesiones = base.createObjectStore('sesiones', { keyPath: 'id' });
  sesiones.createIndex('por-grupo', 'grupoId');
}

export function migrar(base: Base, versionAnterior: number) {
  if (versionAnterior < 1) migrarA1(base);
}
