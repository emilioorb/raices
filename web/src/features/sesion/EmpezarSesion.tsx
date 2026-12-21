import { useNavigate } from '@tanstack/react-router';
import { useState } from 'react';

import { useEmpezarSesion } from './consultas';
import { mensajeDeErrorDeSesion } from './mensajes';

interface GrupoParaEmpezar {
  readonly id: string;
  readonly nombre: string;
}

/** RF-01 c1: elegir el grupo es la única acción antes de empezar. */
export function EmpezarSesion({ grupos }: { grupos: readonly GrupoParaEmpezar[] }) {
  const empezar = useEmpezarSesion();
  const navegar = useNavigate();
  const [error, setError] = useState<string | null>(null);

  async function empezarCon(grupoId: string) {
    const resultado = await empezar.mutateAsync(grupoId);
    if (resultado.ok) await navegar({ to: '/sesion' });
    else setError(mensajeDeErrorDeSesion(resultado.error));
  }

  return (
    <section className="tarjeta" aria-labelledby="titulo-sesion-de-hoy">
      <h2 id="titulo-sesion-de-hoy">Sesión de hoy</h2>
      <p className="texto-secundario">Elija el grupo que está frente a la pantalla.</p>
      <ul className="lista" aria-label="Grupos para empezar">
        {grupos.map((grupo) => (
          <li key={grupo.id} className="fila">
            <span className="fila__titulo">{grupo.nombre}</span>
            <div className="fila__acciones">
              <button
                type="button"
                className="boton boton--primario"
                aria-label={`Empezar sesión con ${grupo.nombre}`}
                disabled={empezar.isPending}
                onClick={() => void empezarCon(grupo.id)}
              >
                Empezar sesión
              </button>
            </div>
          </li>
        ))}
      </ul>
      {error !== null && (
        <p className="campo__error" role="alert">
          {error}
        </p>
      )}
    </section>
  );
}
