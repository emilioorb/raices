import { describe, expect, it } from 'vitest';

import { diaEnCostaRica, fechaVisible } from './fecha';

describe('fechas en hora de Costa Rica (RNF-11)', () => {
  it('el día cambia a la medianoche de Costa Rica (UTC−6), no a la de UTC', () => {
    expect(diaEnCostaRica(new Date('2027-01-06T05:59:59.999Z'))).toBe('2027-01-05');
    expect(diaEnCostaRica(new Date('2027-01-06T06:00:00.000Z'))).toBe('2027-01-06');
  });

  it('muestra la fecha como DD/MM/AAAA', () => {
    expect(fechaVisible(new Date('2027-01-05T15:00:00.000Z'))).toBe('05/01/2027');
  });
});
