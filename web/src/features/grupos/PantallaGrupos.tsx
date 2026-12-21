import { Link } from '@tanstack/react-router';
import { useState } from 'react';

import { useCrearGrupo, useGrupos } from './consultas';
import { FilaGrupo } from './FilaGrupo';
import { FormularioNombre } from './FormularioNombre';
import { mensajeDeError } from './mensajes';

import './grupos.css';

export function PantallaGrupos() {
  const grupos = useGrupos();
  const crear = useCrearGrupo();
  const [error, setError] = useState<string | null>(null);

  async function guardar(nombre: string) {
    const resultado = await crear.mutateAsync(nombre);
    setError(resultado.ok ? null : mensajeDeError(resultado.error));
    return resultado.ok;
  }

  return (
    <main className="pagina grupos">
      <nav className="pagina__migas">
        <Link to="/">Volver a Inicio</Link>
      </nav>
      <h1>Grupos</h1>

      <section className="tarjeta" aria-labelledby="titulo-nuevo-grupo">
        <h2 id="titulo-nuevo-grupo">Nuevo grupo</h2>
        <FormularioNombre
          etiqueta="Nombre del grupo"
          accion="Crear grupo"
          error={error}
          ocupado={crear.isPending}
          onGuardar={guardar}
        />
      </section>

      <div className="grupos__lista">
        {grupos.isPending && <p>Cargando los grupos…</p>}
        {grupos.isError && <p role="alert">No se pudieron abrir los datos de este dispositivo. Recargue la página.</p>}
        {grupos.data?.ok === false && <p role="alert">{mensajeDeError(grupos.data.error)}</p>}
        {grupos.data?.ok === true && (
          <ul className="lista" aria-label="Grupos del centro">
            {grupos.data.valor.map((grupo) => (
              <FilaGrupo key={grupo.id} grupo={grupo} />
            ))}
          </ul>
        )}
      </div>
    </main>
  );
}
