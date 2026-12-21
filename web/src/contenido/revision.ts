import type { Foto, Notas, Pregunta, Tema } from './tipos';

/* RN-09 y RF-13 c6: solo licencias que dejan redistribuir y recortar, o un permiso escrito anotado como tal. */
const LICENCIAS_ADMITIDAS = /^(Dominio público|CC0 1\.0|CC BY(-SA)? [1-4]\.0|Permiso escrito: .+)$/;
const MAXIMO_DE_CARACTERES = 55;
const PARTES_DE_LAS_NOTAS: readonly (keyof Notas)[] = ['queDecir', 'quePreguntarPrimero', 'siNadieResponde'];
const MAXIMO_DE_PALABRAS = 10;

function vacio(texto: string): boolean {
  return texto.trim() === '';
}

function revisarFoto(foto: Foto, donde: string): string[] {
  const problemas: string[] = [];
  if (vacio(foto.autor)) problemas.push(`${donde}: falta el autor de la foto`);
  if (!LICENCIAS_ADMITIDAS.test(foto.licencia)) problemas.push(`${donde}: licencia no admitida «${foto.licencia}»`);
  if (!foto.enlace.startsWith('https://')) problemas.push(`${donde}: falta el enlace de origen`);
  if (vacio(foto.descripcion)) problemas.push(`${donde}: falta la descripción de la foto`);
  return problemas;
}

function revisarNotas(notas: Notas, donde: string): string[] {
  const faltan = PARTES_DE_LAS_NOTAS.filter((parte) => vacio(notas[parte]));
  return faltan.map((parte) => `${donde}: faltan las notas «${parte}»`);
}

function revisarTexto(pregunta: Pregunta, donde: string): string[] {
  const problemas: string[] = [];
  if (pregunta.texto.length > MAXIMO_DE_CARACTERES) problemas.push(`${donde}: la pregunta pasa de ${String(MAXIMO_DE_CARACTERES)} caracteres`);
  if (pregunta.texto.split(/\s+/).length > MAXIMO_DE_PALABRAS) problemas.push(`${donde}: la pregunta pasa de ${String(MAXIMO_DE_PALABRAS)} palabras`);
  if (pregunta.opciones[0].nombre === pregunta.opciones[1].nombre) problemas.push(`${donde}: las dos opciones se llaman igual`);
  return problemas;
}

/** La revisión del contenido antes de publicar: devuelve cada problema nombrando el tema, la pregunta o la foto. */
export function revisarTema(tema: Tema): string[] {
  const problemas = revisarFoto(tema.foto, `${tema.nombre}, foto del tema`);
  if (tema.preguntas.length === 0) problemas.push(`${tema.nombre}: no tiene preguntas`);
  if (tema.preguntas[0]?.tipo === 'dato') problemas.push(`${tema.nombre}: la primera pregunta tiene que ser de vivencia u opinión (RN-04)`);
  for (const pregunta of tema.preguntas) {
    const donde = `${tema.nombre}, pregunta «${pregunta.id}»`;
    problemas.push(
      ...revisarTexto(pregunta, donde),
      ...revisarNotas(pregunta.notas, donde),
      ...revisarFoto(pregunta.foto, `${donde}, foto`),
      ...pregunta.opciones.flatMap((opcion, i) => revisarFoto(opcion.foto, `${donde}, opción ${String(i + 1)}`)),
    );
  }
  for (const sensible of tema.recuerdosSensibles) {
    if (vacio(sensible.salida)) problemas.push(`${tema.nombre}: el recuerdo sensible «${sensible.recuerdo}» no tiene salida`);
  }
  return problemas;
}
