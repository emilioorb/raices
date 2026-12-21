import { useSyncExternalStore } from 'react';

/** RF-02 c1 y c3: se pide dentro de un clic; si el navegador no la permite, devuelve false y la sesión sigue en la ventana. */
export async function pedirPantallaCompleta(elemento: Element = document.documentElement): Promise<boolean> {
  if (!document.fullscreenEnabled || typeof elemento.requestFullscreen !== 'function') return false;
  try {
    await elemento.requestFullscreen({ navigationUI: 'hide' });
    return true;
  } catch {
    return false;
  }
}

/* Un navegador sin la API deja fullscreenElement en undefined, no en null. */
function hayPantallaCompleta(): boolean {
  return (document.fullscreenElement ?? null) !== null;
}

export async function salirDePantallaCompleta(): Promise<void> {
  if (!hayPantallaCompleta()) return;
  try {
    await document.exitFullscreen();
  } catch {
    /* Ya había salido: no hay nada que hacer. */
  }
}

function suscribir(aviso: () => void): () => void {
  document.addEventListener('fullscreenchange', aviso);
  return () => {
    document.removeEventListener('fullscreenchange', aviso);
  };
}

export function useEnPantallaCompleta(): boolean {
  return useSyncExternalStore(
    suscribir,
    hayPantallaCompleta,
    () => false,
  );
}
