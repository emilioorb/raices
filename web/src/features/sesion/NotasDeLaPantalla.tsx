import type { Foto, Pregunta } from '@/contenido';

function Credito({ foto }: { foto: Foto }) {
  return (
    <li>
      {foto.descripcion}. {foto.autor}, {foto.licencia},{' '}
      <a href={foto.enlace} target="_blank" rel="noreferrer">
        origen
      </a>
      .
    </li>
  );
}

/** RF-06 c1: las notas de la pantalla, en tres partes, y el origen de cada foto (RN-09). Solo las ve quien conduce. */
export function NotasDeLaPantalla({ pregunta }: { pregunta: Pregunta | undefined }) {
  return (
    <aside className="conducir__notas notas" aria-labelledby="titulo-notas">
      <h2 id="titulo-notas">Notas</h2>
      {pregunta === undefined ? (
        <p className="texto-secundario">Las notas de este bloque llegan con su contenido.</p>
      ) : (
        <>
          <p className="pregunta-en-mano">{pregunta.texto}</p>
          <h3>Qué decir</h3>
          <p className="notas__literal">{pregunta.notas.queDecir}</p>
          <h3>Qué preguntar primero</h3>
          <p>{pregunta.notas.quePreguntarPrimero}</p>
          <h3>Si nadie responde</h3>
          <p>{pregunta.notas.siNadieResponde}</p>
          <details>
            <summary>Fotos y licencias</summary>
            <ul className="texto-secundario">
              <Credito foto={pregunta.foto} />
              {pregunta.opciones.map((opcion) => (
                <Credito key={opcion.nombre} foto={opcion.foto} />
              ))}
            </ul>
          </details>
        </>
      )}
    </aside>
  );
}
