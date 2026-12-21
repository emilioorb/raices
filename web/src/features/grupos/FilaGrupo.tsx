import { useState } from 'react';

import { useQuitarGrupo, useRenombrarGrupo } from './consultas';
import { FormularioNombre } from './FormularioNombre';
import type { Grupo } from './grupo';
import { mensajeDeError } from './mensajes';

type Modo = 'viendo' | 'renombrando' | 'confirmando-quitar';

export function FilaGrupo({ grupo }: { grupo: Grupo }) {
  const renombrar = useRenombrarGrupo();
  const quitar = useQuitarGrupo();
  const [modo, setModo] = useState<Modo>('viendo');
  const [error, setError] = useState<string | null>(null);

  function volver() {
    setModo('viendo');
    setError(null);
  }

  async function guardarNombre(nombre: string) {
    const resultado = await renombrar.mutateAsync({ id: grupo.id, nombre });
    if (resultado.ok) volver();
    else setError(mensajeDeError(resultado.error));
    return resultado.ok;
  }

  async function confirmarQuitar() {
    const resultado = await quitar.mutateAsync(grupo.id);
    if (!resultado.ok) {
      setModo('viendo');
      setError(mensajeDeError(resultado.error));
    }
  }

  if (modo === 'renombrando') {
    return (
      <li className="fila">
        <FormularioNombre
          etiqueta={`Nuevo nombre para «${grupo.nombre}»`}
          accion="Guardar nombre"
          valorInicial={grupo.nombre}
          error={error}
          ocupado={renombrar.isPending}
          onGuardar={guardarNombre}
          onCancelar={volver}
        />
      </li>
    );
  }

  const puedeQuitarse = grupo.sesiones === 0;

  return (
    <li className="fila">
      <div className="fila__datos">
        <span className="fila__titulo">{grupo.nombre}</span>
        <span className="texto-secundario">
          {grupo.sesiones === 1 ? '1 sesión' : `${String(grupo.sesiones)} sesiones`}
        </span>
      </div>
      {modo === 'confirmando-quitar' ? (
        <div className="fila__acciones" role="group" aria-label={`Quitar «${grupo.nombre}»`}>
          <p>¿Quitar «{grupo.nombre}»? No se puede deshacer.</p>
          <button type="button" className="boton boton--peligro" onClick={() => void confirmarQuitar()} disabled={quitar.isPending}>
            Sí, quitar
          </button>
          <button type="button" className="boton boton--contorno" onClick={volver}>
            Cancelar
          </button>
        </div>
      ) : (
        <div className="fila__acciones">
          <button
            type="button"
            className="boton boton--contorno"
            onClick={() => {
              setError(null);
              setModo('renombrando');
            }}
          >
            Cambiar nombre
          </button>
          {puedeQuitarse ? (
            <button type="button" className="boton boton--contorno" onClick={() => { setModo('confirmando-quitar'); }}>
              Quitar grupo
            </button>
          ) : (
            <span className="texto-secundario">Tiene sesiones: no se puede quitar.</span>
          )}
        </div>
      )}
      {error !== null && modo === 'viendo' && (
        <p className="campo__error" role="alert">
          {error}
        </p>
      )}
    </li>
  );
}
