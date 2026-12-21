import AxeBuilder from '@axe-core/playwright';
import type { Page } from '@playwright/test';

import { expect, test } from './fixtures';

/* DESIGN.md, «Tamaños que se prueban», quien conduce: [ancho, alto, devicePixelRatio]. */
const TAMANOS: readonly (readonly [number, number, number])[] = [
  [1366, 657, 1],
  [1536, 864, 1.25],
  [1280, 600, 1.5],
  [1920, 1080, 1],
  [2560, 1440, 1],
  [1024, 768, 1],
  [768, 1024, 2],
  [1280, 800, 2],
  [800, 1280, 2],
  [640, 360, 3],
  [360, 640, 3],
];

interface Medida {
  readonly scrollHorizontal: boolean;
  readonly textoChico: string[];
  readonly controlesChicos: string[];
  readonly principalAbajo: number | null;
  readonly anchoDelContenido: number;
  readonly barraTapaElFoco: boolean;
  readonly controlesCortados: string[];
}

function medir(page: Page): Promise<Medida> {
  return page.evaluate(() => {
    const visibles = [...document.querySelectorAll<HTMLElement>('main *')].filter((el) => {
      const caja = el.getBoundingClientRect();
      const estilo = getComputedStyle(el);
      return caja.width > 0 && caja.height > 0 && estilo.visibility !== 'hidden';
    });
    const conTexto = visibles.filter((el) =>
      [...el.childNodes].some((nodo) => nodo.nodeType === Node.TEXT_NODE && (nodo.textContent ?? '').trim() !== ''),
    );
    const controles = visibles.filter(
      (el) => el.matches('button, input, select, textarea, summary, a') && !el.closest('p, li'),
    );
    const principal = document.querySelector('main .boton--primario');
    return {
      scrollHorizontal: document.documentElement.scrollWidth > innerWidth + 1,
      /* La miniatura es una vista reducida de la proyección, oculta a lectores de pantalla: no es texto de la interfaz. */
      textoChico: conTexto
        .filter((el) => el.closest('.miniatura') === null && parseFloat(getComputedStyle(el).fontSize) < 16)
        .map((el) => el.textContent),
      controlesChicos: controles
        .filter((el) => el.getBoundingClientRect().height < 47.5 || el.getBoundingClientRect().width < 47.5)
        .map((el) => el.textContent),
      principalAbajo: principal === null ? null : principal.getBoundingClientRect().bottom - innerHeight,
      anchoDelContenido: Math.max(0, ...visibles.map((el) => el.getBoundingClientRect().width)),
      controlesCortados: controles
        .filter((el) => el.getBoundingClientRect().right > innerWidth + 1 || el.getBoundingClientRect().left < -1)
        .map((el) => el.textContent),
      barraTapaElFoco: (() => {
        const barra = document.querySelector('.conducir__barra');
        if (barra === null || getComputedStyle(barra).position !== 'sticky' || getComputedStyle(barra).bottom !== '0px') return false;
        const margen = parseFloat(getComputedStyle(document.documentElement).scrollPaddingBottom);
        return margen < barra.getBoundingClientRect().height;
      })(),
    };
  });
}

async function crearGrupo(page: Page) {
  await page.getByLabel('Nombre del grupo').fill('Grupo A');
  await page.getByRole('button', { name: 'Crear grupo' }).click();
  await page.getByRole('button', { name: 'Empezar sesión con Grupo A' }).waitFor();
}

async function empezarSesion(page: Page) {
  await page.goto('/');
  await crearGrupo(page);
  await page.getByRole('button', { name: 'Empezar sesión con Grupo A' }).click();
  await page.getByRole('heading', { level: 1, name: 'Bienvenida' }).waitFor();
}

const ETIQUETAS_WCAG = ['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa'];
const ESQUEMAS: readonly ('light' | 'dark')[] = ['light', 'dark'];

const PANTALLAS: Readonly<Record<string, (page: Page) => Promise<void>>> = {
  'Inicio sin grupos': async (page) => {
    await page.goto('/');
    await page.getByRole('button', { name: 'Crear grupo' }).waitFor();
  },
  Grupos: async (page) => {
    await page.goto('/');
    await crearGrupo(page);
    await page.getByRole('link', { name: 'Gestionar grupos' }).click();
    await page.getByRole('heading', { level: 1, name: 'Grupos' }).waitFor();
  },
  'Inicio con grupos': async (page) => {
    await page.goto('/');
    await crearGrupo(page);
  },
  'Inicio con una sesión sin terminar': async (page) => {
    await empezarSesion(page);
    await page.goto('/');
    await page.getByRole('link', { name: 'Seguir sesión' }).waitFor();
  },
  Sesión: empezarSesion,
  'Sesión en el Cierre': async (page) => {
    await empezarSesion(page);
    for (const bloque of ['Calentamiento', 'Actividad central', 'Cierre']) {
      await page.getByRole('button', { name: 'Siguiente' }).click();
      await page.getByRole('heading', { level: 1, name: bloque }).waitFor();
    }
  },
  'Confirmar terminar': async (page) => {
    await empezarSesion(page);
    await page.getByRole('button', { name: 'Terminar sesión' }).click();
    await page.getByRole('button', { name: 'Sí, terminar' }).waitFor();
  },
};

for (const [ancho, alto, dpr] of TAMANOS) {
  test.describe(`${String(ancho)} × ${String(alto)} con DPR ${String(dpr)}`, () => {
    test.use({ viewport: { width: ancho, height: alto }, deviceScaleFactor: dpr });

    for (const [pantalla, ir] of Object.entries(PANTALLAS)) {
      test(`${pantalla}: sin scroll horizontal, 16 px, 48 px, la acción a la vista, la barra no tapa el foco y axe (DESIGN.md)`, async ({
        page,
      }, info) => {
        test.skip(info.project.name !== 'tv-chrome', 'los tamaños se fijan aquí; basta un navegador');
        await ir(page);
        const medida = await medir(page);

        expect(medida.scrollHorizontal, 'scroll horizontal').toBe(false);
        expect(medida.textoChico, 'texto de menos de 16 px').toEqual([]);
        expect(medida.controlesChicos, 'controles de menos de 48 px').toEqual([]);
        expect(medida.controlesCortados, 'controles cortados por el borde').toEqual([]);
        expect(medida.anchoDelContenido, 'contenido de más de 1440 px').toBeLessThanOrEqual(1440);
        if (medida.principalAbajo !== null) expect(medida.principalAbajo, 'acción principal fuera de la vista').toBeLessThanOrEqual(0);
        /* El alto de la barra se mide con ResizeObserver, que avisa después de pintar. */
        await expect
          .poll(async () => (await medir(page)).barraTapaElFoco, { message: 'la barra fija tapa lo que recibe el foco (WCAG 2.4.11)' })
          .toBe(false);

        for (const esquema of ESQUEMAS) {
          await page.emulateMedia({ colorScheme: esquema });
          const resultado = await new AxeBuilder({ page }).withTags(ETIQUETAS_WCAG).analyze();
          expect(resultado.violations, `axe en ${esquema}`).toEqual([]);
        }
      });
    }
  });
}
