import { openDB, type IDBPDatabase } from 'idb';

import { type EsquemaRaices, NOMBRE_DE_LA_BASE, VERSION_DE_LA_BASE } from './esquema';
import { migrar } from './migraciones';

export type BaseRaices = IDBPDatabase<EsquemaRaices>;

export type MotivoDeCierre =
  | 'version-nueva-en-otra-pestana'
  | 'cerrada-por-el-navegador'
  | 'otra-ventana-la-tiene-abierta';

interface AlCerrarse {
  readonly alCerrarse?: (motivo: MotivoDeCierre) => void;
}

export function abrirBase(nombre: string = NOMBRE_DE_LA_BASE, { alCerrarse }: AlCerrarse = {}): Promise<BaseRaices> {
  let abierta: BaseRaices | undefined;
  const promesa = openDB<EsquemaRaices>(nombre, VERSION_DE_LA_BASE, {
    upgrade(base, versionAnterior) {
      migrar(base, versionAnterior);
    },
    blocked() {
      alCerrarse?.('otra-ventana-la-tiene-abierta');
    },
    blocking() {
      abierta?.close();
      alCerrarse?.('version-nueva-en-otra-pestana');
    },
    terminated() {
      alCerrarse?.('cerrada-por-el-navegador');
    },
  });
  return promesa.then((base) => {
    abierta = base;
    return base;
  });
}

type OyenteDeCierre = (motivo: MotivoDeCierre) => void;

const oyentesDeCierre = new Set<OyenteDeCierre>();
let conexion: Promise<BaseRaices> | undefined;
let ultimoMotivo: MotivoDeCierre | undefined;

function avisarCierre(propia: Promise<BaseRaices>, motivo: MotivoDeCierre) {
  if (conexion === propia) conexion = undefined;
  ultimoMotivo = motivo;
  for (const oyente of oyentesDeCierre) oyente(motivo);
}

export function obtenerBase(): Promise<BaseRaices> {
  if (conexion !== undefined) return conexion;
  const propia: Promise<BaseRaices> = abrirBase(NOMBRE_DE_LA_BASE, {
    alCerrarse: (motivo) => {
      avisarCierre(propia, motivo);
    },
  });
  conexion = propia;
  propia.catch(() => {
    if (conexion === propia) conexion = undefined;
  });
  return propia;
}

export function alCerrarseLaBase(oyente: OyenteDeCierre): () => void {
  oyentesDeCierre.add(oyente);
  if (ultimoMotivo !== undefined) oyente(ultimoMotivo);
  return () => oyentesDeCierre.delete(oyente);
}
