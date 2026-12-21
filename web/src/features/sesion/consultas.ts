import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';

import { useObtenerBase } from '@/lib/almacen/contexto';
import { enElAlmacen } from '@/lib/almacen/errores';

import { preguntasDe } from './contenido-de-la-sesion';
import type { Paso } from './recorrido';
import {
  descartarSesion,
  empezarSesion,
  moverSesion,
  obtenerSesionEnCurso,
  terminarSesion,
} from './repositorio';

const CLAVE_DE_SESION: readonly ['sesion-en-curso'] = ['sesion-en-curso'];

export function useSesionEnCurso() {
  const obtenerBase = useObtenerBase();
  return useQuery({
    queryKey: CLAVE_DE_SESION,
    queryFn: () => enElAlmacen(async () => obtenerSesionEnCurso(await obtenerBase(), new Date())),
  });
}

function useRefrescarSesion() {
  const clienteDeConsultas = useQueryClient();
  return () => clienteDeConsultas.invalidateQueries({ queryKey: CLAVE_DE_SESION });
}

export function useEmpezarSesion() {
  const obtenerBase = useObtenerBase();
  const refrescar = useRefrescarSesion();
  return useMutation({
    mutationFn: (grupoId: string) => enElAlmacen(async () => empezarSesion(await obtenerBase(), grupoId, new Date())),
    onSuccess: refrescar,
  });
}

export function useMoverSesion() {
  const obtenerBase = useObtenerBase();
  const refrescar = useRefrescarSesion();
  return useMutation({
    mutationFn: (paso: Paso) => enElAlmacen(async () => moverSesion(await obtenerBase(), paso, preguntasDe)),
    onSuccess: refrescar,
  });
}

export function useDescartarSesion() {
  const obtenerBase = useObtenerBase();
  const refrescar = useRefrescarSesion();
  return useMutation({
    mutationFn: () => enElAlmacen(async () => descartarSesion(await obtenerBase())),
    onSuccess: refrescar,
  });
}

export function useTerminarSesion() {
  const obtenerBase = useObtenerBase();
  const clienteDeConsultas = useQueryClient();
  return useMutation({
    mutationFn: () => enElAlmacen(async () => terminarSesion(await obtenerBase(), new Date())),
    onSuccess: () => clienteDeConsultas.invalidateQueries(),
  });
}
