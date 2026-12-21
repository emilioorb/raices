import { type SubmitEvent, useId, useRef, useState } from 'react';

import { LARGO_MAXIMO_DEL_NOMBRE } from './grupo';

interface Props {
  readonly etiqueta: string;
  readonly accion: string;
  readonly valorInicial?: string;
  readonly error: string | null;
  readonly ocupado: boolean;
  readonly onGuardar: (nombre: string) => Promise<boolean>;
  readonly onCancelar?: () => void;
}

export function FormularioNombre({ etiqueta, accion, valorInicial = '', error, ocupado, onGuardar, onCancelar }: Props) {
  const idCampo = useId();
  const idError = useId();
  const idAyuda = useId();
  const campo = useRef<HTMLInputElement>(null);

  const [nombre, setNombre] = useState(valorInicial);

  async function guardar(evento: SubmitEvent<HTMLFormElement>) {
    evento.preventDefault();
    const guardado = await onGuardar(nombre);
    if (guardado) setNombre('');
    else campo.current?.focus();
  }

  return (
    <form className="formulario" onSubmit={(evento) => void guardar(evento)} noValidate>
      <div className="campo">
        <label htmlFor={idCampo}>{etiqueta}</label>
        <p id={idAyuda} className="texto-secundario">
          Ej.: Grupo de la mañana. No use nombres de personas.
        </p>
        <input
          ref={campo}
          id={idCampo}
          type="text"
          value={nombre}
          onChange={(evento) => {
            setNombre(evento.target.value);
          }}
          maxLength={LARGO_MAXIMO_DEL_NOMBRE + 10}
          autoComplete="off"
          enterKeyHint="done"
          aria-invalid={error !== null}
          aria-describedby={error === null ? idAyuda : `${idAyuda} ${idError}`}
        />
        {error !== null && (
          <p id={idError} className="campo__error">
            {error}
          </p>
        )}
      </div>
      <div className="formulario__acciones">
        <button type="submit" className="boton boton--primario" disabled={ocupado}>
          {accion}
        </button>
        {onCancelar !== undefined && (
          <button type="button" className="boton boton--contorno" onClick={onCancelar}>
            Cancelar
          </button>
        )}
      </div>
    </form>
  );
}
