import type { BaseRaices } from '@/lib/almacen/base';
import { type ErrorDeAlmacen, enElAlmacen } from '@/lib/almacen/errores';
import { CLAVE_DE_LA_SESION_EN_CURSO, type GrupoGuardado } from '@/lib/almacen/esquema';
import { esGrupoGuardado } from '@/lib/almacen/validar';
import { diaEnCostaRica } from '@/lib/fecha';
import { exito, fallo, type Resultado } from '@/lib/resultado';

import { type Dominio, dominioQueToca } from './dominios';
import { avanzar, INICIO, type Paso, type Posicion, type PreguntasPorBloque } from './recorrido';
import {
  leerSesionEnCurso,
  leerSesionTerminada,
  type SesionEnCurso,
  type SesionEnCursoLeida,
  sesionParaGuardar,
  ultimoDominio,
} from './sesion';

export type ErrorDeSesion =
  | 'grupo-no-existe'
  | 'sin-sesion-en-curso'
  | 'ya-hay-sesion-en-curso'
  | 'datos-danados'
  | ErrorDeAlmacen;

const CLAVE = CLAVE_DE_LA_SESION_EN_CURSO;

/** RF-01 c4: una sesión sin terminar vale solo el mismo día y si su grupo sigue existiendo. */
function vigente(leida: unknown, grupo: GrupoGuardado | undefined, ahora: Date): SesionEnCurso | null {
  const enCurso = leerSesionEnCurso(leida);
  if (enCurso === null || grupo === undefined || enCurso.dia !== diaEnCostaRica(ahora)) return null;
  const { grupoId, dia, dominio, bloque, pregunta, peldano } = enCurso;
  return { grupoId, grupoNombre: grupo.nombre, dia, dominio, bloque, pregunta, peldano };
}

interface AlmacenDeGrupos {
  get: (id: string) => Promise<unknown>;
}

/** Un grupo dañado se trata como ausente: su sesión no se ofrece ni se guarda. */
async function leerGrupo(grupos: AlmacenDeGrupos, id: string): Promise<GrupoGuardado | undefined> {
  const leido = await grupos.get(id);
  return esGrupoGuardado(leido) ? leido : undefined;
}

async function leerGrupoDe(grupos: AlmacenDeGrupos, leida: unknown) {
  const enCurso = leerSesionEnCurso(leida);
  return enCurso === null ? undefined : leerGrupo(grupos, enCurso.grupoId);
}

/** Solo lee: la de otro día o la de un grupo quitado no se ofrece, y la reemplaza la siguiente que se empiece. */
export function obtenerSesionEnCurso(base: BaseRaices, ahora: Date): Promise<Resultado<SesionEnCurso | null, ErrorDeSesion>> {
  return enElAlmacen(async () => {
    const tx = base.transaction(['sesion-en-curso', 'grupos'], 'readonly');
    const leida: unknown = await tx.objectStore('sesion-en-curso').get(CLAVE);
    const grupo = await leerGrupoDe(tx.objectStore('grupos'), leida);
    await tx.done;
    return exito(vigente(leida, grupo, ahora));
  });
}

/** RF-01 c1, c2, c3 y c5. No pisa una sesión vigente: esa se sigue o se descarta. */
export function empezarSesion(base: BaseRaices, grupoId: string, ahora: Date): Promise<Resultado<SesionEnCurso, ErrorDeSesion>> {
  return enElAlmacen(async () => {
    const tx = base.transaction(['grupos', 'sesiones', 'sesion-en-curso'], 'readwrite');
    const grupos = tx.objectStore('grupos');
    const anterior: unknown = await tx.objectStore('sesion-en-curso').get(CLAVE);
    const grupoAnterior = await leerGrupoDe(grupos, anterior);
    const grupo = await leerGrupo(grupos, grupoId);
    const leidas: unknown[] = await tx.objectStore('sesiones').index('por-grupo').getAll(grupoId);
    if (vigente(anterior, grupoAnterior, ahora) !== null) {
      await tx.done;
      return fallo('ya-hay-sesion-en-curso');
    }
    if (grupo === undefined) {
      await tx.done;
      return fallo('grupo-no-existe');
    }
    const terminadas = leidas.map(leerSesionTerminada);
    const validas = terminadas.filter((sesion) => sesion !== null);
    if (validas.length !== terminadas.length) {
      await tx.done;
      return fallo('datos-danados');
    }
    const enCurso: SesionEnCursoLeida = {
      grupoId,
      dia: diaEnCostaRica(ahora),
      dominio: dominioQueToca(ultimoDominio(validas)),
      ...INICIO,
      empezadaEn: ahora.toISOString(),
    };
    await tx.objectStore('sesion-en-curso').put(enCurso, CLAVE);
    await tx.done;
    const { dia, dominio, bloque, pregunta, peldano } = enCurso;
    return exito({ grupoId, grupoNombre: grupo.nombre, dia, dominio, bloque, pregunta, peldano });
  });
}

/** Mueve la sesión un paso (RF-02, RF-03) y devuelve dónde quedó. */
export function moverSesion(
  base: BaseRaices,
  paso: Paso,
  preguntasDe: (dominio: Dominio) => PreguntasPorBloque,
): Promise<Resultado<Posicion, ErrorDeSesion>> {
  return enElAlmacen(async () => {
    const tx = base.transaction('sesion-en-curso', 'readwrite');
    const enCurso = leerSesionEnCurso(await tx.store.get(CLAVE));
    if (enCurso === null) {
      await tx.done;
      return fallo('sin-sesion-en-curso');
    }
    const posicion = avanzar(enCurso, paso, preguntasDe(enCurso.dominio));
    await tx.store.put({ ...enCurso, ...posicion }, CLAVE);
    await tx.done;
    return exito(posicion);
  });
}

/** Guarda la sesión para la rotación (RN-11: siempre con un grupo que existe). */
export function terminarSesion(base: BaseRaices, ahora: Date): Promise<Resultado<null, ErrorDeSesion>> {
  return enElAlmacen(async () => {
    const tx = base.transaction(['sesion-en-curso', 'sesiones', 'grupos'], 'readwrite');
    const almacen = tx.objectStore('sesion-en-curso');
    const enCurso = leerSesionEnCurso(await almacen.get(CLAVE));
    const grupo = enCurso === null ? undefined : await leerGrupo(tx.objectStore('grupos'), enCurso.grupoId);
    if (enCurso === null) {
      await tx.done;
      return fallo('sin-sesion-en-curso');
    }
    if (grupo === undefined) {
      await almacen.delete(CLAVE);
      await tx.done;
      return fallo('grupo-no-existe');
    }
    await tx.objectStore('sesiones').add(sesionParaGuardar(enCurso, ahora));
    await almacen.delete(CLAVE);
    await tx.done;
    return exito(null);
  });
}

export function descartarSesion(base: BaseRaices): Promise<Resultado<null, ErrorDeSesion>> {
  return enElAlmacen(async () => {
    await base.delete('sesion-en-curso', CLAVE);
    return exito(null);
  });
}
