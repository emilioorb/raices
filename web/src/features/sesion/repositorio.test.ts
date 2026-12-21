import { openDB } from 'idb';
import { beforeEach, describe, expect, it } from 'vitest';

import type { BaseRaices } from '@/lib/almacen/base';
import { abrirBaseDePrueba } from '@/test/base-de-prueba';

import type { Paso } from './recorrido';
import { descartarSesion, empezarSesion, moverSesion, obtenerSesionEnCurso, terminarSesion } from './repositorio';

/* 9:30 a. m. y 2:00 p. m. del 5 de enero de 2027 en Costa Rica (UTC−6). */
const MANANA = new Date('2027-01-05T15:30:00.000Z');
const TARDE = new Date('2027-01-05T20:00:00.000Z');
const OTRO_DIA = new Date('2027-01-06T15:30:00.000Z');

const SIN_PREGUNTAS = () => () => 0;
const SIGUIENTE: Paso = { tipo: 'siguiente' };

function cambiarDeBloque(base: BaseRaices) {
  return moverSesion(base, SIGUIENTE, SIN_PREGUNTAS);
}

let base: BaseRaices;

beforeEach(async () => {
  base = await abrirBaseDePrueba();
  return () => {
    base.close();
  };
});

async function grupo(nombre: string) {
  const id = crypto.randomUUID();
  await base.put('grupos', { id, nombre, creadoEn: MANANA.toISOString() });
  return id;
}

async function hacerSesion(grupoId: string, cuando: Date) {
  const empezada = await empezarSesion(base, grupoId, cuando);
  if (!empezada.ok) throw new Error(empezada.error);
  await terminarSesion(base, cuando);
  return empezada.valor.dominio;
}

describe('sesión de hoy', () => {
  it('RF-01, criterio 1: elegir el grupo arma la sesión en el primer bloque', async () => {
    const lunes = await grupo('Lunes');

    const sesion = await empezarSesion(base, lunes, MANANA);

    expect(sesion).toEqual({
      ok: true,
      valor: { grupoId: lunes, grupoNombre: 'Lunes', dia: '2027-01-05', dominio: 'baul', bloque: 0, pregunta: 0, peldano: 1 },
    });
  });

  it('RF-01, criterio 3: la primera sesión de un grupo es de Baúl', async () => {
    expect(await hacerSesion(await grupo('Lunes'), MANANA)).toBe('baul');
  });

  it('RF-01, criterio 2: después de una sesión de Baúl, la siguiente es de Palabras', async () => {
    const lunes = await grupo('Lunes');
    await hacerSesion(lunes, MANANA);

    expect(await hacerSesion(lunes, OTRO_DIA)).toBe('palabras');
  });

  it('RF-01, criterio 5: dos grupos el mismo día llevan cada uno su rotación (RN-11)', async () => {
    const lunes = await grupo('Lunes');
    const martes = await grupo('Martes');
    await hacerSesion(lunes, new Date('2027-01-04T15:30:00.000Z'));
    await hacerSesion(lunes, new Date('2027-01-04T20:00:00.000Z'));

    expect(await hacerSesion(lunes, MANANA)).toBe('numeros');
    expect(await hacerSesion(martes, TARDE)).toBe('baul');
  });

  it('una sesión que no se termina no cuenta para la rotación', async () => {
    const lunes = await grupo('Lunes');
    await empezarSesion(base, lunes, MANANA);
    await descartarSesion(base);

    expect(await hacerSesion(lunes, TARDE)).toBe('baul');
  });

  it('RF-01, criterio 4: el mismo día se ofrece seguir en el bloque donde quedó', async () => {
    const lunes = await grupo('Lunes');
    await empezarSesion(base, lunes, MANANA);
    await cambiarDeBloque(base);
    await cambiarDeBloque(base);

    const enCurso = await obtenerSesionEnCurso(base, TARDE);
    expect(enCurso.ok && enCurso.valor?.bloque).toBe(2);
  });

  it('RF-01, criterio 4: otro día la sesión sin terminar ya no se ofrece', async () => {
    await empezarSesion(base, await grupo('Lunes'), MANANA);

    expect(await obtenerSesionEnCurso(base, OTRO_DIA)).toEqual({ ok: true, valor: null });
  });

  it('leer la sesión en curso no borra nada; la de otro día la reemplaza la siguiente', async () => {
    const lunes = await grupo('Lunes');
    await empezarSesion(base, lunes, MANANA);

    await obtenerSesionEnCurso(base, OTRO_DIA);
    expect(await base.count('sesion-en-curso')).toBe(1);

    const nueva = await empezarSesion(base, lunes, OTRO_DIA);
    expect(nueva.ok && nueva.valor.dia).toBe('2027-01-06');
  });

  it('no empieza otra sesión encima de una vigente', async () => {
    const lunes = await grupo('Lunes');
    const martes = await grupo('Martes');
    await empezarSesion(base, lunes, MANANA);
    await cambiarDeBloque(base);

    expect(await empezarSesion(base, martes, TARDE)).toEqual({ ok: false, error: 'ya-hay-sesion-en-curso' });
    const enCurso = await obtenerSesionEnCurso(base, TARDE);
    expect(enCurso.ok && enCurso.valor).toMatchObject({ grupoId: lunes, bloque: 1 });
  });

  it('no guarda una sesión terminada de un grupo que ya no existe (RN-11)', async () => {
    const lunes = await grupo('Lunes');
    await empezarSesion(base, lunes, MANANA);
    await base.delete('grupos', lunes);

    expect(await terminarSesion(base, TARDE)).toEqual({ ok: false, error: 'grupo-no-existe' });
    expect(await base.count('sesiones')).toBe(0);
    expect(await base.count('sesion-en-curso')).toBe(0);
  });

  it('terminar guarda la sesión con su día y dominio, y deja de estar en curso', async () => {
    const lunes = await grupo('Lunes');
    await empezarSesion(base, lunes, MANANA);

    expect(await terminarSesion(base, TARDE)).toEqual({ ok: true, valor: null });
    expect(await base.getAll('sesiones')).toEqual([
      expect.objectContaining({ grupoId: lunes, dia: '2027-01-05', dominio: 'baul', terminadaEn: TARDE.toISOString() }),
    ]);
    expect(await obtenerSesionEnCurso(base, TARDE)).toEqual({ ok: true, valor: null });
  });

  it('no empieza una sesión de un grupo que no existe', async () => {
    expect(await empezarSesion(base, 'nadie', MANANA)).toEqual({ ok: false, error: 'grupo-no-existe' });
  });

  it.each([
    ['un dominio que no existe', { dominio: 'futbol', terminadaEn: '2027-01-04T16:00:00.000Z' }],
    ['una hora de término sin formato', { dominio: 'baul', terminadaEn: 'x' }],
  ])('una sesión guardada con %s no se usa para decidir el dominio', async (_caso, datos) => {
    const lunes = await grupo('Lunes');
    await base.put('sesiones', { id: 's1', grupoId: lunes, dia: '2027-01-04', ...datos });

    expect(await empezarSesion(base, lunes, MANANA)).toEqual({ ok: false, error: 'datos-danados' });
  });

  it('un grupo guardado dañado no arma ni ofrece una sesión', async () => {
    await base.put('grupos', { id: 'roto', nombre: 'Lunes', creadoEn: MANANA.toISOString() });
    const sinTipos = await openDB(base.name);
    await sinTipos.put('grupos', { id: 'roto', nombre: { texto: 'x' }, creadoEn: 'x' });
    sinTipos.close();

    expect(await empezarSesion(base, 'roto', MANANA)).toEqual({ ok: false, error: 'grupo-no-existe' });
  });

  it('una sesión guardada antes de RF-03, sin pregunta ni peldaño, se sigue en la pregunta 0 y el peldaño 1', async () => {
    const lunes = await grupo('Lunes');
    await base.put(
      'sesion-en-curso',
      { grupoId: lunes, dia: '2027-01-05', dominio: 'baul', bloque: 2, empezadaEn: MANANA.toISOString() },
      'actual',
    );

    const enCurso = await obtenerSesionEnCurso(base, TARDE);
    expect(enCurso.ok && enCurso.valor).toMatchObject({ bloque: 2, pregunta: 0, peldano: 1 });
  });

  it('una pregunta o un peldaño dañados no pierden la sesión: se sigue en la pregunta 0 y el peldaño 1', async () => {
    const lunes = await grupo('Lunes');
    const sinTipos = await openDB(base.name);
    for (const [pregunta, peldano] of [[-1, 7], [1e308, 0], ['2', null]]) {
      await sinTipos.put(
        'sesion-en-curso',
        { grupoId: lunes, dia: '2027-01-05', dominio: 'baul', bloque: 2, empezadaEn: MANANA.toISOString(), pregunta, peldano },
        'actual',
      );

      const enCurso = await obtenerSesionEnCurso(base, TARDE);
      expect(enCurso.ok && enCurso.valor).toMatchObject({ grupoId: lunes, bloque: 2, pregunta: 0, peldano: 1 });
    }
    sinTipos.close();
  });

  it('guarda la pregunta y el peldaño, y se retoman al volver (RF-01 c4 con RF-03)', async () => {
    const lunes = await grupo('Lunes');
    await empezarSesion(base, lunes, MANANA);
    const dosPreguntasEnLaActividad = () => (bloque: number) => (bloque === 2 ? 2 : 0);
    for (const paso of [SIGUIENTE, SIGUIENTE, SIGUIENTE]) await moverSesion(base, paso, dosPreguntasEnLaActividad);
    await moverSesion(base, { tipo: 'apoyo', apoyo: 'pista' }, dosPreguntasEnLaActividad);

    const enCurso = await obtenerSesionEnCurso(base, TARDE);
    expect(enCurso.ok && enCurso.valor).toMatchObject({ bloque: 2, pregunta: 0, peldano: 2 });
  });
});
