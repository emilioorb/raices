import { expect, test as base } from '@playwright/test';

/** RNF-04: ningún recorrido pide nada fuera del origen de la app. Se aplica solo en cada prueba. */
export const test = base.extend<{ vigilarRed: undefined }>({
  vigilarRed: [
    async ({ page, baseURL }, usar) => {
      const externas: string[] = [];
      page.on('request', (peticion) => {
        const url = peticion.url();
        if (baseURL === undefined || url.startsWith(baseURL) || url.startsWith('data:') || url.startsWith('blob:')) return;
        externas.push(url);
      });
      await usar(undefined);
      expect(externas, 'peticiones fuera del origen').toEqual([]);
    },
    { auto: true },
  ],
});

export { expect };
