import type { GrupoGuardado } from './esquema';

/** Lo leído de IndexedDB no es de fiar (ARCHITECTURE.md, «Datos»): se valida antes de usarse. */
export function esGrupoGuardado(valor: unknown): valor is GrupoGuardado {
  if (typeof valor !== 'object' || valor === null) return false;
  return (
    'id' in valor &&
    typeof valor.id === 'string' &&
    'nombre' in valor &&
    typeof valor.nombre === 'string' &&
    'creadoEn' in valor &&
    typeof valor.creadoEn === 'string'
  );
}

/** El día de una sesión en curso, si el valor tiene la forma mínima para saber de qué grupo y día es. */
export function grupoYDiaDeSesionEnCurso(valor: unknown): { grupoId: string; dia: string } | null {
  if (typeof valor !== 'object' || valor === null) return null;
  if (!('grupoId' in valor) || typeof valor.grupoId !== 'string') return null;
  if (!('dia' in valor) || typeof valor.dia !== 'string') return null;
  return { grupoId: valor.grupoId, dia: valor.dia };
}
