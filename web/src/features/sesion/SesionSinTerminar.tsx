import { Link } from '@tanstack/react-router';
import { useState } from 'react';

import { bloqueEn } from './bloques';
import { useDescartarSesion } from './consultas';
import { NOMBRE_DEL_DOMINIO } from './dominios';
import { mensajeDeErrorDeSesion } from './mensajes';
import type { SesionEnCurso } from './sesion';

/** RF-01 c4: al volver el mismo día, se ofrece seguir donde quedó. */
export function SesionSinTerminar({ sesion }: { sesion: SesionEnCurso }) {
  const descartar = useDescartarSesion();
  const [confirmando, setConfirmando] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function confirmarDescarte() {
    const resultado = await descartar.mutateAsync();
    if (!resultado.ok) setError(mensajeDeErrorDeSesion(resultado.error));
  }

  return (
    <section className="tarjeta" aria-labelledby="titulo-sesion-sin-terminar">
      <h2 id="titulo-sesion-sin-terminar">Hay una sesión sin terminar</h2>
      <p>
        {sesion.grupoNombre}, {NOMBRE_DEL_DOMINIO[sesion.dominio]}. Quedó en {bloqueEn(sesion.bloque).nombre}.
      </p>
      <div className="fila__acciones">
        <Link to="/sesion" className="boton boton--primario">
          Seguir sesión
        </Link>
        {confirmando ? (
          <div className="fila__acciones" role="group" aria-label="Descartar la sesión sin terminar">
            <p>¿Descartarla? No queda guardada: la próxima sesión de {sesion.grupoNombre} seguirá siendo de {NOMBRE_DEL_DOMINIO[sesion.dominio]}.</p>
            <button
              type="button"
              className="boton boton--peligro"
              disabled={descartar.isPending}
              onClick={() => void confirmarDescarte()}
            >
              Sí, descartar
            </button>
            <button
              type="button"
              className="boton boton--contorno"
              onClick={() => {
                setConfirmando(false);
              }}
            >
              Cancelar
            </button>
          </div>
        ) : (
          <button
            type="button"
            className="boton boton--contorno"
            onClick={() => {
              setConfirmando(true);
            }}
          >
            Descartar sesión
          </button>
        )}
      </div>
      {error !== null && (
        <p className="campo__error" role="alert">
          {error}
        </p>
      )}
    </section>
  );
}
