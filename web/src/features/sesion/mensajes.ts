import type { ErrorDeSesion } from './repositorio';

export function mensajeDeErrorDeSesion(error: ErrorDeSesion): string {
  switch (error) {
    case 'grupo-no-existe':
      return 'Ese grupo ya no está en este dispositivo. Elija otro.';
    case 'sin-sesion-en-curso':
      return 'No hay una sesión empezada. Empiece una desde Inicio.';
    case 'ya-hay-sesion-en-curso':
      return 'Ya hay una sesión empezada hoy. Vuelva a Inicio para seguirla o descartarla.';
    case 'datos-danados':
      return 'Las sesiones guardadas de este grupo están dañadas. Avise a quien da soporte a Raíces.';
    case 'base-cerrada':
      return 'Raíces perdió el acceso a sus datos. Recargue la página.';
    case 'almacenamiento-lleno':
      return 'Este dispositivo no tiene espacio para guardar. Libere espacio y vuelva a intentarlo.';
    case 'inesperado':
      return 'No se pudo guardar en este dispositivo. Recargue la página.';
  }
}
