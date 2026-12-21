import type { DBSchema } from 'idb';

export const NOMBRE_DE_LA_BASE = 'raices';
export const VERSION_DE_LA_BASE = 1;

export interface GrupoGuardado {
  id: string;
  nombre: string;
  creadoEn: string;
}

export interface SesionGuardada {
  id: string;
  grupoId: string;
  fecha: string;
}

export interface EsquemaRaices extends DBSchema {
  grupos: {
    key: string;
    value: GrupoGuardado;
  };
  sesiones: {
    key: string;
    value: SesionGuardada;
    indexes: { 'por-grupo': string };
  };
}
