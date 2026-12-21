# Stack

| Pieza | Elección | Por qué |
| --- | --- | --- |
| Lenguaje | TypeScript 6.0, modo estricto | Estándar TS de Arclo. No 7.x: typescript-eslint 8 admite hasta < 6.1 (ADR-0002) |
| Interfaz | React 19 | Estándar REA de Arclo |
| Empaquetador | Vite 8 | Estándar EST-2 para web; `resolve.tsconfigPaths` resuelve `@/` |
| Rutas | TanStack Router 1, rutas en código | ADR-0004: dos ventanas, volver donde quedó e imprimibles |
| Sin conexión e instalación | vite-plugin-pwa 2 (Workbox) | RF-12 |
| Datos | IndexedDB en el dispositivo | RNF-04, RN-10 (ADR-0001). idb 8 (ADR-0003) |
| Pruebas unitarias y de componente | Vitest 5, jsdom, Testing Library | Estándar PRU |
| Pruebas de punta a punta | Playwright 1.66 y axe | RNF-06 (Chrome y Edge, 1920 × 1080 y 360 px), RNF-09 (WCAG 2.2 AA) |
| Lint | ESLint 10, typescript-eslint `strictTypeChecked` | Estándar TS de Arclo |
| Node | 26 LTS (26.15.1 en `.nvmrc`) | `engines` en `package.json`; jsdom 31 pide Node 26 |
| Hosting | Sitio estático gratuito, por definir antes de producción | SRS, sección 12 |

## Comandos

Todo se corre desde la raíz.

| Comando | Qué hace |
| --- | --- |
| `npm ci` | Instala todo con el único lockfile (tarea pesada) |
| `npm run dev` | Servidor de desarrollo de `web/` |
| `npm run check:fast` | Lint y tipos |
| `npm run check:task` | Lint, tipos, pruebas unitarias y build. Obligatorio antes de cerrar una tarea |
| `npm run check:full` | `check:task`, E2E y `npm audit` de producción. Antes de cada push |
| `npm run test:e2e` | Solo Playwright. La primera vez: `npx playwright install chromium msedge` |
| `npm run docs:word` | Regenera los documentos Word y PDF de `docs/word/` |

## Workspaces

- `web/`: la aplicación.
- `tools/docs-word/`: genera los documentos del proyecto para el centro.
