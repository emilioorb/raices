# Tareas

## T2 · Grupos (cerrada)

Meta: RF-01, criterio 6, y RN-11. Al abrir la app por primera vez se pide crear el primer grupo; después se pueden crear los grupos que se quiera, cambiarles el nombre y quitar uno sin sesiones. Entran IndexedDB con idb (ADR-0003), el router (ADR-0004) y el aviso de versión nueva (ADR-0005).
No es meta: alias, sesiones, registro (llegan con RF-01 c1 a c5 y RF-09).
Parada: `check:task` y `test:e2e` en verde; una prueba por cada parte del criterio que la nombre (`RF-01, criterio 6`); la migración v0 → v1 probada; revisión de la zona roja (`web/src/lib/`) con contexto nuevo.
Evidencia: salida de los dos comandos y capturas de `verify` (Inicio sin grupos, lista de grupos, error al guardar vacío).
Escala: si idb, el router o el aviso de versión no se comportan como dicen sus ADR, pare y avise.

Decidido:

- Dependencias con al menos 7 días publicadas (la espera de DEP-4): idb 8.0.4, `@tanstack/react-router` 1.171.0, `@tanstack/react-query` 5.108.7 (lecturas de IndexedDB con caché e invalidación, REA-6; la misma librería que los otros proyectos de Arclo) y, para pruebas, `fake-indexeddb` 6.2.9 (ADR-0003, «Consecuencias»).
- Errores esperados de IndexedDB (`QuotaExceededError`, base cerrada o de versión futura) como resultado tipado con `enElAlmacen`; lo leído se valida como `unknown` antes de usarse, también al crear y renombrar.
- Migraciones en `web/src/lib/almacen/migraciones.ts`, una función por versión; REVIEW.md marca como Importante una migración que borre o vacíe un almacén.
- `onNeedReload` recarga siempre: todavía no hay sesiones. La regla «no recargar con sesión en curso» y el aviso por `BroadcastChannel` entran con RF-01 c4 y la ventana de quien conduce (RF-06 c5).

Hecho:

- Capa de datos: `web/src/lib/almacen/` (base con singleton que no guarda rechazos, avisos de cierre con `blocked`, `blocking` y `terminated`, migración v0 → v1, persistencia).
- `features/grupos/`: Inicio pide el primer grupo; la pantalla Grupos crea, renombra y quita (solo sin sesiones, RN-11).
- Rutas con TanStack Router (`/` y `/grupos`) y aviso de versión nueva en Inicio (ADR-0005).
- Revisión de zona roja con contexto nuevo: dos obligatorios (excepciones perdidas, lecturas sin validar) y los opcionales 3 a 5, 7 y 8 corregidos con su prueba.
- `check:task` en verde (30 pruebas unitarias) y `test:e2e` 27 de 27 en verde.
- `verify`: capturas en `tmp/verify/` de Inicio sin grupos, error al guardar vacío, Inicio con grupo, lista de grupos, confirmación de quitar y Grupos sin conexión, en 1920 × 1080 y 360 × 740; ninguna petición fuera del origen.

Pendiente:

- Las tres pruebas E2E de actualización de ADR-0005 piden dos builds distintos del service worker: entran con la ventana de quien conduce. Después se aceptan los ADR-0003 a 0005.

## T1 · Base visual (cerrada)

Meta: que la aplicación use la marca según DESIGN.md: tokens del kit A copiados a `web/src/`, tokens semánticos de Raíces, Bitter empaquetada, la base CSS (foco, táctil, movimiento reducido, temas claro y oscuro) y la pantalla de Inicio con el logo.
No es meta: ninguna funcionalidad del SRS (grupos, sesión, IndexedDB, router); eso va en T2 en adelante.
Parada: `check:task` y `test:e2e` en verde, con axe sin violaciones en tema claro y oscuro, y sin scroll horizontal de 360 a 1920 px.
Evidencia: la salida de los dos comandos y capturas de Inicio en 360, 1366 × 657 y 1920 × 1080.
Escala: si una fuente o un token no llega al contraste de DESIGN.md, pare y avise.

Decidido:

- Bitter con `@fontsource/bitter` 5.3.1 (OFL-1.1): se usan sus woff2 latinos de 400 y 700 con un `@font-face` propio, para fijar `font-display: block` (DESIGN.md, «Tipografía»). Caprasimo no se empaqueta: el logo del kit ya viene en trazos.
- Temas con `light-dark()` y `color-scheme`: cada token se escribe una vez; sigue al sistema salvo que `data-theme` lo fije. La proyección tiene su propio «Salón oscuro» con `data-salon`.

Hecho:

- `web/src/styles/`: `marca.css` (copia del kit), `fuentes.css`, `tema.css` y `base.css`. Logo del kit en `web/src/assets/marca/`.
- Inicio con el logo (claro y oscuro) y la frase de RN-08.
- E2E: axe en claro y oscuro, sin scroll horizontal en 8 tamaños de 360 a 2560 px, Bitter cargada y ninguna petición fuera del origen. `check:task` en verde y `test:e2e` 15 de 15 en verde (tv-chrome, tv-edge, conduce-360).
- Capturas en 360 × 640, 1366 × 657 y 1920 × 1080, claro y oscuro, revisadas.

## T0 · Estructura del repositorio (cerrada)

Meta: dejar el repositorio con la estructura, los documentos y la configuración que piden los estándares EST, AGE, REV, DEP e IAS de Arclo.
No es meta: escribir funcionalidades del SRS, elegir la librería de IndexedDB ni el hosting.
Parada: `npm ci` y `npm run check:task` sin fallas, y el primer commit hecho.
Evidencia: la salida de `check:task` y de `npm run test:e2e`.
Escala: si una versión de la lista no instala o un peer choca, pare y avise.

Hecho:

- Raíz: `package.json` con workspaces (`web`, `tools/docs-word`), `.gitignore`, `.npmrc` (`ignore-scripts`, `save-exact`).
- Documentos: CLAUDE.md, STACK.md, ARCHITECTURE.md, CONSTRAINTS.md, DESIGN.md, REVIEW.md, SECURITY.md, CHANGELOG.md, `docs/zonas.md`, `docs/adr/0001` y `0002`, `docs/intent/`.
- `web/`: Vite 8, React 19, TypeScript 6.0 estricto, vite-plugin-pwa, Vitest, Playwright con axe, ESLint `strictTypeChecked`; una pantalla mínima con su prueba unitaria y su E2E.
- `.claude/settings.json` (lectura de `.env` negada) y `.claude/skills/verify/`.
- `.github/`: plantilla de PR, Dependabot y CI.

Decidido:

- TypeScript 6.0.3 y no 7.x, porque typescript-eslint 8.76 admite hasta < 6.1 (ADR-0002).
- `raices.md` se queda en la raíz porque el SRS firmado la cita con esa ruta.
- `registerType: 'prompt'` en la PWA: una actualización no recarga la página en medio de una sesión. Falta decidir cuándo se aplica.

- `npm install` con un solo lockfile en la raíz; se borró `tools/docs-word/package-lock.json`.
- `check:task` en verde (lint, tipos, 1 prueba unitaria, build con service worker) y E2E con axe en verde en tv-chrome, tv-edge y conduce-360.
- `git init -b main`, sin commits.

No funcionó:

- jsdom 31 y 30 pedían Node 24.15 o más nuevo y esta máquina tenía 24.13. Resuelto el 2026-12-20: Node 26.15.1 LTS y jsdom 31.3.0.

Pendiente de vigilar:

- `npm audit` marca 4 vulnerabilidades moderadas en `glob` y `minimatch`, solo de desarrollo (dependencias de las herramientas de build). `npm audit --omit=dev --audit-level=high` pasa.

Sigue:

1. Hecho: primer commit y repositorio en GitHub.
2. Hecho el 2026-12-20: `docs/zonas.md` y ADR-0002 revisados con contexto nuevo; ADR-0002 aceptado.
3. Propuestos el 2026-12-20: ADR-0003 (idb), ADR-0004 (TanStack Router) y ADR-0005 (actualización fuera de la sesión). Revisados con contexto nuevo y corregidos (migraciones con `if`, una sola ventana abre IndexedDB, `onNeedReload` en cada ventana, `basepath`). Se aceptan al empezar el ciclo 1 (2027-01-05), tras la primera prueba en código.
4. Hecho el 2026-12-20: iconos de 192 y 180 px (PR #11).
5. `scripts/` como workspace cuando entre la revisión del contenido antes de publicar (RF-06 c4, RF-13 c6, RF-14 c6, RF-16 c5, RF-17 c7).

GitHub (https://github.com/emilioorb/raices, público):

- Activo: secret scanning y push protection (SEC-2), reporte privado de vulnerabilidades, alertas y actualizaciones de seguridad de Dependabot.
- Ruleset `main`: sin borrado ni force push, historia lineal (solo squash), PR obligatorio con conversaciones resueltas, check `check` de CI obligatorio y al día con `main`, sin excepciones.
- Aprobaciones requeridas: 0, porque hay una sola persona y GitHub no deja aprobar el PR propio. CODEOWNERS pide la revisión, no la exige. Cuando haya una segunda persona, subir a 1 con aprobación del último push (REV-9).
