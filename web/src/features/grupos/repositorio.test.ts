import { openDB } from 'idb';
import { beforeEach, describe, expect, it } from 'vitest';

import type { BaseRaices } from '@/lib/almacen/base';
import { abrirBaseDePrueba } from '@/test/base-de-prueba';

import { crearGrupo, listarGrupos, quitarGrupo, renombrarGrupo } from './repositorio';

const HOY = new Date('2027-01-05T15:30:00.000Z');

let base: BaseRaices;

beforeEach(async () => {
  base = await abrirBaseDePrueba();
  return () => { base.close(); };
});

async function nombres() {
  const resultado = await listarGrupos(base);
  if (!resultado.ok) throw new Error(resultado.error);
  return resultado.valor.map((grupo) => grupo.nombre);
}

describe('repositorio de grupos', () => {
  it('RF-01, criterio 6: en una base nueva no hay grupos', async () => {
    expect(await nombres()).toEqual([]);
  });

  it('RF-01, criterio 6: crea los grupos que se quieran, en el orden en que se crearon', async () => {
    await crearGrupo(base, 'Lunes');
    await crearGrupo(base, 'Martes');
    await crearGrupo(base, 'Jueves');

    expect(await nombres()).toEqual(['Lunes', 'Martes', 'Jueves']);
  });

  it('RF-01, criterio 6: no crea un grupo con nombre vacío ni repetido', async () => {
    await crearGrupo(base, 'Lunes');

    expect(await crearGrupo(base, ' ')).toEqual({ ok: false, error: 'vacio' });
    expect(await crearGrupo(base, 'lunes')).toEqual({ ok: false, error: 'repetido' });
    expect(await nombres()).toEqual(['Lunes']);
  });

  it('RF-01, criterio 6: cambia el nombre de un grupo', async () => {
    const creado = await crearGrupo(base, 'Lunes');
    if (!creado.ok) throw new Error(creado.error);

    expect((await renombrarGrupo(base, creado.valor.id, 'Lunes en la mañana')).ok).toBe(true);
    expect(await nombres()).toEqual(['Lunes en la mañana']);
  });

  it('RF-01, criterio 6: puede dejar el mismo nombre al renombrar, pero no el de otro grupo', async () => {
    const lunes = await crearGrupo(base, 'Lunes');
    await crearGrupo(base, 'Martes');
    if (!lunes.ok) throw new Error(lunes.error);

    expect((await renombrarGrupo(base, lunes.valor.id, 'Lunes')).ok).toBe(true);
    expect(await renombrarGrupo(base, lunes.valor.id, 'MARTES')).toEqual({ ok: false, error: 'repetido' });
  });

  it('RF-01, criterio 6: quita un grupo que no tiene sesiones', async () => {
    const creado = await crearGrupo(base, 'Lunes');
    if (!creado.ok) throw new Error(creado.error);

    expect(await quitarGrupo(base, creado.valor.id, HOY)).toEqual({ ok: true, valor: null });
    expect(await nombres()).toEqual([]);
  });

  it('RF-01, criterio 6: no quita un grupo con sesiones (RN-11)', async () => {
    const creado = await crearGrupo(base, 'Lunes');
    if (!creado.ok) throw new Error(creado.error);
    await base.put('sesiones', { id: 's1', grupoId: creado.valor.id, dia: '2027-01-05', dominio: 'baul', terminadaEn: '2027-01-05T16:00:00.000Z' });

    expect(await quitarGrupo(base, creado.valor.id, HOY)).toEqual({ ok: false, error: 'tiene-sesiones' });
    const lista = await listarGrupos(base);
    expect(lista.ok && lista.valor[0]?.sesiones).toBe(1);
  });

  it('avisa de datos dañados en vez de mostrar grupos a medias', async () => {
    await base.put('grupos', { id: 'bien', nombre: 'Lunes', creadoEn: '2027-01-05' });
    const sinTipos = await openDB(base.name);
    await sinTipos.put('grupos', { id: 'roto', nombre: 7 });
    sinTipos.close();

    expect(await listarGrupos(base)).toEqual({ ok: false, error: 'datos-danados' });
  });

  it('con un grupo dañado no crea ni renombra: avisa sin volver a guardar lo dañado', async () => {
    const bien = await crearGrupo(base, 'Lunes');
    if (!bien.ok) throw new Error(bien.error);
    const sinTipos = await openDB(base.name);
    await sinTipos.put('grupos', { id: 'roto', nombre: 7 });
    sinTipos.close();

    expect(await crearGrupo(base, 'Martes')).toEqual({ ok: false, error: 'datos-danados' });
    expect(await renombrarGrupo(base, bien.valor.id, 'Lunes 2')).toEqual({ ok: false, error: 'datos-danados' });
    expect(await base.get('grupos', bien.valor.id)).toMatchObject({ nombre: 'Lunes' });
  });

  it('con la base cerrada devuelve un error tipado en vez de lanzar', async () => {
    base.close();

    expect(await crearGrupo(base, 'Lunes')).toEqual({ ok: false, error: 'base-cerrada' });
    expect(await listarGrupos(base)).toEqual({ ok: false, error: 'base-cerrada' });
    expect(await quitarGrupo(base, 'x', HOY)).toEqual({ ok: false, error: 'base-cerrada' });
  });

  it('dos grupos creados en el mismo instante quedan en un orden estable', async () => {
    const creadoEn = '2027-01-05T15:00:00.000Z';
    await base.put('grupos', { id: 'b', nombre: 'Segundo', creadoEn });
    await base.put('grupos', { id: 'a', nombre: 'Primero', creadoEn });

    expect(await nombres()).toEqual(['Primero', 'Segundo']);
  });

  it('no quita un grupo con una sesión empezada (RN-11)', async () => {
    const creado = await crearGrupo(base, 'Lunes');
    if (!creado.ok) throw new Error(creado.error);
    await base.put(
      'sesion-en-curso',
      { grupoId: creado.valor.id, dia: '2027-01-05', dominio: 'baul', bloque: 0, empezadaEn: '2027-01-05T15:00:00.000Z' },
      'actual',
    );

    expect(await quitarGrupo(base, creado.valor.id, HOY)).toEqual({ ok: false, error: 'tiene-sesion-en-curso' });
    expect(await nombres()).toEqual(['Lunes']);
  });

  it('una sesión empezada otro día ya no impide quitar el grupo, y se borra con él', async () => {
    const creado = await crearGrupo(base, 'Lunes');
    if (!creado.ok) throw new Error(creado.error);
    await base.put(
      'sesion-en-curso',
      { grupoId: creado.valor.id, dia: '2027-01-04', dominio: 'baul', bloque: 0, empezadaEn: '2027-01-04T15:00:00.000Z' },
      'actual',
    );

    expect(await quitarGrupo(base, creado.valor.id, HOY)).toEqual({ ok: true, valor: null });
    expect(await base.count('sesion-en-curso')).toBe(0);
  });
});
