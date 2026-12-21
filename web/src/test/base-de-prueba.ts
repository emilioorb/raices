import { abrirBase, type BaseRaices } from '@/lib/almacen/base';

let contador = 0;

export function abrirBaseDePrueba(): Promise<BaseRaices> {
  contador += 1;
  return abrirBase(`raices-prueba-${String(contador)}-${crypto.randomUUID()}`);
}
