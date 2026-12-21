import type { BaseRaices } from '@/lib/almacen/base';
import { type ErrorDeAlmacen, enElAlmacen } from '@/lib/almacen/errores';
import { CLAVE_DE_LA_SESION_EN_CURSO, type GrupoGuardado } from '@/lib/almacen/esquema';
import { esGrupoGuardado, grupoYDiaDeSesionEnCurso } from '@/lib/almacen/validar';
import { diaEnCostaRica } from '@/lib/fecha';
import { exito, fallo, type Resultado } from '@/lib/resultado';

import { type ErrorDeNombre, type Grupo, validarNombre } from './grupo';

type DatosDanados = 'datos-danados';

export type ErrorAlLeer = DatosDanados | ErrorDeAlmacen;
export type ErrorAlCrear = ErrorDeNombre | DatosDanados | ErrorDeAlmacen;
export type ErrorAlRenombrar = ErrorDeNombre | 'no-existe' | DatosDanados | ErrorDeAlmacen;
export type ErrorAlQuitar = 'tiene-sesiones' | 'tiene-sesion-en-curso' | 'no-existe' | ErrorDeAlmacen;

function validarGuardados(leidos: unknown[]): Resultado<GrupoGuardado[], DatosDanados> {
  return leidos.every(esGrupoGuardado) ? exito(leidos) : fallo('datos-danados');
}

function porFechaDeCreacion(a: GrupoGuardado, b: GrupoGuardado): number {
  return a.creadoEn.localeCompare(b.creadoEn) || a.id.localeCompare(b.id);
}

export function listarGrupos(base: BaseRaices): Promise<Resultado<Grupo[], ErrorAlLeer>> {
  return enElAlmacen(async () => {
    const tx = base.transaction(['grupos', 'sesiones'], 'readonly');
    const guardados = validarGuardados(await tx.objectStore('grupos').getAll());
    if (!guardados.ok) {
      await tx.done;
      return guardados;
    }
    const porGrupo = tx.objectStore('sesiones').index('por-grupo');
    const grupos = await Promise.all(
      guardados.valor.map(async (guardado) => ({ ...guardado, sesiones: await porGrupo.count(guardado.id) })),
    );
    await tx.done;
    return exito(grupos.toSorted(porFechaDeCreacion));
  });
}

export function crearGrupo(base: BaseRaices, nombre: string): Promise<Resultado<Grupo, ErrorAlCrear>> {
  return enElAlmacen(async () => {
    const tx = base.transaction('grupos', 'readwrite');
    const existentes = validarGuardados(await tx.store.getAll());
    const validado = existentes.ok
      ? validarNombre(
          nombre,
          existentes.valor.map((grupo) => grupo.nombre),
        )
      : existentes;
    if (!validado.ok) {
      await tx.done;
      return validado;
    }
    const nuevo: GrupoGuardado = { id: crypto.randomUUID(), nombre: validado.valor, creadoEn: new Date().toISOString() };
    await tx.store.add(nuevo);
    await tx.done;
    return exito({ ...nuevo, sesiones: 0 });
  });
}

export function renombrarGrupo(
  base: BaseRaices,
  id: string,
  nombre: string,
): Promise<Resultado<GrupoGuardado, ErrorAlRenombrar>> {
  return enElAlmacen(async () => {
    const tx = base.transaction('grupos', 'readwrite');
    const existentes = validarGuardados(await tx.store.getAll());
    if (!existentes.ok) {
      await tx.done;
      return existentes;
    }
    const actual = existentes.valor.find((grupo) => grupo.id === id);
    if (actual === undefined) {
      await tx.done;
      return fallo('no-existe');
    }
    const validado = validarNombre(
      nombre,
      existentes.valor.filter((grupo) => grupo.id !== id).map((grupo) => grupo.nombre),
    );
    if (!validado.ok) {
      await tx.done;
      return validado;
    }
    const renombrado: GrupoGuardado = { ...actual, nombre: validado.valor };
    await tx.store.put(renombrado);
    await tx.done;
    return exito(renombrado);
  });
}

/** RN-11: un grupo con una sesión empezada hoy no se quita; la de otro día ya no vale y se borra con él. */
export function quitarGrupo(base: BaseRaices, id: string, ahora: Date): Promise<Resultado<null, ErrorAlQuitar>> {
  return enElAlmacen(async () => {
    const tx = base.transaction(['grupos', 'sesiones', 'sesion-en-curso'], 'readwrite');
    const grupos = tx.objectStore('grupos');
    const enCursoAlmacen = tx.objectStore('sesion-en-curso');
    const existe = (await grupos.count(id)) > 0;
    const sesiones = await tx.objectStore('sesiones').index('por-grupo').count(id);
    const enCurso = grupoYDiaDeSesionEnCurso(await enCursoAlmacen.get(CLAVE_DE_LA_SESION_EN_CURSO));
    const esDeEsteGrupo = enCurso?.grupoId === id;
    const esDeHoy = enCurso?.dia === diaEnCostaRica(ahora);
    if (!existe || sesiones > 0 || (esDeEsteGrupo && esDeHoy)) {
      await tx.done;
      return fallo(!existe ? 'no-existe' : sesiones > 0 ? 'tiene-sesiones' : 'tiene-sesion-en-curso');
    }
    if (esDeEsteGrupo) await enCursoAlmacen.delete(CLAVE_DE_LA_SESION_EN_CURSO);
    await grupos.delete(id);
    await tx.done;
    return exito(null);
  });
}
