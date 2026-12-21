import type { Bloque } from '../bloques';

/** Un bloque sin contenido todavía: su nombre con la tilde (DESIGN.md, «Idea madre»). */
export function PantallaDeBloque({ bloque }: { bloque: Bloque }) {
  return (
    <div className="proyeccion__segura">
      <div className="proyeccion__tilde" aria-hidden="true" />
      <p className="proyeccion__titulo">{bloque.nombre}</p>
    </div>
  );
}
