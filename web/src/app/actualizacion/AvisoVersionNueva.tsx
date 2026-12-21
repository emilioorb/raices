import { useEffect } from 'react';

import { useActualizacion } from './contexto';

export function AvisoVersionNueva() {
  const { hayVersionNueva, buscar, actualizar } = useActualizacion();

  useEffect(() => {
    buscar();
  }, [buscar]);

  if (!hayVersionNueva) return null;

  return (
    <section className="tarjeta" aria-labelledby="titulo-version-nueva">
      <h2 id="titulo-version-nueva">Hay una versión nueva</h2>
      <p className="texto-secundario">Se actualiza en un momento. Lo registrado se queda en este dispositivo.</p>
      <div>
        <button type="button" className="boton boton--primario" onClick={actualizar}>
          Actualizar
        </button>
      </div>
    </section>
  );
}
