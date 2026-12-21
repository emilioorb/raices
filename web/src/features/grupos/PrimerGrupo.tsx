import { useState } from 'react';

import { useCrearGrupo } from './consultas';
import { FormularioNombre } from './FormularioNombre';
import { mensajeDeError } from './mensajes';

export function PrimerGrupo() {
  const crear = useCrearGrupo();
  const [error, setError] = useState<string | null>(null);

  async function guardar(nombre: string) {
    const resultado = await crear.mutateAsync(nombre);
    setError(resultado.ok ? null : mensajeDeError(resultado.error));
    return resultado.ok;
  }

  return (
    <section className="tarjeta" aria-labelledby="titulo-primer-grupo">
      <h2 id="titulo-primer-grupo">Cree el primer grupo</h2>
      <p className="texto-secundario">
        Cada sesión es de un grupo. Póngale el nombre con que lo conoce el centro; después puede crear otros.
      </p>
      <FormularioNombre
        etiqueta="Nombre del grupo"
        accion="Crear grupo"
        error={error}
        ocupado={crear.isPending}
        onGuardar={guardar}
      />
    </section>
  );
}
