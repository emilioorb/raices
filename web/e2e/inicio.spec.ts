import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

const ETIQUETAS_WCAG = ['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa'];

const TAMANOS_DE_QUIEN_CONDUCE = [
  { width: 360, height: 640 },
  { width: 640, height: 360 },
  { width: 768, height: 1024 },
  { width: 1024, height: 768 },
  { width: 1280, height: 600 },
  { width: 1366, height: 657 },
  { width: 1920, height: 1080 },
  { width: 2560, height: 1440 },
];

for (const esquema of ['light', 'dark'] as const) {
  test(`Inicio en tema ${esquema} no tiene violaciones de accesibilidad`, async ({ page }) => {
    await page.emulateMedia({ colorScheme: esquema });
    await page.goto('/');

    await expect(page.getByRole('heading', { level: 1, name: 'Raíces' })).toBeVisible();

    const resultado = await new AxeBuilder({ page }).withTags(ETIQUETAS_WCAG).analyze();
    expect(resultado.violations).toEqual([]);
  });
}

test('Inicio no tiene scroll horizontal en ningún tamaño de DESIGN.md', async ({ page }) => {
  await page.goto('/');

  for (const tamano of TAMANOS_DE_QUIEN_CONDUCE) {
    await page.setViewportSize(tamano);
    const desborde = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    );
    expect(desborde, `${String(tamano.width)} × ${String(tamano.height)}`).toBe(0);
  }
});

test('Inicio usa Bitter empaquetada, no una fuente de reemplazo', async ({ page }) => {
  await page.goto('/');
  await page.evaluate(() => document.fonts.ready);

  const pesosCargados = await page.evaluate(() =>
    [...document.fonts]
      .filter((fuente) => fuente.family.replaceAll(/['"]/g, '') === 'Bitter' && fuente.status === 'loaded')
      .map((fuente) => fuente.weight),
  );
  expect(pesosCargados).toContain('400');
});

test('Inicio no pide nada fuera de su propio origen', async ({ page, baseURL }) => {
  const externas: string[] = [];
  page.on('request', (peticion) => {
    if (baseURL !== undefined && !peticion.url().startsWith(baseURL)) {
      externas.push(peticion.url());
    }
  });

  await page.goto('/');
  await page.evaluate(() => document.fonts.ready);

  expect(externas).toEqual([]);
});
