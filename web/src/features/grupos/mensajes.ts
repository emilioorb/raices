import { LARGO_MAXIMO_DEL_NOMBRE } from './grupo';
import type { ErrorAlCrear, ErrorAlLeer, ErrorAlQuitar, ErrorAlRenombrar } from './repositorio';

export function mensajeDeError(error: ErrorAlCrear | ErrorAlRenombrar | ErrorAlQuitar | ErrorAlLeer): string {
  switch (error) {
    case 'vacio':
      return 'Escriba el nombre del grupo.';
    case 'muy-largo':
      return `Use ${String(LARGO_MAXIMO_DEL_NOMBRE)} caracteres o menos.`;
    case 'repetido':
      return 'Ya hay un grupo con ese nombre. Use otro.';
    case 'no-existe':
      return 'Ese grupo ya no está en este dispositivo.';
    case 'tiene-sesion-en-curso':
      return 'Este grupo tiene una sesión empezada. Termínela o descártela antes de quitarlo.';
    case 'tiene-sesiones':
      return 'Este grupo tiene sesiones registradas y no se puede quitar.';
    case 'datos-danados':
      return 'Los grupos guardados en este dispositivo están dañados. Avise a quien da soporte a Raíces.';
    case 'base-cerrada':
      return 'Raíces perdió el acceso a sus datos. Recargue la página.';
    case 'almacenamiento-lleno':
      return 'Este dispositivo no tiene espacio para guardar. Libere espacio y vuelva a intentarlo.';
    case 'inesperado':
      return 'No se pudo guardar en este dispositivo. Recargue la página.';
  }
}
