import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';

import { useObtenerBase } from '@/lib/almacen/contexto';
import { enElAlmacen } from '@/lib/almacen/errores';
import { pedirAlmacenamientoPersistente } from '@/lib/almacen/persistencia';

import { crearGrupo, listarGrupos, quitarGrupo, renombrarGrupo } from './repositorio';

const CLAVE_DE_GRUPOS: readonly ['grupos'] = ['grupos'];

export function useGrupos() {
  const obtenerBase = useObtenerBase();
  return useQuery({
    queryKey: CLAVE_DE_GRUPOS,
    queryFn: () => enElAlmacen(async () => listarGrupos(await obtenerBase())),
  });
}

function useAlTerminarRefrescarGrupos() {
  const clienteDeConsultas = useQueryClient();
  return () => clienteDeConsultas.invalidateQueries({ queryKey: CLAVE_DE_GRUPOS });
}

export function useCrearGrupo() {
  const obtenerBase = useObtenerBase();
  const refrescar = useAlTerminarRefrescarGrupos();
  return useMutation({
    mutationFn: (nombre: string) => enElAlmacen(async () => crearGrupo(await obtenerBase(), nombre)),
    onSuccess: async (resultado) => {
      if (resultado.ok) void pedirAlmacenamientoPersistente();
      await refrescar();
    },
  });
}

export function useRenombrarGrupo() {
  const obtenerBase = useObtenerBase();
  const refrescar = useAlTerminarRefrescarGrupos();
  return useMutation({
    mutationFn: ({ id, nombre }: { id: string; nombre: string }) =>
      enElAlmacen(async () => renombrarGrupo(await obtenerBase(), id, nombre)),
    onSuccess: refrescar,
  });
}

export function useQuitarGrupo() {
  const obtenerBase = useObtenerBase();
  const refrescar = useAlTerminarRefrescarGrupos();
  return useMutation({
    mutationFn: (id: string) => enElAlmacen(async () => quitarGrupo(await obtenerBase(), id, new Date())),
    onSuccess: refrescar,
  });
}
