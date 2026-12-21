import { Link } from '@tanstack/react-router';
import { type RefObject, useEffect, useRef, useState } from 'react';

import { pedirPantallaCompleta } from '@/lib/pantalla-completa';

import { BLOQUES, bloqueEn } from './bloques';
import { BLOQUE_DE_LA_ACTIVIDAD, preguntaEn, preguntasDe, temaDeLaSesion } from './contenido-de-la-sesion';
import { ControlesDeLaEscalera } from './ControlesDeLaEscalera';
import { useMoverSesion, useDescartarSesion, useSesionEnCurso, useTerminarSesion } from './consultas';
import { dominioQueToca, NOMBRE_DEL_DOMINIO } from './dominios';
import { mensajeDeErrorDeSesion } from './mensajes';
import { PantallaDeBloque } from './proyeccion/PantallaDeBloque';
import { PantallaDePregunta } from './proyeccion/PantallaDePregunta';
import { Proyeccion } from './proyeccion/Proyeccion';
import { IndicadorDePeldano } from './IndicadorDePeldano';
import { Miniatura } from './proyeccion/Miniatura';
import { NotasDeLaPantalla } from './NotasDeLaPantalla';
import { ajustar, avanzar, esPrimeraPantalla, esUltimaPantalla, type Paso } from './recorrido';
import { type AccionDeTecla, useTeclasDeProyeccion } from './proyeccion/teclas';

import './sesion.css';
import type { SesionEnCurso } from './sesion';

type Confirmacion = 'terminar' | 'descartar' | null;

/* Por debajo de 1024 px la barra es fija: lo que recibe el foco no puede quedar debajo de ella (WCAG 2.4.11). */
function useAltoDeLaBarra(barra: RefObject<HTMLDivElement | null>) {
  useEffect(() => {
    const elemento = barra.current;
    if (elemento === null || !('ResizeObserver' in window)) return;
    const raiz = document.documentElement;
    const observador = new ResizeObserver(() => {
      raiz.style.setProperty('--alto-barra', `${String(elemento.offsetHeight)}px`);
    });
    observador.observe(elemento);
    return () => {
      observador.disconnect();
      raiz.style.removeProperty('--alto-barra');
    };
  }, [barra]);
}

/* Un botón de la escalera se desmonta al usarlo: el foco pasa a la acción principal nueva y no cae al inicio (WCAG 2.4.3). */
function useFocoEnLaAccionPrincipal(barra: RefObject<HTMLDivElement | null>, posicion: string) {
  const pendiente = useRef(false);
  useEffect(() => {
    if (!pendiente.current) return;
    pendiente.current = false;
    barra.current?.querySelector<HTMLButtonElement>('.boton--primario:not(:disabled)')?.focus();
  }, [barra, posicion]);
  return () => {
    pendiente.current = true;
  };
}
type Final = 'terminada' | 'descartada';

function ConducirSesion({ sesion, onFinal }: { sesion: SesionEnCurso; onFinal: (final: Final) => void }) {
  const moverSesion = useMoverSesion();
  const terminar = useTerminarSesion();
  const descartar = useDescartarSesion();
  const [confirmando, setConfirmando] = useState<Confirmacion>(null);
  const [error, setError] = useState<string | null>(null);
  const bloque = bloqueEn(sesion.bloque);
  const tema = temaDeLaSesion(sesion.dominio);
  const preguntas = preguntasDe(sesion.dominio);
  const posicion = ajustar({ bloque: sesion.bloque, pregunta: sesion.pregunta, peldano: sesion.peldano }, preguntas);
  const pregunta = posicion.bloque === BLOQUE_DE_LA_ACTIVIDAD ? preguntaEn(tema, posicion.pregunta) : undefined;
  const conRespuesta = pregunta === undefined || posicion.peldano === 4;
  const esElUltimo = esUltimaPantalla(posicion, preguntas);
  const dominioActual = NOMBRE_DEL_DOMINIO[sesion.dominio];
  const dominioSiguiente = NOMBRE_DEL_DOMINIO[dominioQueToca(sesion.dominio)];

  const [proyectando, setProyectando] = useState(false);
  const [sinPantallaCompleta, setSinPantallaCompleta] = useState(false);

  const barra = useRef<HTMLDivElement>(null);
  useAltoDeLaBarra(barra);
  const enfocarDespuesDeMover = useFocoEnLaAccionPrincipal(
    barra,
    `${String(posicion.bloque)}-${String(posicion.pregunta)}-${String(posicion.peldano)}`,
  );

  /* Síncrono, no del render: un clicker que rebota manda dos teclas antes de que React vuelva a pintar. */
  const moviendo = useRef(false);

  async function moverDesdeBoton(paso: Paso) {
    enfocarDespuesDeMover();
    await mover(paso);
  }

  async function mover(paso: Paso) {
    const destino = avanzar(posicion, paso, preguntas);
    const igual =
      destino.bloque === posicion.bloque && destino.pregunta === posicion.pregunta && destino.peldano === posicion.peldano;
    if (igual || moviendo.current) return;
    moviendo.current = true;
    try {
      const resultado = await moverSesion.mutateAsync(paso);
      setError(resultado.ok ? null : mensajeDeErrorDeSesion(resultado.error));
    } finally {
      moviendo.current = false;
    }
  }

  useTeclasDeProyeccion(confirmando === null, (accion: AccionDeTecla) => {
    void mover({ tipo: accion });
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

  const pantalla =
    pregunta === undefined ? (
      <PantallaDeBloque bloque={bloque} />
    ) : (
      <PantallaDePregunta pregunta={pregunta} peldano={posicion.peldano} />
    );

  return (
    <div className="conducir">
      <header className="conducir__encabezado">
        <div>
          <p className="texto-secundario">
            {sesion.grupoNombre}, {dominioActual}. Bloque {sesion.bloque + 1} de {BLOQUES.length}, {bloque.minutos}{' '}
            minutos.
            {pregunta !== undefined &&
              tema !== undefined &&
              ` Pregunta ${String(posicion.pregunta + 1)} de ${String(tema.preguntas.length)}.`}
          </p>
          <h1>{bloque.nombre}</h1>
        </div>
        <button
          type="button"
          className="boton boton--contorno"
          disabled={confirmando !== null}
          onClick={() => void proyectar()}
        >
          Proyectar
        </button>
      </header>

      <Miniatura pantalla={pantalla} />

      <NotasDeLaPantalla pregunta={pregunta} />

      {proyectando && (
        <Proyeccion
          idDePantalla={`${String(sesion.bloque)}-${String(posicion.pregunta)}`}
          pantalla={pantalla}
          sinPantallaCompleta={sinPantallaCompleta}
          onSinPantallaCompleta={() => {
            setSinPantallaCompleta(true);
          }}
          onCerrar={() => {
            setProyectando(false);
          }}
        />
      )}

      <div className="conducir__barra" ref={barra}>
        {error !== null && (
          <p className="campo__error" role="alert">
            {error}
          </p>
        )}
        {confirmando === null ? (
          <>
            {pregunta !== undefined && <IndicadorDePeldano peldano={posicion.peldano} />}
            <div className="conducir__acciones">
              {pregunta !== undefined && !conRespuesta && (
                <ControlesDeLaEscalera
                  pregunta={pregunta}
                  peldano={posicion.peldano}
                  ocupado={moverSesion.isPending}
                  onApoyo={(apoyo) => void moverDesdeBoton({ tipo: 'apoyo', apoyo })}
                />
              )}
              <div className="conducir__pasos">
                <button
                  type="button"
                  className="boton boton--contorno boton--grande"
                  disabled={esPrimeraPantalla(posicion) || moverSesion.isPending}
                  onClick={() => void moverDesdeBoton({ tipo: 'anterior' })}
                >
                  Anterior
                </button>
                {esElUltimo && conRespuesta && (
                  <button
                    type="button"
                    className="boton boton--primario boton--grande boton--siguiente"
                    onClick={() => {
                      setConfirmando('terminar');
                    }}
                  >
                    Terminar sesión
                  </button>
                )}
                {!esElUltimo && conRespuesta && (
                  <button
                    type="button"
                    className="boton boton--primario boton--grande boton--siguiente"
                    disabled={moverSesion.isPending}
                    onClick={() => void moverDesdeBoton({ tipo: 'siguiente' })}
                  >
                    Siguiente
                  </button>
                )}
              </div>
            </div>
            <div className="fila__acciones conducir__secundarias">
              {pregunta !== undefined && !conRespuesta && (
                <button
                  type="button"
                  className="boton boton--contorno"
                  disabled={moverSesion.isPending}
                  onClick={() => void moverDesdeBoton({ tipo: 'saltar' })}
                >
                  Saltar pregunta
                </button>
              )}
              {pregunta !== undefined && posicion.peldano > 1 && (
                <button
                  type="button"
                  className="boton boton--contorno"
                  disabled={moverSesion.isPending}
                  onClick={() => void moverDesdeBoton({ tipo: 'repetir' })}
                >
                  Repetir
                </button>
              )}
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
      </div>
    </div>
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
    <main className="pagina pagina--sesion">
      <nav className="pagina__migas">
        <Link to="/">Volver a Inicio</Link>
      </nav>
      {contenido()}
    </main>
  );
}
