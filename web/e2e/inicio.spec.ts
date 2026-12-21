import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

test('la pantalla de inicio abre y no tiene violaciones de accesibilidad', async ({ page }) => {
  await page.goto('/');

  await expect(page.getByRole('heading', { level: 1, name: 'Raíces' })).toBeVisible();

  const resultado = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa']).analyze();
  expect(resultado.violations).toEqual([]);
});
