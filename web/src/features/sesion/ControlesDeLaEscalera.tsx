import type { Pregunta } from '@/contenido';

import { type Apoyo, apoyosDisponibles, type Peldano } from './escalera';

const NOMBRE_DEL_APOYO: Record<Apoyo, string> = {
  pista: 'Dar pista',
  opciones: 'Mostrar opciones',
  respuesta: 'Mostrar respuesta',
};

interface Props {
  readonly pregunta: Pregunta;
  readonly peldano: Peldano;
  readonly ocupado: boolean;
  readonly onApoyo: (apoyo: Apoyo) => void;
}

/**
 * RF-03 (DESIGN.md, «Pantalla de la sesión»): los apoyos que quedan, siempre con las mismas palabras y en su orden.
 * El siguiente peldaño es la única acción principal; «Si nadie responde» va pegado a «Dar pista».
 */
export function ControlesDeLaEscalera({ pregunta, peldano, ocupado, onApoyo }: Props) {
  const apoyos = apoyosDisponibles(peldano);
  return (
    <div className="escalera" role="group" aria-label="Apoyos de la pregunta">
      {apoyos.map((apoyo, indice) => (
        <button
          key={apoyo}
          type="button"
          className={indice === 0 ? 'boton boton--primario boton--grande' : 'boton boton--contorno boton--grande'}
          disabled={ocupado}
          onClick={() => {
            onApoyo(apoyo);
          }}
        >
          {NOMBRE_DEL_APOYO[apoyo]}
        </button>
      ))}
      {peldano === 1 && (
        <p className="escalera__nota">
          <strong>Si nadie responde:</strong> {pregunta.notas.siNadieResponde}
        </p>
      )}
    </div>
  );
}
