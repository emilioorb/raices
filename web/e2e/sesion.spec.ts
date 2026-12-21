import AxeBuilder from '@axe-core/playwright';
import type { Page } from '@playwright/test';

import { expect, test } from './fixtures';

const ETIQUETAS_WCAG = ['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa'];

async function prepararGrupo(page: Page, nombre: string) {
  await page.goto('/');
  await page.getByLabel('Nombre del grupo').fill(nombre);
  await page.getByRole('button', { name: 'Crear grupo' }).click();
  await expect(page.getByRole('button', { name: `Empezar sesión con ${nombre}` })).toBeVisible();
}

async function sinViolaciones(page: Page) {
  const resultado = await new AxeBuilder({ page }).withTags(ETIQUETAS_WCAG).analyze();
  expect(resultado.violations).toEqual([]);
}

test('RF-01, criterios 1 y 4: los cuatro bloques en orden, y al recargar sigue donde quedó', async ({ page }) => {
  await prepararGrupo(page, 'Grupo A. B.');
  await page.getByRole('button', { name: 'Empezar sesión con Grupo A. B.' }).click();

  await expect(page.getByRole('heading', { level: 1, name: 'Bienvenida' })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Anterior' })).toBeDisabled();
  await page.getByRole('button', { name: 'Siguiente' }).click();
  await page.getByRole('button', { name: 'Siguiente' }).click();
  await expect(page.getByRole('heading', { level: 1, name: 'Actividad central' })).toBeVisible();

  await page.reload();
  await expect(page.getByRole('heading', { level: 1, name: 'Actividad central' })).toBeVisible();

  await page.goto('/');
  await expect(page.getByText('Grupo A. B., Baúl. Quedó en Actividad central.')).toBeVisible();
  await sinViolaciones(page);
  await page.getByRole('link', { name: 'Seguir sesión' }).click();
  await page.getByRole('button', { name: 'Siguiente' }).click();
  await expect(page.getByRole('heading', { level: 1, name: 'Cierre' })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Siguiente' })).toHaveCount(0);
});

test('RF-01, criterios 2 y 5: cada grupo rota su propio dominio', async ({ page }) => {
  await prepararGrupo(page, 'Lunes');
  await page.getByRole('link', { name: 'Gestionar grupos' }).click();
  await page.getByLabel('Nombre del grupo').fill('Martes');
  await page.getByRole('button', { name: 'Crear grupo' }).click();
  await page.getByRole('link', { name: 'Volver a Inicio' }).click();

  await page.getByRole('button', { name: 'Empezar sesión con Lunes' }).click();
  await page.getByRole('button', { name: 'Terminar sesión' }).click();
  await page.getByRole('button', { name: 'Sí, terminar' }).click();
  await expect(page.getByRole('heading', { name: 'Sesión terminada' })).toBeVisible();
  await page.getByRole('link', { name: 'Volver a Inicio' }).click();

  await page.getByRole('button', { name: 'Empezar sesión con Martes' }).click();
  await expect(page.getByText('Martes, Baúl')).toBeVisible();
  await page.goto('/');
  await page.getByRole('button', { name: 'Descartar sesión' }).click();
  await page.getByRole('button', { name: 'Sí, descartar' }).click();

  await page.getByRole('button', { name: 'Empezar sesión con Lunes' }).click();
  await expect(page.getByText('Lunes, Palabras')).toBeVisible();
});

for (const esquema of ['light', 'dark'] as const) {
  test(`Sesión en tema ${esquema}: sin violaciones de accesibilidad ni scroll horizontal`, async ({ page }) => {
    await page.emulateMedia({ colorScheme: esquema });
    await prepararGrupo(page, 'Un grupo con un nombre bastante largo');
    await page.getByRole('button', { name: 'Empezar sesión con Un grupo con un nombre bastante largo' }).click();
    await page.getByRole('button', { name: 'Terminar sesión' }).click();

    await sinViolaciones(page);
    const desborde = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    );
    expect(desborde).toBe(0);
  });
}
