import { expect, test as base } from '@playwright/test';

/**
 * Se aplica solo en cada prueba:
 * - RNF-04: ningún recorrido pide nada fuera del origen de la app.
 * - La CSP no bloquea nada de la propia app y la consola queda limpia (DESIGN.md, «Verificación»).
 */
export const test = base.extend<{ vigilarRedYConsola: undefined }>({
  vigilarRedYConsola: [
    async ({ page, baseURL }, usar) => {
      const externas: string[] = [];
      const errores: string[] = [];
      page.on('request', (peticion) => {
        const url = peticion.url();
        if (baseURL === undefined || url.startsWith(baseURL) || url.startsWith('data:') || url.startsWith('blob:')) return;
        externas.push(url);
      });
      page.on('console', (mensaje) => {
        if (mensaje.type() === 'error' || mensaje.text().includes('Content Security Policy')) errores.push(mensaje.text());
      });
      page.on('pageerror', (error) => {
        errores.push(error.message);
      });
      await usar(undefined);
      expect(externas, 'peticiones fuera del origen').toEqual([]);
      expect(errores, 'errores de consola o de CSP').toEqual([]);
    },
    { auto: true },
  ],
});

export { expect };
