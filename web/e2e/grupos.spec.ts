import AxeBuilder from '@axe-core/playwright';
import type { Page } from '@playwright/test';

import { expect, test } from './fixtures';

const ETIQUETAS_WCAG = ['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa'];

async function crearGrupo(page: Page, nombre: string) {
  const campo = page.getByLabel('Nombre del grupo');
  await campo.fill(nombre);
  await page.getByRole('button', { name: 'Crear grupo' }).click();
  await expect(page.getByText(nombre, { exact: true })).toBeVisible();
}

async function sinViolaciones(page: Page) {
  const resultado = await new AxeBuilder({ page }).withTags(ETIQUETAS_WCAG).analyze();
  expect(resultado.violations).toEqual([]);
}

test('RF-01, criterio 6: recién instalada pide el primer grupo, y el grupo sigue al recargar', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { name: 'Cree el primer grupo' })).toBeVisible();

  await page.getByRole('button', { name: 'Crear grupo' }).click();
  await expect(page.getByText('Escriba el nombre del grupo.')).toBeVisible();
  await expect(page.getByLabel('Nombre del grupo')).toBeFocused();
  await sinViolaciones(page);

  await crearGrupo(page, 'Grupo de prueba');
  await expect(page.getByRole('heading', { name: 'Sesión de hoy' })).toBeVisible();

  await page.reload();
  await expect(page.getByText('Grupo de prueba')).toBeVisible();
});

test('RF-01, criterio 6: crear varios grupos, cambiarles el nombre y quitar uno sin sesiones', async ({ page }) => {
  await page.goto('/');
  await crearGrupo(page, 'Lunes');
  await page.getByRole('link', { name: 'Gestionar grupos' }).click();
  await expect(page.getByRole('heading', { level: 1, name: 'Grupos' })).toBeVisible();

  await crearGrupo(page, 'Miércoles');
  await crearGrupo(page, 'Viernes');
  const lista = page.getByRole('list', { name: 'Grupos del centro' });
  await expect(lista.getByRole('listitem')).toHaveCount(3);

  const lunes = lista.getByRole('listitem').filter({ hasText: 'Lunes' });
  await lunes.getByRole('button', { name: 'Cambiar nombre' }).click();
  await lista.getByLabel('Nuevo nombre para «Lunes»').fill('Lunes en la mañana');
  await lista.getByRole('button', { name: 'Guardar nombre' }).click();
  await expect(lista.getByText('Lunes en la mañana')).toBeVisible();

  const viernes = lista.getByRole('listitem').filter({ hasText: 'Viernes' });
  await viernes.getByRole('button', { name: 'Quitar grupo' }).click();
  await sinViolaciones(page);
  await viernes.getByRole('button', { name: 'Sí, quitar' }).click();
  await expect(lista.getByRole('listitem')).toHaveCount(2);

  await page.reload();
  await expect(lista.getByText('Lunes en la mañana')).toBeVisible();
  await expect(lista.getByText('Viernes')).toHaveCount(0);
});

for (const esquema of ['light', 'dark'] as const) {
  test(`Grupos en tema ${esquema}: sin violaciones de accesibilidad ni scroll horizontal`, async ({ page }) => {
    await page.emulateMedia({ colorScheme: esquema });
    await page.goto('/grupos');
    await crearGrupo(page, 'Un grupo con un nombre bastante largo');

    await sinViolaciones(page);
    const desborde = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    );
    expect(desborde).toBe(0);
  });
}
