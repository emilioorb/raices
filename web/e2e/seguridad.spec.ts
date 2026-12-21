import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

import { test as pruebaSinVigilancia } from '@playwright/test';

import { CABECERAS, CSP_EN_META } from '../seguridad';

import { expect, test } from './fixtures';

test('el servidor manda la CSP y las cabeceras de seguridad (RNF-04, RNF-05)', async ({ page }) => {
  const respuesta = await page.goto('/');
  if (respuesta === null) throw new Error('sin respuesta');
  const cabeceras = respuesta.headers();

  for (const [nombre, valor] of Object.entries(CABECERAS)) {
    expect(cabeceras[nombre.toLowerCase()], nombre).toBe(valor);
  }
  expect(cabeceras['content-security-policy']).toContain("connect-src 'self'");
});

test('el build trae la CSP de respaldo en la página y el archivo _headers del hosting', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('meta[http-equiv="Content-Security-Policy"]')).toHaveAttribute('content', CSP_EN_META);

  const headers = readFileSync(fileURLToPath(new URL('../dist/_headers', import.meta.url)), 'utf-8');
  expect(headers).toContain(`Content-Security-Policy: ${CABECERAS['Content-Security-Policy'] ?? ''}`);
});

/* Sin el vigilante automático: aquí la violación de la CSP es lo que se espera. */
pruebaSinVigilancia('la CSP bloquea una conexión a otro origen', async ({ page }) => {
  const violaciones: string[] = [];
  page.on('console', (mensaje) => {
    if (mensaje.text().includes('Content Security Policy')) violaciones.push(mensaje.text());
  });
  await page.goto('/');
  const bloqueada = await page.evaluate(async () => {
    try {
      await fetch('https://example.com/', { mode: 'no-cors' });
      return false;
    } catch {
      return true;
    }
  });
  expect(bloqueada).toBe(true);
  expect(violaciones.length).toBeGreaterThan(0);
});
