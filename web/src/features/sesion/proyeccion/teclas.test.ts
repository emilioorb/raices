import { describe, expect, it } from 'vitest';

import { accionDeTecla } from './teclas';

function tecla(key: string, target: EventTarget | null = document.body, extra: Partial<{ altKey: boolean; ctrlKey: boolean; metaKey: boolean }> = {}) {
  return { key, target, altKey: false, ctrlKey: false, metaKey: false, ...extra };
}

describe('teclas de la proyección (DESIGN.md, «Teclado, control remoto y clicker»)', () => {
  it.each(['ArrowRight', 'PageDown', ' ', 'Enter'])('%s avanza', (key) => {
    expect(accionDeTecla(tecla(key))).toBe('siguiente');
  });

  it.each(['ArrowLeft', 'PageUp'])('%s retrocede', (key) => {
    expect(accionDeTecla(tecla(key))).toBe('anterior');
  });

  it.each(['b', 'B', '.', 'F5', 'n', 'Escape'])('%s no mueve la sesión', (key) => {
    expect(accionDeTecla(tecla(key))).toBeNull();
  });

  it('Espacio y Enter sobre un botón o un campo no avanzan', () => {
    expect(accionDeTecla(tecla(' ', document.createElement('button')))).toBeNull();
    expect(accionDeTecla(tecla('Enter', document.createElement('input')))).toBeNull();
    expect(accionDeTecla(tecla('ArrowRight', document.createElement('button')))).toBe('siguiente');
  });

  it('con Ctrl, Alt o Cmd la tecla es del navegador', () => {
    expect(accionDeTecla(tecla('ArrowLeft', document.body, { altKey: true }))).toBeNull();
    expect(accionDeTecla(tecla('PageDown', document.body, { ctrlKey: true }))).toBeNull();
  });
});
