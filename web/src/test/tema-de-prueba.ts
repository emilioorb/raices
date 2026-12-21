import type { Foto, Pregunta, Tema } from '@/contenido';

/* Tema inventado para las pruebas. No se publica: no está en TEMAS. */
function foto(descripcion: string): Foto {
  return { src: '/icons/favicon-32.svg', descripcion, autor: 'Prueba', licencia: 'CC0 1.0', enlace: 'https://example.org/prueba' };
}

function pregunta(id: string, texto: string, tipo: Pregunta['tipo']): Pregunta {
  return {
    id,
    tipo,
    clave: 'Mostrador',
    texto,
    foto: foto(`Foto de ${id}`),
    pista: 'Piense en lo que había sobre el mostrador.',
    opciones: [
      { nombre: 'Romana', foto: foto('Una romana') },
      { nombre: 'Carrito', foto: foto('Un carrito de supermercado') },
    ],
    respuesta: 0,
    despues: '¿Quién pesaba en su pulpería?',
    notas: {
      queDecir: 'Lea la pregunta en voz alta.',
      quePreguntarPrimero: 'Invite primero a quien está más cerca de la pantalla.',
      siNadieResponde: 'Cuente usted lo que compraba de niña.',
    },
  };
}

export const TEMA_DE_PRUEBA: Tema = {
  id: 'prueba',
  dominio: 'baul',
  nombre: 'Tema de prueba',
  decada: '1960',
  foto: foto('Foto del tema'),
  recuerdosSensibles: [],
  preguntas: [
    pregunta('primera', '¿Qué compraba usted en la pulpería?', 'vivencia'),
    pregunta('segunda', '¿Con qué se pesaba el arroz?', 'dato'),
  ],
};
