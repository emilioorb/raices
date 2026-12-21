import { describe, expect, it } from 'vitest';

import { apoyosDisponibles, darApoyo } from './escalera';
import { ajustar, avanzar, INICIO, type Paso, type Posicion, type PreguntasPorBloque } from './recorrido';

const ACTIVIDAD_CENTRAL = 2;
const TRES_PREGUNTAS: PreguntasPorBloque = (bloque) => (bloque === ACTIVIDAD_CENTRAL ? 3 : 0);
const SIGUIENTE: Paso = { tipo: 'siguiente' };
const ANTERIOR: Paso = { tipo: 'anterior' };

function en(bloque: number, pregunta: number, peldano: Posicion['peldano'] = 1): Posicion {
  return { bloque, pregunta, peldano };
}

function aplicar(desde: Posicion, ...pasos: Paso[]): Posicion {
  return pasos.reduce((posicion, paso) => avanzar(posicion, paso, TRES_PREGUNTAS), desde);
}

describe('escalera de apoyos (RF-03, RN-03)', () => {
  it('RF-03, criterio 1: una pregunta nueva aparece en el peldaño 1', () => {
    expect(aplicar(en(1, 0), SIGUIENTE)).toEqual(en(ACTIVIDAD_CENTRAL, 0, 1));
    expect(aplicar(en(ACTIVIDAD_CENTRAL, 0, 4), SIGUIENTE)).toEqual(en(ACTIVIDAD_CENTRAL, 1, 1));
  });

  it('RF-03, criterio 2: en el peldaño 1, la pista lleva al peldaño 2', () => {
    expect(aplicar(en(ACTIVIDAD_CENTRAL, 0), { tipo: 'apoyo', apoyo: 'pista' })).toEqual(en(ACTIVIDAD_CENTRAL, 0, 2));
  });

  it('RF-03, criterio 3: las opciones se piden desde el peldaño 2, no antes', () => {
    expect(darApoyo(2, 'opciones')).toBe(3);
    expect(darApoyo(1, 'opciones')).toBe(1);
  });

  it('RF-03, criterio 4: la respuesta se puede pedir desde cualquier peldaño', () => {
    expect([darApoyo(1, 'respuesta'), darApoyo(2, 'respuesta'), darApoyo(3, 'respuesta')]).toEqual([4, 4, 4]);
  });

  it('RF-03, criterio 5: con la respuesta a la vista no hay más apoyos; quedan avanzar, repetir y retroceder', () => {
    expect(apoyosDisponibles(4)).toEqual([]);
    expect(darApoyo(4, 'pista')).toBe(4);
    expect(aplicar(en(ACTIVIDAD_CENTRAL, 1, 4), { tipo: 'repetir' })).toEqual(en(ACTIVIDAD_CENTRAL, 1, 1));
    expect(aplicar(en(ACTIVIDAD_CENTRAL, 1, 4), ANTERIOR)).toEqual(en(ACTIVIDAD_CENTRAL, 0, 1));
  });

  it('RF-03, criterio 6: saltar pasa a la siguiente pregunta sin mostrar la respuesta', () => {
    expect(aplicar(en(ACTIVIDAD_CENTRAL, 0, 2), { tipo: 'saltar' })).toEqual(en(ACTIVIDAD_CENTRAL, 1, 1));
    expect(aplicar(en(ACTIVIDAD_CENTRAL, 2, 1), { tipo: 'saltar' })).toEqual(en(3, 0, 1));
  });

  it('RN-03: nunca se baja de peldaño salvo con «Repetir», que vuelve a hacer la pregunta', () => {
    expect(darApoyo(3, 'pista')).toBe(3);
    expect(darApoyo(2, 'pista')).toBe(2);
  });

  it('«Siguiente» sube la escalera peldaño a peldaño y después pasa de pregunta', () => {
    const recorrido = [SIGUIENTE, SIGUIENTE, SIGUIENTE, SIGUIENTE];
    expect(aplicar(en(ACTIVIDAD_CENTRAL, 0), ...recorrido)).toEqual(en(ACTIVIDAD_CENTRAL, 1, 1));
  });
});

describe('recorrido de la sesión (RF-02)', () => {
  it('RF-02, criterio 4: en la primera pantalla, retroceder no hace nada', () => {
    expect(aplicar(INICIO, ANTERIOR)).toEqual(INICIO);
  });

  it('al volver a la Actividad central desde el Cierre se llega a su última pregunta', () => {
    expect(aplicar(en(3, 0), ANTERIOR)).toEqual(en(ACTIVIDAD_CENTRAL, 2, 1));
  });

  it('un bloque sin preguntas es una sola pantalla y no ofrece apoyos', () => {
    expect(aplicar(en(0, 0), { tipo: 'apoyo', apoyo: 'respuesta' })).toEqual(en(0, 0));
    expect(aplicar(en(0, 0), SIGUIENTE)).toEqual(en(1, 0));
  });

  it('en la última pantalla, «Siguiente» no sale de la sesión: eso es «Terminar sesión»', () => {
    expect(aplicar(en(3, 0), SIGUIENTE)).toEqual(en(3, 0));
  });

  it('una sesión guardada en una pregunta que el contenido ya no tiene sigue en la última del bloque', () => {
    const fueraDeRango: Posicion = en(ACTIVIDAD_CENTRAL, 9, 3);
    expect(ajustar(fueraDeRango, TRES_PREGUNTAS)).toEqual(en(ACTIVIDAD_CENTRAL, 2));
    expect(avanzar(fueraDeRango, { tipo: 'anterior' }, TRES_PREGUNTAS)).toEqual(en(ACTIVIDAD_CENTRAL, 1));
    expect(ajustar({ bloque: 0, pregunta: 5, peldano: 2 }, TRES_PREGUNTAS)).toEqual(INICIO);
  });
});
