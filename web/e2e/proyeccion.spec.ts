import AxeBuilder from '@axe-core/playwright';
import type { Page } from '@playwright/test';

import { expect, test } from './fixtures';

const ETIQUETAS_WCAG = ['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa'];

/* DESIGN.md, «Tamaños que se prueban», proyección. */
const TAMANOS_DE_PROYECCION = [
  { width: 1920, height: 1080 },
  { width: 3840, height: 2160 },
  { width: 1280, height: 800 },
  { width: 1280, height: 720 },
  { width: 1024, height: 768 },
  { width: 960, height: 540 },
  { width: 800, height: 600 },
  { width: 2560, height: 1080 },
];

async function empezarSesion(page: Page) {
  await page.goto('/');
  await page.getByLabel('Nombre del grupo').fill('Grupo A. B.');
  await page.getByRole('button', { name: 'Crear grupo' }).click();
  await page.getByRole('button', { name: 'Empezar sesión con Grupo A. B.' }).click();
  await expect(page.getByRole('heading', { level: 1, name: 'Bienvenida' })).toBeVisible();
}

function sinPantallaCompleta(page: Page) {
  return page.addInitScript(() => {
    Object.defineProperty(Document.prototype, 'fullscreenEnabled', { get: () => false });
  });
}

test('RF-02, criterio 1: la proyección ocupa la pantalla completa y se maneja con teclado', async ({ page }) => {
  await empezarSesion(page);
  await page.getByRole('button', { name: 'Proyectar' }).click();

  const proyeccion = page.getByRole('region', { name: 'Proyección' });
  await expect(proyeccion.getByText('Bienvenida')).toBeVisible();
  await expect.poll(() => page.evaluate(() => document.fullscreenElement !== null)).toBe(true);

  await expect(page.locator('#root')).toHaveAttribute('inert');
  await page.keyboard.press('Space');
  await expect(proyeccion.getByText('Calentamiento')).toBeVisible();
  await page.keyboard.press('Enter');
  await expect(proyeccion.getByText('Actividad central')).toBeVisible();
  await page.keyboard.press('PageUp');
  await expect(proyeccion.getByText('Calentamiento')).toBeVisible();
  await page.keyboard.press('ArrowLeft');
  await expect(proyeccion.getByText('Bienvenida')).toBeVisible();
  await page.keyboard.press('Tab');
  await expect(page.getByRole('button', { name: 'Terminar sesión' })).not.toBeFocused();

  await page.evaluate(() => document.exitFullscreen());
  const volver = proyeccion.getByRole('button', { name: 'Volver a pantalla completa' });
  await expect(volver).toBeFocused();
  const resultado = await new AxeBuilder({ page }).withTags(ETIQUETAS_WCAG).analyze();
  expect(resultado.violations).toEqual([]);

  await volver.click();
  await expect.poll(() => page.evaluate(() => document.fullscreenElement !== null)).toBe(true);

  await page.evaluate(() => document.exitFullscreen());
  await proyeccion.getByRole('button', { name: 'Cerrar proyección' }).click();
  await expect(page.locator('#root')).not.toHaveAttribute('inert');
  await expect(page.getByRole('heading', { level: 1, name: 'Bienvenida' })).toBeVisible();
});

test('RF-02, criterio 3: sin pantalla completa, la sesión sigue en la ventana y dice cómo ampliarla', async ({ page }) => {
  await sinPantallaCompleta(page);
  await empezarSesion(page);
  await page.getByRole('button', { name: 'Proyectar' }).click();

  const proyeccion = page.getByRole('region', { name: 'Proyección' });
  await expect(proyeccion.getByText('Pulse F11 para ampliar.', { exact: false })).toBeVisible();
  await page.keyboard.press('Space');
  await expect(proyeccion.getByText('Calentamiento')).toBeVisible();

  await proyeccion.getByRole('button', { name: 'Cerrar proyección' }).click();
  await expect(proyeccion).toHaveCount(0);
  await expect(page.getByRole('heading', { level: 1, name: 'Calentamiento' })).toBeVisible();
});

test('RF-02, criterio 4: en la primera pantalla, retroceder no hace nada', async ({ page }) => {
  await sinPantallaCompleta(page);
  await empezarSesion(page);
  await page.getByRole('button', { name: 'Proyectar' }).click();

  await page.keyboard.press('ArrowLeft');
  await page.keyboard.press('PageUp');
  await expect(page.getByRole('region', { name: 'Proyección' }).getByText('Bienvenida')).toBeVisible();
});

test('el lienzo es 16:9, cabe entero y no tiene scroll en cada tamaño de proyector', async ({ page }) => {
  await sinPantallaCompleta(page);
  await empezarSesion(page);
  await page.getByRole('button', { name: 'Proyectar' }).click();
  await page.getByRole('button', { name: 'Cerrar proyección' }).waitFor();

  for (const tamano of TAMANOS_DE_PROYECCION) {
    await page.setViewportSize(tamano);
    const medida = await page.evaluate(() => {
      const capa = document.querySelector('.proyeccion');
      const lienzo = document.querySelector('.proyeccion__lienzo');
      if (capa === null || lienzo === null) throw new Error('sin lienzo');
      const caja = lienzo.getBoundingClientRect();
      return {
        ancho: caja.width,
        alto: caja.height,
        dentro: caja.left >= -0.5 && caja.top >= -0.5 && caja.right <= innerWidth + 0.5 && caja.bottom <= innerHeight + 0.5,
        scroll: capa.scrollHeight - capa.clientHeight + capa.scrollWidth - capa.clientWidth,
      };
    });
    const etiqueta = `${String(tamano.width)} × ${String(tamano.height)}`;
    expect(medida.dentro, etiqueta).toBe(true);
    expect(medida.scroll, etiqueta).toBe(0);
    expect(Math.abs(medida.ancho / medida.alto - 16 / 9), etiqueta).toBeLessThan(0.01);
    expect(Math.max(medida.ancho / tamano.width, medida.alto / tamano.height), etiqueta).toBeGreaterThan(0.99);
  }
});
