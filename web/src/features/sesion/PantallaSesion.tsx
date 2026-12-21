import { Link } from '@tanstack/react-router';
import { useRef, useState } from 'react';

import { pedirPantallaCompleta } from '@/lib/pantalla-completa';

import { BLOQUES, bloqueEn, ULTIMO_BLOQUE } from './bloques';
import { useCambiarDeBloque, useDescartarSesion, useSesionEnCurso, useTerminarSesion } from './consultas';
import { dominioQueToca, NOMBRE_DEL_DOMINIO } from './dominios';
import { mensajeDeErrorDeSesion } from './mensajes';
import { Proyeccion } from './proyeccion/Proyeccion';
import { type AccionDeTecla, useTeclasDeProyeccion } from './proyeccion/teclas';
import type { SesionEnCurso } from './sesion';

type Confirmacion = 'terminar' | 'descartar' | null;
type Final = 'terminada' | 'descartada';

function ConducirSesion({ sesion, onFinal }: { sesion: SesionEnCurso; onFinal: (final: Final) => void }) {
  const cambiar = useCambiarDeBloque();
  const terminar = useTerminarSesion();
  const descartar = useDescartarSesion();
  const [confirmando, setConfirmando] = useState<Confirmacion>(null);
  const [error, setError] = useState<string | null>(null);
  const bloque = bloqueEn(sesion.bloque);
  const esElUltimo = sesion.bloque === ULTIMO_BLOQUE;
  const dominioActual = NOMBRE_DEL_DOMINIO[sesion.dominio];
  const dominioSiguiente = NOMBRE_DEL_DOMINIO[dominioQueToca(sesion.dominio)];

  const [proyectando, setProyectando] = useState(false);
  const [sinPantallaCompleta, setSinPantallaCompleta] = useState(false);

  /* Síncrono, no del render: un clicker que rebota manda dos teclas antes de que React vuelva a pintar. */
  const moviendo = useRef(false);

  async function mover(paso: -1 | 1) {
    const enElBorde = paso === -1 ? sesion.bloque === 0 : esElUltimo;
    if (enElBorde || moviendo.current) return;
    moviendo.current = true;
    try {
      const resultado = await cambiar.mutateAsync(paso);
      setError(resultado.ok ? null : mensajeDeErrorDeSesion(resultado.error));
    } finally {
      moviendo.current = false;
    }
  }

  useTeclasDeProyeccion(confirmando === null, (accion: AccionDeTecla) => {
    void mover(accion === 'siguiente' ? 1 : -1);
  });

  async function proyectar() {
    setSinPantallaCompleta(false);
    setProyectando(true);
    setSinPantallaCompleta(!(await pedirPantallaCompleta()));
  }

  async function confirmar() {
    const resultado = confirmando === 'descartar' ? await descartar.mutateAsync() : await terminar.mutateAsync();
    if (resultado.ok) onFinal(confirmando === 'descartar' ? 'descartada' : 'terminada');
    else setError(mensajeDeErrorDeSesion(resultado.error));
  }

  function cancelar() {
    setConfirmando(null);
  }

  return (
    <>
      <p className="texto-secundario">
        {sesion.grupoNombre}, {dominioActual}
      </p>
      <h1>{bloque.nombre}</h1>
      <p>
        Bloque {sesion.bloque + 1} de {BLOQUES.length}, {bloque.minutos} minutos.
      </p>

      {proyectando && (
        <Proyeccion
          bloque={bloque}
          sinPantallaCompleta={sinPantallaCompleta}
          onSinPantallaCompleta={() => {
            setSinPantallaCompleta(true);
          }}
          onCerrar={() => {
            setProyectando(false);
          }}
        />
      )}

      {confirmando === null ? (
        <>
          <div>
            <button type="button" className="boton boton--contorno" onClick={() => void proyectar()}>
              Proyectar
            </button>
          </div>
          <div className="formulario__acciones">
            <button
              type="button"
              className="boton boton--contorno"
              disabled={sesion.bloque === 0 || cambiar.isPending}
              onClick={() => void mover(-1)}
            >
              Anterior
            </button>
            {esElUltimo ? (
              <button
                type="button"
                className="boton boton--primario"
                onClick={() => {
                  setConfirmando('terminar');
                }}
              >
                Terminar sesión
              </button>
            ) : (
              <button
                type="button"
                className="boton boton--primario"
                disabled={cambiar.isPending}
                onClick={() => void mover(1)}
              >
                Siguiente
              </button>
            )}
          </div>
          <div className="fila__acciones">
            {!esElUltimo && (
              <button
                type="button"
                className="boton-enlace"
                onClick={() => {
                  setConfirmando('terminar');
                }}
              >
                Terminar sesión
              </button>
            )}
            <button
              type="button"
              className="boton-enlace"
              onClick={() => {
                setConfirmando('descartar');
              }}
            >
              Descartar sesión
            </button>
          </div>
        </>
      ) : (
        <div
          className="fila__acciones"
          role="group"
          aria-label={confirmando === 'terminar' ? 'Terminar la sesión' : 'Descartar la sesión'}
        >
          <p>
            {confirmando === 'terminar'
              ? `¿Terminar la sesión? Queda guardada y la próxima de ${sesion.grupoNombre} será de ${dominioSiguiente}.`
              : `¿Descartar la sesión? No queda guardada y la próxima de ${sesion.grupoNombre} seguirá siendo de ${dominioActual}.`}
          </p>
          <button
            type="button"
            className={confirmando === 'terminar' ? 'boton boton--primario' : 'boton boton--peligro'}
            disabled={terminar.isPending || descartar.isPending}
            onClick={() => void confirmar()}
          >
            {confirmando === 'terminar' ? 'Sí, terminar' : 'Sí, descartar'}
          </button>
          <button type="button" className="boton boton--contorno" onClick={cancelar}>
            Cancelar
          </button>
        </div>
      )}

      {error !== null && (
        <p className="campo__error" role="alert">
          {error}
        </p>
      )}
    </>
  );
}

const TITULO_DEL_FINAL: Record<Final, string> = {
  terminada: 'Sesión terminada',
  descartada: 'Sesión descartada',
};

const TEXTO_DEL_FINAL: Record<Final, string> = {
  terminada: 'La sesión quedó guardada en este dispositivo.',
  descartada: 'La sesión no quedó guardada.',
};

export function PantallaSesion() {
  const sesion = useSesionEnCurso();
  const [final, setFinal] = useState<Final | null>(null);

  function contenido() {
    if (final !== null) {
      return (
        <section className="tarjeta" aria-labelledby="titulo-final">
          <h1 id="titulo-final">{TITULO_DEL_FINAL[final]}</h1>
          <p>{TEXTO_DEL_FINAL[final]}</p>
        </section>
      );
    }
    if (sesion.isPending) return <h1>Cargando la sesión…</h1>;
    if (sesion.isError) {
      return (
        <>
          <h1>No se pudo abrir la sesión</h1>
          <p role="alert">No se pudieron abrir los datos de este dispositivo. Recargue la página.</p>
        </>
      );
    }
    if (!sesion.data.ok) {
      return (
        <>
          <h1>No se pudo abrir la sesión</h1>
          <p role="alert">{mensajeDeErrorDeSesion(sesion.data.error)}</p>
        </>
      );
    }
    if (sesion.data.valor === null) {
      return (
        <>
          <h1>No hay una sesión empezada</h1>
          <p>Empiece una desde Inicio eligiendo el grupo.</p>
        </>
      );
    }
    return <ConducirSesion sesion={sesion.data.valor} onFinal={setFinal} />;
  }

  return (
    <main className="pagina">
      <nav className="pagina__migas">
        <Link to="/">Volver a Inicio</Link>
      </nav>
      {contenido()}
    </main>
  );
}
