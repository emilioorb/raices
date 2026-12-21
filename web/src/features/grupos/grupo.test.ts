import { describe, expect, it } from 'vitest';

import { LARGO_MAXIMO_DEL_NOMBRE, validarNombre } from './grupo';

describe('validarNombre (RF-01, criterio 6)', () => {
  it('quita espacios de sobra', () => {
    expect(validarNombre('  Grupo   de  los  martes ', [])).toEqual({ ok: true, valor: 'Grupo de los martes' });
  });

  it('rechaza un nombre vacío o solo de espacios', () => {
    expect(validarNombre('   ', [])).toEqual({ ok: false, error: 'vacio' });
  });

  it('rechaza un nombre demasiado largo', () => {
    expect(validarNombre('a'.repeat(LARGO_MAXIMO_DEL_NOMBRE + 1), [])).toEqual({ ok: false, error: 'muy-largo' });
  });

  it('rechaza un nombre repetido sin importar mayúsculas', () => {
    expect(validarNombre('martes', ['Martes'])).toEqual({ ok: false, error: 'repetido' });
  });

  it('distingue nombres que solo cambian por una tilde', () => {
    expect(validarNombre('Rio', ['Río']).ok).toBe(true);
  });

  it('quita caracteres invisibles para que dos nombres iguales a la vista no convivan', () => {
    expect(validarNombre('Lu\u200Bnes\u202E', [])).toEqual({ ok: true, valor: 'Lunes' });
    expect(validarNombre('Lu\u200Bnes', ['Lunes'])).toEqual({ ok: false, error: 'repetido' });
  });
});
