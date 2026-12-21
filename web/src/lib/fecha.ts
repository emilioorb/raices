const ZONA_DE_COSTA_RICA = 'America/Costa_Rica';

const PARTES = new Intl.DateTimeFormat('en-US', {
  timeZone: ZONA_DE_COSTA_RICA,
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
});

const VISIBLE = new Intl.DateTimeFormat('es-CR', {
  timeZone: ZONA_DE_COSTA_RICA,
  day: '2-digit',
  month: '2-digit',
  year: 'numeric',
});

function parte(partes: Intl.DateTimeFormatPart[], tipo: 'year' | 'month' | 'day'): string {
  return partes.find((p) => p.type === tipo)?.value ?? '';
}

/** Día del calendario en Costa Rica (RNF-11), como AAAA-MM-DD para comparar y ordenar. */
export function diaEnCostaRica(instante: Date): string {
  const partes = PARTES.formatToParts(instante);
  return `${parte(partes, 'year')}-${parte(partes, 'month')}-${parte(partes, 'day')}`;
}

/** DD/MM/AAAA (RNF-11). */
export function fechaVisible(instante: Date): string {
  return VISIBLE.format(instante);
}
