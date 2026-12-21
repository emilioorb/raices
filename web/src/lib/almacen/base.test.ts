import { openDB } from 'idb';
import { describe, expect, it, vi } from 'vitest';

import { abrirBase, type MotivoDeCierre } from './base';
import { clasificarError } from './errores';
import { VERSION_DE_LA_BASE } from './esquema';

describe('migraciones de IndexedDB', () => {
  it('v0 → v2 crea los almacenes y el índice por grupo', async () => {
    const base = await abrirBase(`migracion-${crypto.randomUUID()}`);

    expect(base.version).toBe(VERSION_DE_LA_BASE);
    expect([...base.objectStoreNames].toSorted()).toEqual(['grupos', 'sesion-en-curso', 'sesiones']);
    expect([...base.transaction('sesiones').store.indexNames]).toEqual(['por-grupo']);
    base.close();
  });

  it('RF-12, criterio 3: v1 → v2 conserva los grupos y agrega la sesión en curso', async () => {
    const nombre = `v1-${crypto.randomUUID()}`;
    const v1 = await openDB(nombre, 1, {
      upgrade(base) {
        base.createObjectStore('grupos', { keyPath: 'id' });
        base.createObjectStore('sesiones', { keyPath: 'id' }).createIndex('por-grupo', 'grupoId');
      },
    });
    await v1.put('grupos', { id: 'g1', nombre: 'Lunes', creadoEn: '2027-01-05T15:00:00.000Z' });
    v1.close();

    const v2 = await abrirBase(nombre);
    expect(v2.version).toBe(2);
    expect(await v2.get('grupos', 'g1')).toMatchObject({ nombre: 'Lunes' });
    expect([...v2.transaction('sesiones').store.indexNames]).toEqual(['por-grupo']);
    expect(await v2.count('sesion-en-curso')).toBe(0);
    v2.close();
  });

  it('volver a abrir la misma versión conserva lo guardado', async () => {
    const nombre = `reapertura-${crypto.randomUUID()}`;
    const primera = await abrirBase(nombre);
    await primera.put('grupos', { id: 'g1', nombre: 'Martes', creadoEn: '2027-01-05T15:00:00.000Z' });
    primera.close();

    const segunda = await abrirBase(nombre);
    expect(await segunda.get('grupos', 'g1')).toEqual({ id: 'g1', nombre: 'Martes', creadoEn: '2027-01-05T15:00:00.000Z' });
    segunda.close();
  });

  it('una base de una versión futura no se abre y se clasifica como base cerrada', async () => {
    const nombre = `futura-${crypto.randomUUID()}`;
    const futura = await openDB(nombre, VERSION_DE_LA_BASE + 1);
    futura.close();

    const error: unknown = await abrirBase(nombre).then(
      () => null,
      (rechazo: unknown) => rechazo,
    );
    expect(clasificarError(error)).toBe('base-cerrada');
  });
});

describe('cierre de la base', () => {
  it('si otra pestaña abre una versión nueva, esta cierra su conexión y lo avisa', async () => {
    const nombre = `bloqueo-${crypto.randomUUID()}`;
    const alCerrarse = vi.fn<(motivo: MotivoDeCierre) => void>();
    const vieja = await abrirBase(nombre, { alCerrarse });

    const nueva = await openDB(nombre, VERSION_DE_LA_BASE + 1);

    expect(alCerrarse).toHaveBeenCalledWith('version-nueva-en-otra-pestana');
    expect(() => vieja.transaction('grupos')).toThrow();
    nueva.close();
  });
});
