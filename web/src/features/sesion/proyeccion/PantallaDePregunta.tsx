import type { Foto, Pregunta } from '@/contenido';

import type { Peldano } from '../escalera';

function Imagen({ foto, className }: { foto: Foto; className: string }) {
  return <img className={className} src={foto.src} alt={foto.descripcion} style={{ objectPosition: foto.foco }} />;
}

function Encabezado({ pregunta }: { pregunta: Pregunta }) {
  return (
    <>
      <div className="proyeccion__tilde" aria-hidden="true" />
      <p className="pregunta__clave">{pregunta.clave}</p>
    </>
  );
}

/**
 * RF-02 c2 y RF-03 en la proyección (DESIGN.md, «Retícula» y «La escalera en pantalla»): los peldaños se suman,
 * la pregunta nunca se mueve y no se muestra en qué peldaño va el grupo ni si alguien acertó.
 */
export function PantallaDePregunta({ pregunta, peldano }: { pregunta: Pregunta; peldano: Peldano }) {
  if (peldano === 3) {
    return (
      <div className="pregunta pregunta--opciones">
        <div className="pregunta__franja">
          <Encabezado pregunta={pregunta} />
          <p className="pregunta__texto">{pregunta.texto}</p>
        </div>
        <ol className="pregunta__opciones">
          {pregunta.opciones.map((opcion, indice) => (
            <li key={opcion.nombre} className="pregunta__opcion">
              <div className="pregunta__marco">
                <Imagen foto={opcion.foto} className="pregunta__foto-opcion" />
                <span className="pregunta__numero" aria-hidden="true">
                  {indice + 1}
                </span>
              </div>
              <p className="pregunta__nombre">{opcion.nombre}</p>
            </li>
          ))}
        </ol>
      </div>
    );
  }

  if (peldano === 4) {
    const respuesta = pregunta.opciones[pregunta.respuesta];
    return (
      <div className="pregunta">
        <div className="pregunta__columna">
          <Encabezado pregunta={pregunta} />
          <p className="pregunta__texto">{respuesta.nombre}</p>
          <p className="pregunta__pista">{pregunta.despues}</p>
        </div>
        <Imagen foto={respuesta.foto} className="pregunta__foto" />
      </div>
    );
  }

  return (
    <div className="pregunta">
      <div className="pregunta__columna">
        <Encabezado pregunta={pregunta} />
        <p className="pregunta__texto">{pregunta.texto}</p>
        <p className="pregunta__pista" hidden={peldano === 1}>
          {pregunta.pista}
        </p>
      </div>
      <Imagen foto={pregunta.foto} className="pregunta__foto" />
    </div>
  );
}
