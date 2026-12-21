import { describe, expect, it } from 'vitest';

import { TEMA_DE_PRUEBA } from '@/test/tema-de-prueba';

import { TEMAS } from './index';
import { revisarTema } from './revision';

describe('revisión del contenido antes de publicar', () => {
  it.each(TEMAS)('el tema «$nombre» pasa la revisión', (tema) => {
    expect(revisarTema(tema)).toEqual([]);
  });

  it('un tema completo pasa', () => {
    expect(revisarTema(TEMA_DE_PRUEBA)).toEqual([]);
  });

  it('RF-13, criterio 6: un recurso sin licencia o permiso anotado hace fallar la revisión y se nombra', () => {
    const [primera, segunda] = TEMA_DE_PRUEBA.preguntas;
    if (primera === undefined || segunda === undefined) throw new Error('tema de prueba incompleto');
    const sinLicencia = { ...primera, foto: { ...primera.foto, licencia: 'CC BY-NC 4.0' } };

    expect(revisarTema({ ...TEMA_DE_PRUEBA, preguntas: [sinLicencia, segunda] })).toEqual([
      'Tema de prueba, pregunta «primera», foto: licencia no admitida «CC BY-NC 4.0»',
    ]);
  });

  it('RF-06, criterio 4: una pantalla sin notas hace fallar la revisión y se nombra', () => {
    const [primera, segunda] = TEMA_DE_PRUEBA.preguntas;
    if (primera === undefined || segunda === undefined) throw new Error('tema de prueba incompleto');
    const sinNotas = { ...segunda, notas: { ...segunda.notas, siNadieResponde: ' ' } };

    expect(revisarTema({ ...TEMA_DE_PRUEBA, preguntas: [primera, sinNotas] })).toEqual([
      'Tema de prueba, pregunta «segunda»: faltan las notas «siNadieResponde»',
    ]);
  });

  it('RF-13, criterio 2: la primera pregunta de un tema es de vivencia u opinión (RN-04)', () => {
    const [primera, segunda] = TEMA_DE_PRUEBA.preguntas;
    if (primera === undefined || segunda === undefined) throw new Error('tema de prueba incompleto');

    expect(revisarTema({ ...TEMA_DE_PRUEBA, preguntas: [segunda, primera] })).toContain(
      'Tema de prueba: la primera pregunta tiene que ser de vivencia u opinión (RN-04)',
    );
  });

  it('una pregunta de más de 55 caracteres o 10 palabras no cabe en la proyección (DESIGN.md)', () => {
    const [primera] = TEMA_DE_PRUEBA.preguntas;
    if (primera === undefined) throw new Error('tema de prueba incompleto');
    const larga = { ...primera, texto: '¿Qué compraba usted en la pulpería de su barrio cuando era niña?' };

    expect(revisarTema({ ...TEMA_DE_PRUEBA, preguntas: [larga] })).toEqual([
      'Tema de prueba, pregunta «primera»: la pregunta pasa de 55 caracteres',
      'Tema de prueba, pregunta «primera»: la pregunta pasa de 10 palabras',
    ]);
  });
});
