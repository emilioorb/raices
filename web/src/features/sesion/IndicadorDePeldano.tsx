import type { Peldano } from './escalera';

const PELDANOS: readonly Peldano[] = [1, 2, 3, 4];

/** Solo lo ve quien conduce (DESIGN.md): la proyección nunca dice en qué peldaño va el grupo. */
export function IndicadorDePeldano({ peldano }: { peldano: Peldano }) {
  return (
    <div className="peldano">
      <span className="peldano__segmentos" aria-hidden="true">
        {PELDANOS.map((n) => (
          <span key={n} className={n <= peldano ? 'peldano__segmento peldano__segmento--hecho' : 'peldano__segmento'} />
        ))}
      </span>
      <span>Peldaño {peldano} de 4</span>
    </div>
  );
}
