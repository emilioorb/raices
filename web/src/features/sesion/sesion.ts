import type { SesionEnCursoGuardada, SesionGuardada } from '@/lib/almacen/esquema';

import { ULTIMO_BLOQUE } from './bloques';
import { type Dominio, esDominio } from './dominios';
import { esPeldano, type Peldano } from './escalera';

export interface SesionEnCurso {
  readonly grupoId: string;
  readonly grupoNombre: string;
  readonly dia: string;
  readonly dominio: Dominio;
  readonly bloque: number;
  readonly pregunta: number;
  readonly peldano: Peldano;
}

export type SesionEnCursoLeida = Omit<SesionEnCursoGuardada, 'dominio' | 'pregunta' | 'peldano'> & {
  readonly dominio: Dominio;
  readonly pregunta: number;
  readonly peldano: Peldano;
};

export interface SesionTerminada {
  readonly grupoId: string;
  readonly dominio: Dominio;
  readonly terminadaEn: string;
}

const DIA = /^\d{4}-\d{2}-\d{2}$/;
const INSTANTE = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\.\d{3}Z$/;

function esDia(valor: unknown): valor is string {
  return typeof valor === 'string' && DIA.test(valor);
}

function esInstante(valor: unknown): valor is string {
  return typeof valor === 'string' && INSTANTE.test(valor) && !Number.isNaN(Date.parse(valor));
}

function esObjeto(valor: unknown): valor is Record<string, unknown> {
  return typeof valor === 'object' && valor !== null;
}

export function leerSesionEnCurso(valor: unknown): SesionEnCursoLeida | null {
  if (!esObjeto(valor)) return null;
  const { grupoId, dia, dominio, bloque, empezadaEn, pregunta, peldano } = valor;
  if (
    typeof grupoId !== 'string' ||
    !esDia(dia) ||
    !esDominio(dominio) ||
    typeof bloque !== 'number' ||
    !Number.isInteger(bloque) ||
    bloque < 0 ||
    bloque > ULTIMO_BLOQUE ||
    !esInstante(empezadaEn)
  ) {
    return null;
  }
  /* Pregunta y peldaño son solo dónde va la pantalla: si faltan (sesión anterior a RF-03) o están dañados, se empieza la pregunta 1. */
  const preguntaValida = typeof pregunta === 'number' && Number.isSafeInteger(pregunta) && pregunta >= 0 ? pregunta : 0;
  const peldanoValido = esPeldano(peldano) ? peldano : 1;
  return { grupoId, dia, dominio, bloque, pregunta: preguntaValida, peldano: peldanoValido, empezadaEn };
}

export function leerSesionTerminada(valor: unknown): SesionTerminada | null {
  if (!esObjeto(valor)) return null;
  const { grupoId, dominio, terminadaEn } = valor;
  if (typeof grupoId !== 'string' || !esDominio(dominio) || !esInstante(terminadaEn)) return null;
  return { grupoId, dominio, terminadaEn };
}

/** RF-01 c2, c3 y c5: el dominio sale de la última sesión terminada de ese grupo, no de otro. */
export function ultimoDominio(sesiones: readonly SesionTerminada[]): Dominio | undefined {
  return sesiones.toSorted((a, b) => b.terminadaEn.localeCompare(a.terminadaEn))[0]?.dominio;
}

export function sesionParaGuardar(enCurso: SesionEnCursoLeida, terminadaEn: Date): SesionGuardada {
  return {
    id: crypto.randomUUID(),
    grupoId: enCurso.grupoId,
    dia: enCurso.dia,
    dominio: enCurso.dominio,
    terminadaEn: terminadaEn.toISOString(),
  };
}
