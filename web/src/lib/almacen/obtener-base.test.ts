import { deleteDB, openDB } from 'idb';
import { describe, expect, it, vi } from 'vitest';

import { alCerrarseLaBase, obtenerBase } from './base';
import { NOMBRE_DE_LA_BASE, VERSION_DE_LA_BASE } from './esquema';

describe('obtenerBase', () => {
  it('reutiliza la conexión, la suelta al cerrarse, avisa a quien se suscribe después y no guarda un rechazo', async () => {
    const primera = await obtenerBase();
    expect(await obtenerBase()).toBe(primera);

    const nueva = await openDB(NOMBRE_DE_LA_BASE, VERSION_DE_LA_BASE + 1);
    nueva.close();

    const tarde = vi.fn();
    const desuscribir = alCerrarseLaBase(tarde);
    expect(tarde).toHaveBeenCalledWith('version-nueva-en-otra-pestana');
    desuscribir();

    await expect(obtenerBase()).rejects.toThrow();

    await deleteDB(NOMBRE_DE_LA_BASE);
    const reabierta = await obtenerBase();
    expect(reabierta.version).toBe(VERSION_DE_LA_BASE);
    reabierta.close();
  });
});
