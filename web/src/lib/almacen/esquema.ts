import type { DBSchema } from 'idb';

export const NOMBRE_DE_LA_BASE = 'raices';
export const VERSION_DE_LA_BASE = 2;

export const CLAVE_DE_LA_SESION_EN_CURSO = 'actual';

export interface GrupoGuardado {
  id: string;
  nombre: string;
  creadoEn: string;
}

/** Sesión terminada. `dia` es AAAA-MM-DD en hora de Costa Rica; `dominio` se valida en features/sesion. */
export interface SesionGuardada {
  id: string;
  grupoId: string;
  dia: string;
  dominio: string;
  terminadaEn: string;
}

export interface SesionEnCursoGuardada {
  grupoId: string;
  dia: string;
  dominio: string;
  bloque: number;
  empezadaEn: string;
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
  'sesion-en-curso': {
    key: string;
    value: SesionEnCursoGuardada;
  };
}
