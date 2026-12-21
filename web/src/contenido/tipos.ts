/* Contenido de fábrica (RF-13): dato versionado con la app, no registro del centro. */

/** RN-09: cada foto y cada sonido lleva su origen y su licencia o permiso. */
export interface Licencia {
  readonly autor: string;
  readonly licencia: string;
  readonly enlace: string;
}

export interface Foto extends Licencia {
  readonly src: string;
  /** Lo que muestra, para lectores de pantalla y para las notas. */
  readonly descripcion: string;
  /** Punto focal del recorte (DESIGN.md, «Retícula»), como `object-position`. */
  readonly foco?: string;
}

/** RF-06: siempre tres partes, en este orden. */
export interface Notas {
  readonly queDecir: string;
  readonly quePreguntarPrimero: string;
  readonly siNadieResponde: string;
}

export interface Opcion {
  readonly nombre: string;
  readonly foto: Foto;
}

/** RN-04: la primera de cada tema es de vivencia u opinión; las de dato van después y se dirigen al grupo. */
export type TipoDePregunta = 'vivencia' | 'opinion' | 'dato';

/** RF-03: una pregunta con los cuatro peldaños de la escalera. */
export interface Pregunta {
  readonly id: string;
  readonly tipo: TipoDePregunta;
  readonly clave: string;
  readonly texto: string;
  readonly foto: Foto;
  readonly pista: string;
  readonly opciones: readonly [Opcion, Opcion];
  readonly respuesta: 0 | 1;
  /** La pregunta de vivencia que acompaña a la respuesta (DESIGN.md, «Peldaño 4»). */
  readonly despues: string;
  readonly notas: Notas;
}

export interface RecuerdoSensible {
  readonly recuerdo: string;
  readonly salida: string;
}

export interface Tema {
  readonly id: string;
  readonly dominio: 'baul';
  readonly nombre: string;
  readonly decada: string;
  readonly foto: Foto;
  readonly recuerdosSensibles: readonly RecuerdoSensible[];
  readonly preguntas: readonly Pregunta[];
}
